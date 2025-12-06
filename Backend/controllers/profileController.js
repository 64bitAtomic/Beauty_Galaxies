
const pool = require('../config/db');
const multer = require('multer');
const path = require('path');
const prisma = require("../prisma/prisma");


// ----------- BASIC INFO -------------
async function saveBasicInfo(req, res) {
  try {
    const {
      user_id, tagline, business_name, contact_1, contact_2, whatsapp, email,street, area, city, state, country, postal_code, home_services
    } = req.body;

    // Profile picture
    const profile_picture = req.file ? req.file.filename : null;
    const result = await prisma.serviceprovider.findUnique({ where: { id: Number(user_id) }});
    const service_provider = await prisma.serviceproviderprofilepage.findUnique({ where: { email: result.email }});
    console.log("Result ;",result);

     if (service_provider) {
       // If picture not uploaded, keep existing 
       if (profile_picture) {
        const ans = await prisma.serviceproviderprofilepage.update({
          where: { email: result.email },
          data: { tagline, profile_picture, business_name, contact_1: result.contact || "" , contact_2, whatsapp, email: result.email , 
            street, area, city, state, country, postal_code, home_services: home_services === "1" ? true : false }
        })

      } else {
        const ans = await prisma.serviceproviderprofilepage.update({
          where: { email: result.email },
          data: { tagline, business_name, contact_1: contact_1 , contact_2, whatsapp, email: result.email , 
            street, area, city, state, country, postal_code, home_services: home_services === "1" ? true : false }
        })

      }
    } else {
      const ans = await prisma.serviceproviderprofilepage.create({
        data: {tagline, profile_picture, business_name, contact_1: result.contact || '', contact_2, whatsapp, email: result.email, 
          street, area, city, state, country, postal_code, home_services: home_services === "1" ? true : false  }
      })
    }

    return res.json({ success: true, profile_picture });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}



// ----------- SERVICES -------------
async function saveServices(req, res) {
  try {
    const { user_id, services, subcategories, customServices, customSubcategories, availability } = req.body;
    
    console.log("Received Data:", { 
      user_id, 
      servicesCount: services?.length, 
      subcategoriesCount: subcategories?.length,
      customServicesCount: customServices?.length,
      customSubcategories: customSubcategories, // Log this to see the structure
      availabilityCount: availability?.length 
    });

    // Validate user exists
    const userExists = await prisma.serviceprovider.findUnique({
      where: { id: Number(user_id) }
    });

    if (!userExists) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Use transaction for atomic operations
    const result = await prisma.$transaction(async (tx) => {
      // Clear old data in correct order (children first, then parents)
      await tx.customSubcategory.deleteMany({ where: { user_id: Number(user_id) } });
      await tx.customService.deleteMany({ where: { user_id: Number(user_id) } });
      await tx.userSubcategory.deleteMany({ where: { user_id: Number(user_id) } });
      await tx.userService.deleteMany({ where: { user_id: Number(user_id) } });
      await tx.availability.deleteMany({ where: { user_id: Number(user_id) } });

      const results = {
        services: 0,
        subcategories: 0,
        customServices: 0,
        customSubcategories: 0,
        availability: 0
      };

      // Predefined services
      if (services?.length > 0) {
        const validServices = [];
        
        for (const s of services) {
          try {
            // Validate service exists and get amount
            const serviceExists = await tx.service.findUnique({
              where: { id: Number(s.service_id) }
            });
            
            if (serviceExists) {
              validServices.push({
                user_id: Number(user_id),
                service_id: Number(s.service_id),
                amount: parseFloat(s.amount) || 0
              });
            } else {
              console.warn(`Service ID ${s.service_id} not found, skipping`);
            }
          } catch (error) {
            console.error(`Error processing service ${s.service_id}:`, error);
          }
        }
        
        if (validServices.length > 0) {
          console.log("Inserting valid services:", validServices);
          await tx.userService.createMany({ data: validServices });
          results.services = validServices.length;
        }
      }

      // Predefined subcategories
      if (subcategories?.length > 0) {
        const validSubcategories = [];
        
        for (const sc of subcategories) {
          try {
            // Validate subcategory exists and belongs to selected service
            const subcategoryExists = await tx.subcategory.findUnique({
              where: { id: Number(sc.subcategory_id) },
              include: { service: true }
            });
            
            if (subcategoryExists) {
              // Check if parent service is selected
              const isServiceSelected = services?.some(s => 
                Number(s.service_id) === subcategoryExists.service_id
              );
              
              if (isServiceSelected) {
                validSubcategories.push({
                  user_id: Number(user_id),
                  subcategory_id: Number(sc.subcategory_id),
                  amount: parseFloat(sc.amount) || 0
                });
              } else {
                console.warn(`Subcategory ${sc.subcategory_id} skipped - parent service not selected`);
              }
            } else {
              console.warn(`Subcategory ID ${sc.subcategory_id} not found, skipping`);
            }
          } catch (error) {
            console.error(`Error processing subcategory ${sc.subcategory_id}:`, error);
          }
        }
        
        if (validSubcategories.length > 0) {
          await tx.userSubcategory.createMany({ data: validSubcategories });
          results.subcategories = validSubcategories.length;
        }
      }

      // Custom services with their subcategories
      if (customServices?.length > 0) {
        console.log("Processing custom services:", customServices);
        console.log("Available customSubcategories:", customSubcategories);

        for (let idx = 0; idx < customServices.length; idx++) {
          const cs = customServices[idx];
          try {
            if (!cs.name?.trim()) {
              console.warn('Custom service with empty name skipped');
              continue;
            }

            // Create custom service
            const createdService = await tx.customService.create({
              data: {
                user_id: Number(user_id),
                name: cs.name.trim(),
                amount: parseFloat(cs.amount) || 0
              }
            });
            results.customServices++;

            // Get subcategories for this custom service - check both possible structures
            let serviceSubcategories = [];
            
            // Option 1: Subcategories are nested within customServices
            if (cs.subcategories && cs.subcategories.length > 0) {
              serviceSubcategories = cs.subcategories;
              console.log(`Using nested subcategories for service ${idx}:`, serviceSubcategories);
            }
            // Option 2: Subcategories are in separate customSubcategories object
            else if (customSubcategories && customSubcategories[idx] && customSubcategories[idx].length > 0) {
              serviceSubcategories = customSubcategories[idx];
              console.log(`Using separate subcategories for service ${idx}:`, serviceSubcategories);
            }
            // Option 3: Subcategories are in customSubcategories array by index
            else if (customSubcategories && Array.isArray(customSubcategories) && customSubcategories[idx]) {
              serviceSubcategories = customSubcategories[idx];
              console.log(`Using array subcategories for service ${idx}:`, serviceSubcategories);
            }

            // Create subcategories for this custom service
            if (serviceSubcategories.length > 0) {
              const validSubs = serviceSubcategories.filter(sub => 
                sub && sub.name?.trim() && !isNaN(parseFloat(sub.amount))
              );
              
              console.log(`Valid subcategories for service ${idx}:`, validSubs);
              
              if (validSubs.length > 0) {
                const subcatData = validSubs.map(sub => ({
                  user_id: Number(user_id),
                  custom_service_id: createdService.id,
                  name: sub.name.trim(),
                  amount: parseFloat(sub.amount) || 0
                }));
                
                await tx.customSubcategory.createMany({ data: subcatData });
                results.customSubcategories += subcatData.length;
                console.log(`Created ${subcatData.length} subcategories for custom service ${createdService.id}`);
              }
            } else {
              console.log(`No subcategories found for custom service ${idx}`);
            }
          } catch (error) {
            console.error(`Error creating custom service "${cs.name}":`, error);
          }
        }
      }

      // Availability
      if (availability?.length > 0) {
        const validAvailability = availability.filter(a => 
          a.day && a.start && a.end
        );
        
        if (validAvailability.length > 0) {
          const availabilityData = validAvailability.map(a => ({
            user_id: Number(user_id),
            day_of_week: a.day,
            start_time: a.start,
            end_time: a.end
          }));
          
          await tx.availability.createMany({ data: availabilityData });
          results.availability = availabilityData.length;
        }
      }

      return results;
    });

    res.json({ 
      success: true, 
      message: "Services saved successfully",
      stats: result
    });
  } catch (err) {
    console.error("Error saving services:", err);
    res.status(500).json({ 
      error: "Server error", 
      details: err.message,
      code: err.code 
    });
  }
}

// Enhanced getProfileById for services
const getProfileById = async (req, res) => {
  try {
    const user_id = parseInt(req.params.id);
    
    const user = await prisma.serviceprovider.findUnique({ 
      where: { id: user_id } 
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Fetch all data in parallel for better performance
    const [
      basicInfo,
      userServices,
      userSubcategories,
      customServices,
      availability,
      about,
      gallery,
      awards
    ] = await Promise.all([
      prisma.serviceproviderprofilepage.findFirst({
        where: { email: user.email },
      }),
      prisma.userService.findMany({ 
        where: { user_id },
        include: { service: true }
      }),
      prisma.userSubcategory.findMany({ 
        where: { user_id },
        include: { subcategory: true }
      }),
      prisma.customService.findMany({
        where: { user_id },
        include: { CustomSubcategory: true }
      }),
      prisma.availability.findMany({ where: { user_id } }),
      prisma.portfolioabout.findFirst({ where: { user_id } }),
      prisma.portfoliogallery.findMany({ where: { user_id } }),
      prisma.portfolioaward.findMany({ where: { user_id } })
    ]);

    // Format response to match what saveServices expects
    const response = {
      basicInfo: {
        tagline: basicInfo?.tagline || '',
        business_name: basicInfo?.business_name || '',
        contact_1: basicInfo?.contact_1 || '',
        contact_2: basicInfo?.contact_2 || '',
        whatsapp: basicInfo?.whatsapp || '',
        home_services: basicInfo?.home_services || false,
        profile_picture: basicInfo?.profile_picture || null,
        address: {
          street: basicInfo?.street || '',
          area: basicInfo?.area || '',
          city: basicInfo?.city || '',
          state: basicInfo?.state || '',
          country: basicInfo?.country || '',
          postal_code: basicInfo?.postal_code || '',
        }
      },
      // Services data in format that matches saveServices input
      selectedServices: userServices.map(us => us.service_id),
      selectedSub: userSubcategories.map(us => us.subcategory_id),
      serviceAmounts: userServices.reduce((acc, us) => {
        acc[us.service_id] = us.amount;
        return acc;
      }, {}),
      subcatAmounts: userSubcategories.reduce((acc, us) => {
        acc[us.subcategory_id] = us.amount;
        return acc;
      }, {}),
      // Custom services with nested subcategories (matching Option 1 in saveServices)
      customServices: customServices.map(cs => ({
        name: cs.name,
        amount: cs.amount,
        // Nested subcategories - this matches the structure saveServices expects
        subcategories: cs.CustomSubcategory.map(sub => ({
          name: sub.name,
          amount: sub.amount
        }))
      })),
      // If you need separate customSubcategories object (Option 2), you can add this:
      customSubcategories: customServices.reduce((acc, cs, index) => {
        acc[index] = cs.CustomSubcategory.map(sub => ({
          name: sub.name,
          amount: sub.amount
        }));
        return acc;
      }, {}),
      availability: availability.map(a => ({
        day: a.day_of_week,
        start: a.start_time,
        end: a.end_time,
      })),
      portfolio: {
        description: about?.description || '',
        gallery: gallery.map(g => g.image_url),
        awards: awards.map(a => ({
          title: a.award_title,
          file: a.award_file,
          file_type: a.file_type,
        })),
      },
    };

    // Debug log to see what's being returned
    console.log("Returning profile data:", {
      customServicesCount: response.customServices.length,
      customServicesWithSubcategories: response.customServices.filter(cs => cs.subcategories.length > 0).length,
      customSubcategoriesKeys: Object.keys(response.customSubcategories)
    });

    res.json(response);
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ 
      error: 'Server error', 
      details: err.message 
    });
  }
};

// ----------- PORTFOLIO -------------
async function savePortfolio(req, res) {
  try {
    const { user_id, description,awards_titles } = req.body;
    console.log(awards_titles)
    // Upsert about
    const about = await prisma.portfolioabout.findFirst({where: {user_id: Number(user_id)}})
    if(about){
      await prisma.portfolioabout.update({
        where: {id: about.id},
        data: {description}
      })
    } else {
      await prisma.portfolioabout.create({
        data: {description, user_id: Number(user_id)}
      })
    }

    // Replace gallery

    if (req.files['gallery']) {
      // 1. Delete old gallery for user
      await prisma.portfoliogallery.deleteMany({
        where: { user_id: Number(user_id) }
      });

      // 2. Insert new gallery images
      await prisma.portfoliogallery.createMany({
        data: req.files['gallery'].map(img => ({
        user_id: Number(user_id),
        image_url: img.filename
      }))
      });
    }

    // Portfolio gtallery 
    
    if (req.files['awards_file'] || req.body['awards_title[]']) {
  // 1. Delete old awards for this user
  await prisma.portfolioaward.deleteMany({
    where: { user_id: Number(user_id) }
  });

  // 2. Collect titles safely
  //const awards_titles = awards_titles;
  console.log("Award Title: ",awards_titles);
  const titles = Array.isArray(awards_titles)
    ? awards_titles
    : awards_titles
      ? [awards_titles]
      : [];

  console.log("Titles: ",titles);
  // 3. Collect files
  const files = req.files['awards_file'] || [];

  // 4. Insert awards
  const awardsData = files.map((file, i) => {
    const title = titles[i] || '';
    const ext = path.extname(file.originalname).toLowerCase();
    const fileType = ext === '.pdf' ? 'pdf' : 'image';

    return {
      user_id: Number(user_id),
      award_title: title,
      award_file: file.filename,
      file_type: fileType
    };
  });

  if (awardsData.length > 0) {
    await prisma.portfolioaward.createMany({
      data: awardsData
    });
  }
}

    res.json({ success: true, message: 'Portfolio saved successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

const uploadPortfolio = upload.fields([
  { name: 'gallery', maxCount: 8 },
  { name: 'awards_file', maxCount: 10 },
]);


const getServiceProviderProfileById = async (req, res) => {
  try {
    const providerId = req.providerId;
    console.log("Fetching profile for providerId:", providerId);
    const serviceProvider = await prisma.serviceprovider.findUnique({
      where: { id: providerId }
    })
    console.log(serviceProvider);
    return res.status(200).json({ success: true, data: serviceProvider });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { saveBasicInfo, saveServices, savePortfolio, uploadPortfolio, upload, getProfileById, getServiceProviderProfileById };

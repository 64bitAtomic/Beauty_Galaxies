// const { PrismaClient } = require("@prisma/client");
// const prisma = new PrismaClient();

// const getServiceProviderBookingPage = async (req, res) => {
//     try {
//         const { business_name } = req.params;
        
//         // Get basic info
//         const basicInfo = await prisma.serviceproviderprofilepage.findFirst({
//             where: { business_name },
//         });

//         if (!basicInfo) {
//             return res.status(404).json({ 
//                 success: false, 
//                 error: "Service provider not found" 
//             });
//         }

//         const service_provider = await prisma.serviceprovider.findFirst({ 
//             where: { email: basicInfo.email } 
//         });

//         if (!service_provider) {
//             return res.status(404).json({ 
//                 success: false, 
//                 error: "Service provider user not found" 
//             });
//         }

//         const user_id = service_provider.id;

//         // Fetch all data in parallel for better performance
//         const [
//             services, 
//             subcategories, 
//             customServices,
//             availability, 
//             about, 
//             gallery,
//             awards,
//             serviceProviderRewards
//         ] = await Promise.all([
//             // Predefined services with amounts
//             prisma.userService.findMany({
//                 where: { user_id },
//                 include: { 
//                     service: {
//                         select: { name: true }
//                     } 
//                 },
//             }),
//             // Predefined subcategories with amounts
//             prisma.userSubcategory.findMany({
//                 where: { user_id },
//                 include: { 
//                     subcategory: {
//                         select: { name: true }
//                     } 
//                 },
//             }),
//             // Custom services with their subcategories
//             prisma.customService.findMany({
//                 where: { user_id },
//                 include: { 
//                     CustomSubcategory: true 
//                 },
//             }),
//             // Availability
//             prisma.availability.findMany({
//                 where: { user_id },
//                 select: {
//                     day_of_week: true,
//                     start_time: true,
//                     end_time: true,
//                 },
//             }),
//             // About
//             prisma.portfolioabout.findFirst({
//                 where: { user_id },
//                 select: { description: true },
//             }),
//             // Gallery
//             prisma.portfoliogallery.findMany({
//                 where: { user_id },
//                 select: { image_url: true },
//             }),
//             // Awards
//             prisma.portfolioaward.findMany({
//                 where: { user_id },
//                 select: {
//                     award_title: true,
//                     award_file: true,
//                     file_type: true,
//                 },
//             }),
//             prisma.serviceReward.findMany({
//               where: { providerId: user_id }
//             })
//         ]);


//         const standardServices = await Promise.all(
//           services.map(async (s) => {
//           const serviceInfo = await prisma.service.findUnique({
//       where: { id: s.service_id },
//       select: { id: true, name: true },
//     });
//     const userServiceInfo = await prisma.userService.findFirst({
//       where: { service_id: s.service_id },
//       select: { amount: true },
//     });
//     return {
//       ...serviceInfo,
//       amount: userServiceInfo ? userServiceInfo.amount : null, 
//     };
//   })
// );
//         // standard subcategories
//         const standardSubcategories = await prisma.userSubcategory.findMany({
//           where: { user_id },
//           select: { subcategory_id: true },
//         });

//         console.log("Standard Services:", standardServices);
//         console.log("Standard Subcategories:", standardSubcategories);

//         // Format the response data
//         const data = {
//             service_provider: {
//                 id: service_provider.id,
//                 fullname: service_provider.fullname,
//                 contact: service_provider.contact,
//                 createdAt: service_provider.createdAt,
//                 status: service_provider.status,
//                 providerType: service_provider.providerType
//             },
//             basicInfo: {
//                 ...basicInfo,
//                 address: {
//                     street: basicInfo.street,
//                     area: basicInfo.area,
//                     city: basicInfo.city,
//                     state: basicInfo.state,
//                     country: basicInfo.country,
//                     postal_code: basicInfo.postal_code,
//                 }
//             },
//             customServices: customServices.map(cs => ({
//                 id: cs.id,
//                 name: cs.name,
//                 amount: cs.amount,
//                 subcategories: cs.CustomSubcategory.map(sub => ({
//                     id: sub.id,
//                     name: sub.name,
//                     amount: sub.amount
//                 }))
//             })),
//             availability: availability.map(a => ({
//                 day: a.day_of_week,
//                 start: a.start_time,
//                 end: a.end_time,
//             })),
//             portfolio: {
//                 description: about?.description || '',
//                 gallery,
//                 awards: awards.map(a => ({
//                     title: a.award_title,
//                     file: a.award_file,
//                     file_type: a.file_type,
//                 })),
//             },
//             standardServices: {
//                 services: standardServices,
//                 subcategories: standardSubcategories
//             },
//             serviceProviderRewards
//         };

//         console.log("Booking page data fetched for:", business_name);
        
//         return res.status(200).json({
//             success: true, 
//             message: "Booking Page", 
//             data
//         });
        
//     } catch (error) {
//         console.error("Error fetching booking page:", error);
//         res.status(500).json({
//             success: false, 
//             error: error.message 
//         });
//     }
// }
// const getAllServiceProvider = async (req, res) => {
//   try {
//     const profiles = await prisma.serviceproviderprofilepage.findMany({
//       select: {
//         id: true,
//         business_name: true,
//         tagline: true,
//         profile_picture: true,
//         contact_1: true,
//         whatsapp: true,
//         email: true,
//         city: true,
//         state: true,
//         country: true,
//         home_services: true,
//         payment: true,
//         status: true,
//         street: true,
//         area: true,
//         postal_code: true,
//         is_subcribed: true,
//         is_verified: true
//       },
//     });

//     // Enrich each profile with additional related data
//     const detailedProviders = await Promise.all(
//       profiles.map(async (profile) => {
//         const service_provider = await prisma.serviceprovider.findFirst({
//           where: { email: profile.email },
//           select: { 
//             id: true, 
//             fullname: true, 
//             contact: true, 
//             createdAt: true,
//             status: true,
//             providerType: true
//           },
//         });

//         if (!service_provider) return null;
//         const user_id = service_provider.id;

//         const [
//           services, 
//           subcategories, 
//           customServices,
//           availability, 
//           about, 
//           gallery,
//           awards
//         ] = await Promise.all([
//           // Predefined services with amounts
//           prisma.userService.findMany({
//             where: { user_id },
//             include: { 
//               service: {
//                 select: { name: true }
//               } 
//             },
//           }),
//           // Predefined subcategories with amounts
//           prisma.userSubcategory.findMany({
//             where: { user_id },
//             include: { 
//               subcategory: {
//                 select: { name: true }
//               } 
//             },
//           }),
//           // Custom services with their subcategories
//           prisma.customService.findMany({
//             where: { user_id },
//             include: { 
//               CustomSubcategory: true 
//             },
//           }),
//           // Availability
//           prisma.availability.findMany({
//             where: { user_id },
//             select: {
//               day_of_week: true,
//               start_time: true,
//               end_time: true,
//             },
//           }),
//           // About
//           prisma.portfolioabout.findFirst({
//             where: { user_id },
//             select: { description: true },
//           }),
//           // Gallery
//           prisma.portfoliogallery.findMany({
//             where: { user_id },
//             select: { image_url: true },
//           }),
//           // Awards
//           prisma.portfolioaward.findMany({
//             where: { user_id },
//             select: { 
//               award_title: true,
//               award_file: true,
//               file_type: true
//             },
//           }),
//         ]);

//         return {
//           ...profile,
//           service_provider,
//           // Predefined services with amounts and names
//           services: services.map(s => ({
//             service_id: s.service_id,
//             name: s.service.name,
//             amount: s.amount
//           })),
//           // Predefined subcategories with amounts and names
//           subcategories: subcategories.map(sc => ({
//             subcategory_id: sc.subcategory_id,
//             name: sc.subcategory.name,
//             amount: sc.amount
//           })),
//           // Custom services with nested subcategories
//           customServices: customServices.map(cs => ({
//             id: cs.id,
//             name: cs.name,
//             amount: cs.amount,
//             subcategories: cs.CustomSubcategory.map(sub => ({
//               id: sub.id,
//               name: sub.name,
//               amount: sub.amount
//             }))
//           })),
//           availability,
//           about: about?.description || "",
//           gallery,
//           awards
//         };
//       })
//     );

//     const filtered = detailedProviders.filter(Boolean);

//     return res.status(200).json({
//       success: true,
//       message: "All Service Providers",
//       data: filtered,
//       count: filtered.length
//     });
//   } catch (error) {
//     console.error("Error fetching service providers:", error);
//     res.status(500).json({ 
//       success: false, 
//       error: error.message,
//       code: error.code 
//     });
//   }
// };

// const postBookingDetails = async (req, res) => {
//   const {
//     bookingServices,
//     date,
//     time,
//     requiresHomeService,
//     homeServiceFee,
//     totalAmount,
//     appliedCoupon,
//     discount,
//     provider,
//     currency,
//     clientId,
//     serviceProviderId, // include this in frontend if not already
//   } = req.body;
//   console.log("Received booking details:", req.body);
//   try {
//     // Validate required data
//     if (!clientId || !bookingServices || bookingServices.length === 0) {
//       return res.status(400).json({ success: false, message: 'Missing booking data' });
//     }
//         const slotCheck = await checkSlotAvailability(serviceProviderId, date, time);
//     if (!slotCheck.available) {
//       return res.status(400).json({
//         success: false,
//         message: `Slot not available: ${slotCheck.reason}`
//       });
//     }

//     // Create booking with related services
//     const newBooking = await prisma.bookings.create({
//       data: {
//         clientId: clientId,
//         serviceProviderId: serviceProviderId, // fallback for now
//         bookingDate: new Date(date),
//         time,
//         discount: discount || 0,
//         currency: currency || 'SAR',
//         provider,
//         requiresHomeService,
//         totalAmount,
//         bookingServices: {
//           create: bookingServices.map((service) => ({
//             namw: service.name, // ✅ make sure field is `namw` in your schema
//             amount: service.amount,
//             isOffered: service.isOffered,
//           })),
//         },
//       },
//       include: { bookingServices: true },
//     });

//     console.log('✅ Booking saved:', newBooking);
//     return res.status(201).json({
//       success: true,
//       message: 'Booking created successfully',
//       data: newBooking,
//     });
//   } catch (error) {
//     console.error('❌ Error posting booking details:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Internal server error',
//       error: error.message,
//     });
//   }
// };


// const getClientBookingDetailsById = async (req, res) => {
//   const { clientId } = req.params;
//   try {
//     const bookings = await prisma.bookings.findMany({
//       where: { clientId: parseInt(clientId) },
//       include: {
//         bookingServices: true,
//         serviceProvider: true,
//       },
//     });
//     const client = await prisma.client.findUnique({
//       where: { id: parseInt(clientId) },
//     });

//     if (bookings.length === 0) {
//       return res.status(404).json({ success: false, message: 'No Bookings Yet!!' });
//     }
//     console.log('Fetched booking details:', bookings);
//     return res.status(200).json({ success: true, data: bookings , client });
//   } catch (error) {
//     console.error('Error fetching booking details:', error);
//     return res.status(500).json({ success: false, error: error.message });
//   }
// };

// const getServiceProviderBookingsDetailsById = async ( req, res) => {
//   try{
//     const { serviceProviderId } = req.params;
//     const bookings = await prisma.bookings.findMany({
//       where: { serviceProviderId: parseInt(serviceProviderId) },
//       include: {
//         bookingServices: true,
//         client: true,
//       },
//     });
//     if (bookings.length === 0) {
//       return res.status(404).json({ success: false, message: 'No Bookings Yet!!' });
//     }
//     console.log('Fetched service provider booking details:', bookings);
//     return res.status(200).json({ success: true, data: bookings });
    
//   }catch(error){
//     console.error('Error fetching service provider booking details:', error);
//     return res.status(500).json({ success: false, error: error.message });
//   }
// }

// const serviceProviderCancelBooking = async (req, res) => {
//   const { bookingId } = req.body;
//   try {
//     await prisma.bookings.update({
//       where: { id: parseInt(bookingId) },
//       data: { status: "CANCELLED" },
//     });
//     res.status(200).json({ success: true, message: "Booking canceled successfully" });
//   } catch (error) {
//     console.error("Error canceling booking:", error);
//     res.status(500).json({ success: false, message: "Failed to cancel booking" });
//   }
// };

// // Booking controller mein ye function add karen
// // Updated checkSlotAvailability function
// const checkSlotAvailability = async (providerId, date, time) => {
//   try {
//     const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    
//     // Check if slot exists and is available
//     const timeSlot = await prisma.time_slots.findFirst({
//       where: {
//         user_id: providerId,
//         day_of_week: dayOfWeek,
//         start_time: time,
//         is_active: true,
//         is_blocked: false
//       }
//     });
    
//     if (!timeSlot) {
//       return { available: false, reason: 'Time slot not available' };
//     }
    
//     // Check max customers
//     const existingBookings = await prisma.bookings.count({
//       where: {
//         serviceProviderId: providerId,
//         bookingDate: new Date(date),
//         time: time,
//         status: { not: 'CANCELLED' }
//       }
//     });
    
//     if (existingBookings >= timeSlot.max_customers) {
//       return { available: false, reason: 'Slot fully booked' };
//     }
    
//     // Check date-specific exceptions
//     const exception = await prisma.availability_slots.findFirst({
//       where: {
//         user_id: providerId,
//         date: new Date(date),
//         start_time: { lte: time },
//         end_time: { gt: time },
//         is_blocked: true
//       }
//     });
    
//     if (exception) {
//       return { available: false, reason: 'Date blocked by provider' };
//     }
    
//     return { available: true, slot: timeSlot };
//   } catch (error) {
//     console.error('Error checking slot availability:', error);
//     return { available: false, reason: 'Error checking availability' };
//   }
// };

// module.exports = { getServiceProviderBookingPage , getAllServiceProvider , postBookingDetails, getClientBookingDetailsById, getServiceProviderBookingsDetailsById, serviceProviderCancelBooking };

const prisma = require("../prisma/prisma");

// Updated checkSlotAvailability function
const checkSlotAvailability = async (providerId, date, time) => {
  try {
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    const selectedDateFormatted = new Date(date).toISOString().split('T')[0];
    
    console.log("Checking slot availability:", { providerId, date, time, dayOfWeek, selectedDateFormatted });
    
    // First check if there's a specific date exception (blocked date)
    const dateException = await prisma.time_slots.findFirst({
      where: {
        user_id: parseInt(providerId),
        date: new Date(date),
        is_blocked: true
      }
    });
    
    if (dateException) {
      console.log("Date is blocked by exception");
      return { available: false, reason: 'Date blocked by provider' };
    }

    console.log(providerId);
    
    // Check if slot exists and is available (either regular slot or specific date slot)
    const timeSlot = await prisma.time_slots.findFirst({
      where: {
        user_id: parseInt(providerId),
        OR: [
          {
            // Regular weekly slot
            day_of_week: dayOfWeek.charAt(0) + dayOfWeek.slice(1).toLowerCase(),
            date: null,
            start_time: time,
            is_active: true,
            is_blocked: false
          },
          {
            // Specific date slot
            date: new Date(date),
            start_time: time,
            is_active: true,
            is_blocked: false
          }
        ]
      }
    });
    
    if (!timeSlot) {
      console.log("Time slot not found or not available");
      return { available: false, reason: 'Time slot not available' };
    }
    
    // Check max customers
    const existingBookings = await prisma.bookings.count({
      where: {
        serviceProviderId: parseInt(providerId),
        bookingDate: new Date(date),
        time: time,
        status: { not: 'CANCELLED' }
      }
    });
    
    console.log(`Existing bookings: ${existingBookings}, Max customers: ${timeSlot.max_customers}`);
    
    if (existingBookings >= timeSlot.max_customers) {
      return { available: false, reason: 'Slot fully booked' };
    }
    
    return { available: true, slot: timeSlot };
  } catch (error) {
    console.error('Error checking slot availability:', error);
    return { available: false, reason: 'Error checking availability' };
  }
};

const getServiceProviderBookingPage = async (req, res) => {
    try {
        const { business_name } = req.params;
        
        // Get basic info
        const basicInfo = await prisma.serviceproviderprofilepage.findFirst({
            where: { business_name },
        });

        if (!basicInfo) {
            return res.status(404).json({ 
                success: false, 
                error: "Service provider not found" 
            });
        }

        const service_provider = await prisma.serviceprovider.findFirst({ 
            where: { email: basicInfo.email } 
        });

        if (!service_provider) {
            return res.status(404).json({ 
                success: false, 
                error: "Service provider user not found" 
            });
        }

        const user_id = service_provider.id;

        // Fetch all data in parallel for better performance
        const [
            services, 
            subcategories, 
            customServices,
            availability, 
            timeSlots, // All time slots including regular and date exceptions
            about, 
            gallery,
            awards,
            serviceProviderRewards
        ] = await Promise.all([
            // Predefined services with amounts
            prisma.userService.findMany({
                where: { user_id },
                include: { 
                    service: {
                        select: { name: true }
                    } 
                },
            }),
            // Predefined subcategories with amounts
            prisma.userSubcategory.findMany({
                where: { user_id },
                include: { 
                    subcategory: {
                        select: { name: true }
                    } 
                },
            }),
            // Custom services with their subcategories
            prisma.customService.findMany({
                where: { user_id },
                include: { 
                    CustomSubcategory: true 
                },
            }),
            // Availability (daily ranges)
            prisma.availability.findMany({
                where: { user_id },
                select: {
                    day_of_week: true,
                    start_time: true,
                    end_time: true,
                    is_active: true
                },
            }),
            // NEW: Time slots (both regular and date-specific)
            prisma.time_slots.findMany({
                where: { 
                    user_id: user_id
                },
                select: {
                    id: true,
                    day_of_week: true,
                    date: true,
                    start_time: true,
                    end_time: true,
                    max_customers: true,
                    booked_count: true,
                    is_active: true,
                    is_blocked: true,
                    reason: true
                },
                orderBy: [{ date: 'asc' }, { day_of_week: 'asc' }, { start_time: 'asc' }]
            }),
            // About
            prisma.portfolioabout.findFirst({
                where: { user_id },
                select: { description: true },
            }),
            // Gallery
            prisma.portfoliogallery.findMany({
                where: { user_id },
                select: { image_url: true },
            }),
            // Awards
            prisma.portfolioaward.findMany({
                where: { user_id },
                select: {
                    award_title: true,
                    award_file: true,
                    file_type: true,
                },
            }),
            prisma.serviceReward.findMany({
              where: { providerId: user_id }
            })
        ]);

        const standardServices = await Promise.all(
          services.map(async (s) => {
          const serviceInfo = await prisma.service.findUnique({
      where: { id: s.service_id },
      select: { id: true, name: true },
    });
    const userServiceInfo = await prisma.userService.findFirst({
      where: { service_id: s.service_id },
      select: { amount: true },
    });
    return {
      ...serviceInfo,
      amount: userServiceInfo ? userServiceInfo.amount : null, 
    };
  })
);
        // standard subcategories
        const standardSubcategories = await prisma.userSubcategory.findMany({
          where: { user_id },
          select: { subcategory_id: true },
        });

        console.log("Standard Services:", standardServices);
        console.log("Standard Subcategories:", standardSubcategories);
        console.log("Time Slots:", timeSlots.length);

        // Separate regular slots from date exceptions
        const regularTimeSlots = timeSlots.filter(slot => !slot.date); // Regular weekly slots
        const dateExceptions = timeSlots.filter(slot => slot.date); // Date-specific slots

        // Format the response data
        const data = {
            service_provider: {
                id: service_provider.id,
                fullname: service_provider.fullname,
                contact: service_provider.contact,
                createdAt: service_provider.createdAt,
                status: service_provider.status,
                providerType: service_provider.providerType
            },
            basicInfo: {
                ...basicInfo,
                address: {
                    street: basicInfo.street,
                    area: basicInfo.area,
                    city: basicInfo.city,
                    state: basicInfo.state,
                    country: basicInfo.country,
                    postal_code: basicInfo.postal_code,
                }
            },
            customServices: customServices.map(cs => ({
                id: cs.id,
                name: cs.name,
                amount: cs.amount,
                subcategories: cs.CustomSubcategory.map(sub => ({
                    id: sub.id,
                    name: sub.name,
                    amount: sub.amount
                }))
            })),
            availability: availability.map(a => ({
                day: a.day_of_week,
                start: a.start_time,
                end: a.end_time,
                is_active: a.is_active
            })),
            // Regular time slots (for weekly availability)
            timeSlots: regularTimeSlots.map(slot => ({
                id: slot.id,
                day: slot.day_of_week,
                start_time: slot.start_time,
                end_time: slot.end_time,
                max_customers: slot.max_customers,
                booked_count: slot.booked_count,
                is_active: slot.is_active,
                is_blocked: slot.is_blocked,
                available_slots: slot.is_active && !slot.is_blocked ? slot.max_customers - slot.booked_count : 0
            })),
            // Date exceptions (special dates)
            dateExceptions: dateExceptions.map(exception => ({
                id: exception.id,
                date: exception.date,
                start_time: exception.start_time,
                end_time: exception.end_time,
                is_blocked: exception.is_blocked,
                reason: exception.reason,
                available_slots: !exception.is_blocked ? exception.max_customers - exception.booked_count : 0
            })),
            portfolio: {
                description: about?.description || '',
                gallery,
                awards: awards.map(a => ({
                    title: a.award_title,
                    file: a.award_file,
                    file_type: a.file_type,
                })),
            },
            standardServices: {
                services: standardServices,
                subcategories: standardSubcategories
            },
            serviceProviderRewards
        };

        console.log("Booking page data fetched for:", business_name);
        console.log("Regular slots:", regularTimeSlots.length);
        console.log("Date exceptions:", dateExceptions.length);
        
        return res.status(200).json({
            success: true, 
            message: "Booking Page", 
            data
        });
        
    } catch (error) {
        console.error("Error fetching booking page:", error);
        res.status(500).json({
            success: false, 
            error: error.message 
        });
    }
}

const getAllServiceProvider = async (req, res) => {
  try {
    const profiles = await prisma.serviceproviderprofilepage.findMany({
      select: {
        id: true,
        business_name: true,
        tagline: true,
        profile_picture: true,
        contact_1: true,
        whatsapp: true,
        email: true,
        city: true,
        state: true,
        country: true,
        home_services: true,
        payment: true,
        status: true,
        street: true,
        area: true,
        postal_code: true,
        is_subcribed: true,
        is_verified: true
      },
    });

    // Enrich each profile with additional related data
    const detailedProviders = await Promise.all(
      profiles.map(async (profile) => {
        const service_provider = await prisma.serviceprovider.findFirst({
          where: { email: profile.email },
          select: { 
            id: true, 
            fullname: true, 
            contact: true, 
            createdAt: true,
            status: true,
            providerType: true
          },
        });

        if (!service_provider) return null;
        const user_id = service_provider.id;

        const [
          services, 
          subcategories, 
          customServices,
          availability, 
          timeSlots, // Add time slots
          about, 
          gallery,
          awards
        ] = await Promise.all([
          // Predefined services with amounts
          prisma.userService.findMany({
            where: { user_id },
            include: { 
              service: {
                select: { name: true }
              } 
            },
          }),
          // Predefined subcategories with amounts
          prisma.userSubcategory.findMany({
            where: { user_id },
            include: { 
              subcategory: {
                select: { name: true }
              } 
            },
          }),
          // Custom services with their subcategories
          prisma.customService.findMany({
            where: { user_id },
            include: { 
              CustomSubcategory: true 
            },
          }),
          // Availability
          prisma.availability.findMany({
            where: { user_id },
            select: {
              day_of_week: true,
              start_time: true,
              end_time: true,
            },
          }),
          // Time slots (only regular active slots)
          prisma.time_slots.findMany({
            where: { 
              user_id: user_id,
              date: null, // Only regular slots, not date exceptions
              is_active: true,
              is_blocked: false 
            },
            select: {
              day_of_week: true,
              start_time: true,
              end_time: true,
              max_customers: true,
              booked_count: true
            }
          }),
          // About
          prisma.portfolioabout.findFirst({
            where: { user_id },
            select: { description: true },
          }),
          // Gallery
          prisma.portfoliogallery.findMany({
            where: { user_id },
            select: { image_url: true },
          }),
          // Awards
          prisma.portfolioaward.findMany({
            where: { user_id },
            select: { 
              award_title: true,
              award_file: true,
              file_type: true
            },
          }),
        ]);

        return {
          ...profile,
          service_provider,
          // Predefined services with amounts and names
          services: services.map(s => ({
            service_id: s.service_id,
            name: s.service.name,
            amount: s.amount
          })),
          // Predefined subcategories with amounts and names
          subcategories: subcategories.map(sc => ({
            subcategory_id: sc.subcategory_id,
            name: sc.subcategory.name,
            amount: sc.amount
          })),
          // Custom services with nested subcategories
          customServices: customServices.map(cs => ({
            id: cs.id,
            name: cs.name,
            amount: cs.amount,
            subcategories: cs.CustomSubcategory.map(sub => ({
              id: sub.id,
              name: sub.name,
              amount: sub.amount
            }))
          })),
          availability,
          // Add time slots
          timeSlots: timeSlots.map(slot => ({
            day: slot.day_of_week,
            start_time: slot.start_time,
            end_time: slot.end_time,
            max_customers: slot.max_customers,
            booked_count: slot.booked_count,
            available_slots: slot.max_customers - slot.booked_count
          })),
          about: about?.description || "",
          gallery,
          awards
        };
      })
    );

    const filtered = detailedProviders.filter(Boolean);

    return res.status(200).json({
      success: true,
      message: "All Service Providers",
      data: filtered,
      count: filtered.length
    });
  } catch (error) {
    console.error("Error fetching service providers:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message,
      code: error.code 
    });
  }
};

const postBookingDetails = async (req, res) => {
  const {
    bookingServices,
    date,
    time,
    requiresHomeService,
    homeServiceFee,
    serviceProviderPageId,
    totalAmount,
    appliedCoupon,
    discount,
    provider,
    currency,
    clientId,
    serviceProviderId,
  } = req.body;
  
  console.log("Received booking details:", req.body);
  
  try {
    // Validate required data
    if (!clientId || !bookingServices || bookingServices.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing booking data' });
    }

    if (!date || !time) {
      return res.status(400).json({ success: false, message: 'Date and time are required' });
    }

    // NEW: Check slot availability before creating booking
    const slotCheck = await checkSlotAvailability(serviceProviderPageId, date, time);
    if (!slotCheck.available) {
      return res.status(400).json({
        success: false,
        message: `Slot not available: ${slotCheck.reason}`
      });
    }

    console.log("Slot availability confirmed, creating booking...");

    // Create booking with related services
    const newBooking = await prisma.bookings.create({
      data: {
        clientId: parseInt(clientId),
        serviceProviderId: parseInt(serviceProviderId),
        bookingDate: new Date(date),
        time,
        discount: discount || 0,
        currency: currency || 'SAR',
        provider,
        requiresHomeService: requiresHomeService || false,
        //homeServiceFee: requiresHomeService ? (homeServiceFee || 75) : 0,
        totalAmount: parseFloat(totalAmount),
        bookingServices: {
          create: bookingServices.map((service) => ({
            namw: service.name,
            amount: service.amount,
            isOffered: service.isOffered,
          })),
        },
      },
      include: { 
        bookingServices: true,
        client: true 
      },
    });

    console.log('✅ Booking saved:', newBooking);
    
    return res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: newBooking,
    });
  } catch (error) {
    console.error('❌ Error posting booking details:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message,
    });
  }
};

const getClientBookingDetailsById = async (req, res) => {
  const { clientId } = req.params;
  try {
    const bookings = await prisma.bookings.findMany({
      where: { clientId: parseInt(clientId) },
      include: {
        bookingServices: true,
        serviceProvider: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    const client = await prisma.client.findUnique({
      where: { id: parseInt(clientId) },
    });

    if (bookings.length === 0) {
      return res.status(404).json({ success: false, message: 'No Bookings Yet!!' });
    }
    console.log('Fetched booking details:', bookings);
    return res.status(200).json({ success: true, data: bookings , client });
  } catch (error) {
    console.error('Error fetching booking details:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getServiceProviderBookingsDetailsById = async ( req, res) => {
  try{
    const { serviceProviderId } = req.params;
    const service_provider_email = await prisma.serviceprovider.findUnique({ where: { id : parseInt(serviceProviderId)}, select: { email: true} })
   
    if (!service_provider_email) {
      return res.status(404).json({ success: false, message: 'Service Provider not found' });
    }
    const serviceProvider_Id = await prisma.serviceproviderprofilepage.findFirst({
      where: { email: service_provider_email.email },
      select: { id: true }
    });
    console.log("Service Provider Page ID:", serviceProvider_Id);
    const bookings = await prisma.bookings.findMany({
      where: { serviceProviderId: parseInt(serviceProvider_Id.id) },
      include: {
        bookingServices: true,
        client: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    if (bookings.length === 0) {
      return res.status(404).json({ success: false, message: 'No Bookings Yet!!' });
    }
    console.log('Fetched service provider booking details:', bookings);
    return res.status(200).json({ success: true, data: bookings });
    
  }catch(error){
    console.error('Error fetching service provider booking details:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

const serviceProviderCancelBooking = async (req, res) => {
  const { bookingId } = req.body;
  try {
    const updatedBooking = await prisma.bookings.update({
      where: { id: parseInt(bookingId) },
      data: { status: "CANCELLED" },
      include: {
        bookingServices: true,
        client: true
      }
    });
    
    console.log('Booking cancelled:', updatedBooking);
    res.status(200).json({ 
      success: true, 
      message: "Booking canceled successfully",
      data: updatedBooking 
    });
  } catch (error) {
    console.error("Error canceling booking:", error);
    res.status(500).json({ success: false, message: "Failed to cancel booking" });
  }
};

const serviceProviderCompleteBooking = async (req, res) => {
  const { bookingId } = req.body;
  try {
    const updatedBooking = await prisma.bookings.update({
      where: { id: parseInt(bookingId) },
      data: { status: "COMPLETED" },
      include: {
        bookingServices: true,
        client: true
      }
    });
    console.log('Booking completed:', updatedBooking);
    res.status(200).json({ 
      success: true,
      message: "Booking marked as completed successfully",
      data: updatedBooking 
    });
  } catch (error) {
    console.error("Error completing booking:", error);
    res.status(500).json({ success: false, message: "Failed to complete booking" });
  }
};

module.exports = { 
  getServiceProviderBookingPage, 
  getAllServiceProvider, 
  postBookingDetails, 
  getClientBookingDetailsById, 
  getServiceProviderBookingsDetailsById, 
  serviceProviderCancelBooking,
  serviceProviderCompleteBooking 
};
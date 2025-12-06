const prisma = require("../prisma/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const transporter  = require("../service/mailer.service");
const { accountApproved } = require("../templates/emailContent")

// Google OAuth2 client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.signup = async (req, res) => {
  const { fullname, email, contact, password } = req.body;
  if (!fullname || !email || !contact || !password) {
    return res.status(400).json({ msg: "All fields required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.serviceprovider.create({
      data: {
        fullname,
        email,
        contact,
        password: hashedPassword,
        providerType: "MANUAL",
      },
    });

    const token = jwt.sign({ id: newUser.id, email }, process.env.JWT_SECRET_SERVICEPROVIDER, {
      expiresIn: "30d",
    });

    return res.json({
      msg: "Signup successful",
      sToken: token,
      user: {
        id: newUser.id,
        fullname: newUser.fullname,
        email: newUser.email,
        contact: newUser.contact,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ msg: "Something went wrong" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ msg: "All fields required" });

  try {
    const user = await prisma.serviceprovider.findUnique({
      where: { email },
    });

    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password || "");
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET_SERVICEPROVIDER, {
      expiresIn: "30d",
    });

    res.json({ msg: "Login successful", sToken: token, user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ msg: "Something went wrong" });
  }
};

exports.googleAuth = async (req, res) => {
  try {
    const { id_token } = req.body;
    if (!id_token) {
      return res.status(400).json({ msg: "No Google ID token provided" });
    }

    // Verify token with Google
    const ticket = await client.verifyIdToken({
      idToken: id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { name, email } = ticket.getPayload();

    // Check if user exists
    let user = await prisma.serviceprovider.findUnique({
      where: { email },
    });

    if (user) {
      const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET_SERVICEPROVIDER, {
        expiresIn: "30d",
      });
      return res.json({ msg: "Login successful", sToken: token, user });
    } else {
      // New Google user → Insert
      const newUser = await prisma.serviceprovider.create({
        data: {
          fullname: name,
          email,
          providerType: "GOOGLE",
        },
      });

      const token = jwt.sign({ id: newUser.id, email }, process.env.JWT_SECRET_SERVICEPROVIDER, {
        expiresIn: "30d",
      });

      return res.json({
        msg: "Google Signup successful",
        sToken : token,
        user: { id: newUser.id, fullname: newUser.fullname, email },
      });
    }
  } catch (err) {
    console.error("Google Auth error:", err);
    res.status(500).json({
      msg: "Google authentication failed",
      error: err.message,
    });
  }
};



/**
 * ✅ GET ALL SERVICE PROVIDERS (Admin View)
 */
exports.getAllServiceProviders = async (req, res) => {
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
        is_verified: true,
      },
      orderBy: { id: "desc" },
    });

    const detailedProviders = await Promise.all(
      profiles.map(async (profile) => {
        const service_provider = await prisma.serviceprovider.findFirst({
          where: { email: profile.email },
          select: {
            id: true,
            fullname: true,
            email: true,
            contact: true,
            createdAt: true,
            providerType: true,
            status: true,
          },
        });

        if (!service_provider) return null;

        return {
          ...profile,
          service_provider,
          joined_at: service_provider.createdAt,
          status: service_provider.status,
        };
      })
    );

    const filtered = detailedProviders.filter(Boolean);

    return res.status(200).json({
      success: true,
      message: "All Service Providers fetched successfully",
      data: filtered,
    });
  } catch (error) {
    console.error("Error fetching providers:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * ✅ ADMIN ACTIONS: APPROVE / REJECT / BLOCK / UNBLOCK
 * Matches frontend routes:
 * PUT /api/serviceProviders/:id/approve
 * PUT /api/serviceProviders/:id/reject
 * PUT /api/serviceProviders/:id/block
 * PUT /api/serviceProviders/:id/unblock
 */

exports.approveProvider = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await prisma.serviceprovider.update({
      where: { id: Number(id) },
      data: { status: "ACCEPTED" },
    });
    await prisma.serviceproviderprofilepage.update({
      where: { email: result.email },
      data: { is_verified: true, status: "ACCEPTED" },
    });
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: result.email,
      subject: "Account Approved - Beauty Galaxies",
      html: accountApproved(result),
    })
    res.json({ success: true, msg: "Provider approved successfully" });
  } catch (err) {
    console.error("Approve error:", err);
    res.status(500).json({ success: false, msg: "Failed to approve provider" });
  }
};

exports.rejectProvider = async (req, res) => {
  try {
    const { id } = req.params;
    const result =await prisma.serviceprovider.update({
      where: { id: Number(id) },
      data: { status: "REJECTED" },
    });
    await prisma.serviceproviderprofilepage.update({
      where: { email: result.email },
      data: { is_verified: false, status: "REJECTED" },
    });
    res.json({ success: true, msg: "Provider rejected successfully" });
  } catch (err) {
    console.error("Reject error:", err);
    res.status(500).json({ success: false, msg: "Failed to reject provider" });
  }
};

exports.blockProvider = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const server =  await prisma.serviceprovider.update({
      where: { id: Number(id) },
      data: { status: "BLOCKED" },
    });
    console.log(server);
    res.json({ success: true, msg: "Provider blocked successfully" });
  } catch (err) {
    console.error("Block error:", err);
    res.status(500).json({ success: false, msg: "Failed to block provider" });
  }
};

exports.unblockProvider = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.serviceprovider.update({
      where: { id: Number(id) },
      data: { status: "APPROVED" },
    });
    res.json({ success: true, msg: "Provider unblocked successfully" });
  } catch (err) {
    console.error("Unblock error:", err);
    res.status(500).json({ success: false, msg: "Failed to unblock provider" });
  }
};

exports.getServiceProviderPage = async (req,res)=>{
      try {
        const { business_name } = req.params;
        console.log(business_name);
        const basicInfo = await prisma.serviceproviderprofilepage.findFirst({
            where: { business_name },
        });
        const service_provider = await prisma.serviceprovider.findFirst({ where: { email: basicInfo.email} });
        const user_id = service_provider.id;

        const services = await prisma.userService.findMany({
            where: { user_id },
            select: { service_id: true },
        });

        const subcategories = await prisma.userSubcategory.findMany({
            where: { user_id },
            select: { subcategory_id: true },
        });

        const availability = await prisma.availability.findMany({
            where: { user_id },
            select: {
                day_of_week: true,
                start_time: true,
                end_time: true,
            },
        });

        const about = await prisma.portfolioabout.findFirst({
            where: { user_id },
            select: { description: true },
        });

        const gallery = await prisma.portfoliogallery.findMany({
            where: { user_id },
            select: { image_url: true },
        });

        const awards = await prisma.portfolioaward.findMany({
            where: { user_id },
            select: {
                award_title: true,
                award_file: true,
                file_type: true,
            },
        });

        const custom_service = await prisma.customService.findMany({
            where: { user_id }
        })

        const custom_subcategory = await prisma.customSubcategory.findMany({
            where: { user_id }
        })
    data = {
        service_provider,
      basicInfo,
      services: services.map(s => s.service_id),
      subcategories: subcategories.map(sc => sc.subcategory_id),
      custom_service,
      custom_subcategory,
      availability: availability.map(a => ({
        day: a.day_of_week,
        start: a.start_time,
        end: a.end_time,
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
    }
        
        return res.status(200).json({success: true, message: "Booking Page", data});
    } catch (error) {
        console.error(error);
        res.status(500).json({success: false, error: error.message });
    }
}


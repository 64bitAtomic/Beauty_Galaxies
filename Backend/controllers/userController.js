const bcrypt = require("bcrypt");
const validator = require("validator");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const prisma = require("../prisma/prisma");
require("dotenv").config();

// setup transporter (reusable)
const transporter = nodemailer.createTransport({
  service: "gmail", // or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});
// API for user registration

const userSignUp = async (req, res) => {
try {
    const { name, email, password, phone} = req.body;
    // Basic validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ msg: "All fields are required" });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ msg: "Invalid email address" });
    }
    if (password.length < 8) {
      return res.status(400).json({ msg: "Password must be at least 8 characters long" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const result = await prisma.client.create({
      data: { name, email, passwordHash: hashedPassword, phone }
    })
    console.log("Prisma create user result:", result);
    const token = jwt.sign({ userId: result.id, name }, process.env.JWT_SECRET);
    console.log(result);
    return res.status(200).json({success: true, message: "Signup successful",token});
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false ,message: "Something went wrong" });
  }
};

// API for user login
const userLogin = async (req,res) => {
  try {
    const {email,password} = req.body;
    if(!validator.isEmail(email))
      return res.status(400).json({ success: false, message: "Invalid email address" });

    if(password.length < 8)
      return res.status(400).json({ success: false, message: "Password must be at least 8 characters long" });

    const user = await prisma.client.findUnique({ where: { email } });
    //const [result] = await db.query("SELECT * FROM clients WHERE email = ?", [email]);
    if(user.length === 0)
      return res.status(401).json({ success: false, message: "Invalid email or password" });

    //const user = result[0];
    const passwordMatch = bcrypt.compare(password, user.passwordHash);
    if(!passwordMatch)
      return res.status(401).json({ success: false, message: "Invalid email or password" });

    const token = jwt.sign({ userId: user.id}, process.env.JWT_SECRET);
    // send confirmation email
    try {
      await transporter.sendMail({
        from: `"Beauty Galaxies" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "✅ Login Successful",
        html: `
          <div style="font-family: Arial, sans-serif; line-height:1.5;">
            <h2>Hello ${user.name},</h2>
            <p>You have successfully logged in to your account.</p>
            <p>If this wasn't you, please secure your account immediately.</p>
            <br/>
            <p>Best regards,</p>
            <strong>Beauty Galaxies Team</strong>
          </div>
        `
      });
      console.log("Login email sent to:", user.email);
    } catch (mailError) {
      console.error("Email sending failed:", mailError.message);
      // don't block login if email fails
    }
    return res.status(200).json({ success: true, message: "User logged in successfully", token});
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

// API for Google OAuth login/signup
const googleOAuth = async (req, res) => {
  try {
    const { email, name, avatar_url } = req.body;
    if(!validator.isEmail(email))
      return res.status(400).json({ success: false, message: "Invalid email address" });
    const user = await prisma.client.findFirst({ where: { email } })
    console.log("Google OAuth user lookup:", user);
    if(user) {
      // existing user, generate token
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
      return res.status(200).json({ success: true, message: "Login successful", token });
    } else {
      // new user, create account
      const insertResult = await prisma.client.create({
        data: { name, email, avatarUrl: avatar_url }
      })
      console.log("Google craeted OAuth user:", insertResult);
      //const [insertResult] = await db.query("INSERT INTO clients (name, email, avatar_url) VALUES (?, ?, ?)", [name, email, avatar_url]);
      const token = jwt.sign({ userId: insertResult.insertId }, process.env.JWT_SECRET);
      return res.status(201).json({ success: true, message: "Signup successful", token });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

// API to get user profile
const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await prisma.client.findUnique({ where: { id: userId }});
    console.log("User profile result:", user);
    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

// API to update user profile
const updateUserProfile = async (req, res) => {
  try{
    const userId = req.userId;
    const { name, phone, email, password, address1, address2 } = req.body;
    console.log("Update profile data:", { userId, name, phone, email, password, address1, address2 });
    if(password) {
      if(password.length < 8)
        return res.status(400).json({ success: false, message: "Password must be at least 8 characters long" });
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const updatedUser =  await prisma.client.update({
        where: { id: userId },
        data: { name, phone, email, passwordHash: hashedPassword, address1, address2 }
      });
      console.log("Prisma update result:", updatedUser);
      //const [result] = await db.query("UPDATE clients SET name = ?, phone = ?, email = ?, password_hash = ?, address1 = ?, address2 = ? WHERE id = ?", [name, phone, email, hashedPassword, address1, address2, userId]);
      return res.status(200).json({ success: true, message: "Profile updated successfully", user: updatedUser });
    }
    //const [result] = await db.query("UPDATE clients SET name = ?, phone = ?, email = ?, address1 = ?, address2 = ? WHERE id = ?", [name, phone, email, address1, address2,userId]);
    const updatedUser = await prisma.client.update({
      where: { id: userId },
      data : { name, phone, email, address1,address2 }
    })
    console.log("Prisma update result:", updatedUser);
    return res.status(200).json({ success: true, message: "Profile updated successfully", user: updatedUser });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
}

// API for avatar upload
const uploadAvatar = async (req, res) => { 
  try {
    const userId = req.userId;
    console.log("File received:", userId,req.file);
    const result = await prisma.client.update({ where: { id: userId }, data : { avatarUrl: `http://localhost:5000/uploads/${req.file.filename}`} })
    //const [result] = await db.query("UPDATE clients SET avatar_url = ? WHERE id = ?", [`http://localhost:5000/uploads/${req.file.filename}`, userId]);
    if(result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    res.json({ url: fileUrl });
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

module.exports = {  userLogin, userSignUp, googleOAuth, getUserProfile, uploadAvatar, updateUserProfile };
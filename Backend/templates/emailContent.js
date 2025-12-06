const accountApproved = (result) => { 
  
  return  `<div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f7fa; padding: 40px;">
    <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 25px rgba(0,0,0,0.08);">
      
      <!-- Header -->
      <div style="background: linear-gradient(90deg, #ff80bf, #a367dc); padding: 25px; text-align: center;">
        <img src="https://i.ibb.co/tKrGLZr/beauty-galaxies-logo.png" alt="Beauty Galaxies" width="120" style="margin-bottom: 10px;" />
        <h1 style="color: white; font-size: 26px; margin: 0;">Account Approved ✅</h1>
      </div>

      <!-- Body -->
      <div style="padding: 35px 30px;">
        <h2 style="color: #333;">Hi ${result.fullname},</h2>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Congratulations! Your account has been <strong>approved</strong> by our team.
        </p>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          You can now log in using your registered email and password to explore services and manage your profile on <strong>Beauty Galaxies</strong>.
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a href="https://beautygalaxies.com/login" 
             style="background: linear-gradient(90deg, #ff80bf, #a367dc); color: white; padding: 12px 28px; 
             border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 16px;">
            Go to Login
          </a>
        </div>

        <p style="font-size: 15px; color: #777; line-height: 1.5;">
          If you didn’t request this account, please ignore this email or contact our support team.
        </p>

        <p style="margin-top: 35px; font-size: 15px; color: #555;">
          Best regards,<br>
          <strong>Beauty Galaxies Team</strong>
        </p>
      </div>

      <!-- Footer -->
      <div style="background: #fafafa; text-align: center; padding: 18px 10px; color: #888; font-size: 13px; border-top: 1px solid #eee;">
        <p style="margin: 0;">&copy; ${new Date().getFullYear()} Beauty Galaxies. All rights reserved.</p>
        <p style="margin: 5px 0 0;">Follow us on 
          <a href="https://instagram.com/beautygalaxies" style="color: #a367dc; text-decoration: none;">Instagram</a> • 
          <a href="https://facebook.com/beautygalaxies" style="color: #a367dc; text-decoration: none;">Facebook</a>
        </p>
      </div>
    </div>
  </div>`};

  module.exports = { accountApproved};
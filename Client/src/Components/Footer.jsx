// import { motion } from "framer-motion";
// import React, { useState } from "react"; 
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedinIn,
//   FaYoutube,
//   FaGithub,
//   FaEnvelope,
//   FaPhone,
//   FaMapMarkerAlt,
//   FaHeart,
// } from "react-icons/fa";

// const colors = {
//   gradient: {
//     light: "from-pink-100 via-pink-200 to-purple-200",
//     dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
//   },
//   text: {
//     primary: "text-purple-800 dark:text-pink-200",
//     hover: "hover:text-pink-600 dark:hover:text-pink-400",
//   },
//   underline: "bg-pink-500 dark:bg-pink-400",
//   mobile: {
//     bg: "bg-pink-50 dark:bg-gray-800",
//     hover: "hover:bg-pink-200 dark:hover:bg-gray-700",
//   },
//   logoText: "text-pink-800 dark:text-pink-400",
//   menuBtn: "text-pink-800 dark:text-pink-300",
// };

// const Footer = () => {
//   const containerVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5 },
//     },
//   };

//   const socialVariants = {
//     hover: {
//       scale: 1.2,
//       rotate: 10,
//       transition: {
//         type: "spring",
//         stiffness: 400,
//         damping: 10,
//       },
//     },
//   };

//   const linkHoverVariants = {
//     hover: {
//       x: 5,
//       transition: {
//         type: "spring",
//         stiffness: 400,
//         damping: 10,
//       },
//     },
//   };

//   const socialLinks = [
//     {
//       icon: FaFacebookF,
//       href: "#",
//       color: "hover:text-blue-600",
//       name: "Facebook",
//     },
//     {
//       icon: FaInstagram,
//       href: "#",
//       color: "hover:text-pink-600",
//       name: "Instagram",
//     },
//     {
//       icon: FaTwitter,
//       href: "#",
//       color: "hover:text-blue-400",
//       name: "Twitter",
//     },
//     {
//       icon: FaLinkedinIn,
//       href: "#",
//       color: "hover:text-blue-700",
//       name: "LinkedIn",
//     },
//     {
//       icon: FaYoutube,
//       href: "#",
//       color: "hover:text-red-600",
//       name: "YouTube",
//     },
//     { icon: FaGithub, href: "#", color: "hover:text-gray-600", name: "GitHub" },
//   ];

//   const companyLinks = [
//     { name: "About Us", link: "#" },
//     { name: "Our Vision", link: "#" },
//     { name: "Our Mission", link: "#" },
//     { name: "Leadership Team", link: "#" },
//     { name: "Careers", link: "#" },
//     { name: "Work With Us", link: "#" },
//     { name: "Provider", link: "/form" },
//     { name: "News & Updates", link: "#" },
//   ];

//   const legalLinks = [
//     "Terms & Conditions",
//     "Privacy Policy",
//     "Cookie Policy",
//     "Refund Policy",
//     "Shipping Policy",
//     "Contact Us",
//     "FAQ",
//     "Support",
//   ];

//   const [showAdminModal, setShowAdminModal] = useState(false);

//   return (
//     <motion.footer
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-100px" }}
//       variants={containerVariants}
//       className={`bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} relative overflow-hidden`}
//     >
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={{
//             scale: [1, 1.2, 1],
//             rotate: [0, 180, 360],
//             opacity: [0.1, 0.2, 0.1],
//           }}
//           transition={{
//             duration: 20,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-pink-300/20 to-purple-400/20 rounded-full"
//         />
//         <motion.div
//           animate={{
//             scale: [1.2, 1, 1.2],
//             rotate: [360, 180, 0],
//             opacity: [0.1, 0.3, 0.1],
//           }}
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//           className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-purple-300/20 to-pink-400/20 rounded-full"
//         />
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
//           {/* Column 1: Company Links */}
//           <motion.div variants={itemVariants} className="space-y-6">
//             <motion.div whileHover={{ scale: 1.02 }} className="relative">
//               <h3
//                 className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
//               >
//                 Company
//                 <motion.div
//                   initial={{ width: 0 }}
//                   whileInView={{ width: "60px" }}
//                   transition={{ duration: 0.8, delay: 0.3 }}
//                   className={`absolute bottom-0 left-0 h-1 ${colors.underline} rounded-full`}
//                 />
//               </h3>
//             </motion.div>

//             <ul className="space-y-3">
//               {companyLinks.map((item, index) => (
//                 <motion.li
//                   key={index}
//                   variants={linkHoverVariants}
//                   whileHover="hover"
//                   className="group"
//                 >
//                   <a
//                     href={item.link}
//                     className={`${colors.text.primary} ${colors.text.hover} transition-all duration-300 flex items-center group-hover:translate-x-1`}
//                   >
//                     <span className="w-2 h-2 bg-pink-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
//                     {item.name}
//                   </a>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Column 2: Legal & Support */}
//           <motion.div variants={itemVariants} className="space-y-6">
//             <motion.div whileHover={{ scale: 1.02 }} className="relative">
//               <h3
//                 className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
//               >
//                 Legal & Support
//                 <motion.div
//                   initial={{ width: 0 }}
//                   whileInView={{ width: "60px" }}
//                   transition={{ duration: 0.8, delay: 0.4 }}
//                   className={`absolute bottom-0 left-0 h-1 ${colors.underline} rounded-full`}
//                 />
//               </h3>
//             </motion.div>

//             <ul className="space-y-3">
//               {legalLinks.map((link, index) => (
//                 <motion.li
//                   key={index}
//                   variants={linkHoverVariants}
//                   whileHover="hover"
//                   className="group"
//                 >
//                   <a
//                     href="#"
//                     className={`${colors.text.primary} ${colors.text.hover} transition-all duration-300 flex items-center group-hover:translate-x-1`}
//                   >
//                     <span className="w-2 h-2 bg-pink-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
//                     {link}
//                   </a>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Column 3: Social Media & Contact */}
//           <motion.div variants={itemVariants} className="space-y-6">
//             <motion.div whileHover={{ scale: 1.02 }} className="relative">
//               <h3
//                 className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
//               >
//                 Connect With Us
//                 <motion.div
//                   initial={{ width: 0 }}
//                   whileInView={{ width: "60px" }}
//                   transition={{ duration: 0.8, delay: 0.5 }}
//                   className={`absolute bottom-0 left-0 h-1 ${colors.underline} rounded-full`}
//                 />
//               </h3>
//             </motion.div>

//             {/* Contact Info */}
//             <div className="space-y-4 mb-6">
//               <motion.div
//                 whileHover={{ x: 5 }}
//                 className={`flex items-center space-x-3 ${colors.text.primary}`}
//               >
//                 <FaEnvelope className="text-pink-500" />
//                 <span>hello@company.com</span>
//               </motion.div>
//               <motion.div
//                 whileHover={{ x: 5 }}
//                 className={`flex items-center space-x-3 ${colors.text.primary}`}
//               >
//                 <FaPhone className="text-pink-500" />
//                 <span>+1 (555) 123-4567</span>
//               </motion.div>
//               <motion.div
//                 whileHover={{ x: 5 }}
//                 className={`flex items-center space-x-3 ${colors.text.primary}`}
//               >
//                 <FaMapMarkerAlt className="text-pink-500" />
//                 <span>123 Innovation St, Tech City</span>
//               </motion.div>
//             </div>

//             {/* Social Media Links */}
//             <div>
//               <p className={`${colors.text.primary} mb-4 font-medium`}>
//                 Follow us on social media
//               </p>
//               <div className="flex flex-wrap gap-3">
//                 {socialLinks.map((social, index) => (
//                   <motion.a
//                     key={index}
//                     href={social.href}
//                     variants={socialVariants}
//                     whileHover="hover"
//                     whileTap={{ scale: 0.95 }}
//                     className={`
//                       w-12 h-12 rounded-xl bg-white/20 dark:bg-gray-800/50 
//                       backdrop-blur-sm border border-white/30 dark:border-gray-700/50
//                       flex items-center justify-center
//                       ${colors.text.primary} ${social.color}
//                       shadow-lg hover:shadow-xl
//                       transition-all duration-300
//                       group
//                     `}
//                     title={social.name}
//                   >
//                     <social.icon className="text-xl group-hover:scale-110 transition-transform duration-200" />
//                   </motion.a>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom Section */}
//         <motion.div
//           variants={itemVariants}
//           className="mt-12 pt-8 border-t border-pink-300/30 dark:border-gray-700/30"
//         >
//           <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
//             <motion.div
//               className={`${colors.text.primary} text-center md:text-left flex items-center space-x-2`}
//               whileHover={{ scale: 1.02 }}
//             >
//               <span>© 2024 Beauty Galaxies. Made with</span>
//               <motion.div
//                 animate={{
//                   scale: [1, 1.2, 1],
//                   rotate: [0, 10, -10, 0],
//                 }}
//                 transition={{
//                   duration: 2,
//                   repeat: Infinity,
//                   repeatType: "reverse",
//                 }}
//               >
//                 <FaHeart className="text-red-500" />
//               </motion.div>
//               <span>All rights reserved.</span>
//             </motion.div>

//             <motion.div
//               className="flex items-center space-x-6"
//               whileHover={{ scale: 1.02 }}
//             >
//               <a
//                 href="#"
//                 className={`${colors.text.primary} ${colors.text.hover} transition-colors duration-300`}
//               >
//                 Sitemap
//               </a>
//               <a
//                 href="#"
//                 className={`${colors.text.primary} ${colors.text.hover} transition-colors duration-300`}
//               >
//                 Accessibility
//               </a>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;


import { motion } from "framer-motion";
import React, { useState } from "react"; 
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";

const colors = {
  gradient: {
    light: "from-pink-100 via-pink-200 to-purple-200",
    dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
  },
  text: {
    primary: "text-purple-800 dark:text-pink-200",
    hover: "hover:text-pink-600 dark:hover:text-pink-400",
  },
  underline: "bg-pink-500 dark:bg-pink-400",
  mobile: {
    bg: "bg-pink-50 dark:bg-gray-800",
    hover: "hover:bg-pink-200 dark:hover:bg-gray-700",
  },
  logoText: "text-pink-800 dark:text-pink-400",
  menuBtn: "text-pink-800 dark:text-pink-300",
};

const Footer = () => {
  const { t, i18n } = useTranslation();
  
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const socialVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const linkHoverVariants = {
    hover: {
      x: i18n.language === 'ar' ? -5 : 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
  };

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "#",
      color: "hover:text-blue-600",
      name: t("footer.socialLinks.facebook"),
    },
    {
      icon: FaInstagram,
      href: "#",
      color: "hover:text-pink-600",
      name: t("footer.socialLinks.instagram"),
    },
    {
      icon: FaTwitter,
      href: "#",
      color: "hover:text-blue-400",
      name: t("footer.socialLinks.twitter"),
    },
    {
      icon: FaLinkedinIn,
      href: "#",
      color: "hover:text-blue-700",
      name: t("footer.socialLinks.linkedin"),
    },
    {
      icon: FaYoutube,
      href: "#",
      color: "hover:text-red-600",
      name: t("footer.socialLinks.youtube"),
    },
    { 
      icon: FaGithub, 
      href: "#", 
      color: "hover:text-gray-600", 
      name: t("footer.socialLinks.github") 
    },
  ];

  const companyLinks = [
    { name: t("footer.companyLinks.aboutUs"), link: "#" },
    { name: t("footer.companyLinks.ourVision"), link: "#" },
    { name: t("footer.companyLinks.ourMission"), link: "#" },
    { name: t("footer.companyLinks.leadershipTeam"), link: "#" },
    { name: t("footer.companyLinks.careers"), link: "#" },
    { name: t("footer.companyLinks.workWithUs"), link: "#" },
    { name: t("footer.companyLinks.provider"), link: "/form" },
    { name: t("footer.companyLinks.newsUpdates"), link: "#" },
  ];

  const legalLinks = [
    t("footer.legalLinks.termsConditions"),
    t("footer.legalLinks.privacyPolicy"),
    t("footer.legalLinks.cookiePolicy"),
    t("footer.legalLinks.refundPolicy"),
    t("footer.legalLinks.shippingPolicy"),
    t("footer.legalLinks.contactUs"),
    t("footer.legalLinks.faq"),
    t("footer.legalLinks.support"),
  ];

  const [showAdminModal, setShowAdminModal] = useState(false);

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className={`bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} relative overflow-hidden`}
      dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-pink-300/20 to-purple-400/20 rounded-full"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-purple-300/20 to-pink-400/20 rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Column 1: Company Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="relative">
              <h3
                className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
              >
                {t("footer.company")}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "60px" }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className={`absolute bottom-0 ${i18n.language === 'ar' ? 'right-0' : 'left-0'} h-1 ${colors.underline} rounded-full`}
                />
              </h3>
            </motion.div>

            <ul className="space-y-3">
              {companyLinks.map((item, index) => (
                <motion.li
                  key={index}
                  variants={linkHoverVariants}
                  whileHover="hover"
                  className="group"
                >
                  <a
                    href={item.link}
                    className={`${colors.text.primary} ${colors.text.hover} transition-all duration-300 flex items-center group-hover:translate-x-1 ${
                      i18n.language === 'ar' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span className={`w-2 h-2 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                      i18n.language === 'ar' ? 'ml-3' : 'mr-3'
                    }`}></span>
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 2: Legal & Support */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="relative">
              <h3
                className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
              >
                {t("footer.legalSupport")}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "60px" }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className={`absolute bottom-0 ${i18n.language === 'ar' ? 'right-0' : 'left-0'} h-1 ${colors.underline} rounded-full`}
                />
              </h3>
            </motion.div>

            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <motion.li
                  key={index}
                  variants={linkHoverVariants}
                  whileHover="hover"
                  className="group"
                >
                  <a
                    href="#"
                    className={`${colors.text.primary} ${colors.text.hover} transition-all duration-300 flex items-center group-hover:translate-x-1 ${
                      i18n.language === 'ar' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span className={`w-2 h-2 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                      i18n.language === 'ar' ? 'ml-3' : 'mr-3'
                    }`}></span>
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Social Media & Contact */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="relative">
              <h3
                className={`text-2xl font-bold ${colors.text.primary} mb-6 relative`}
              >
                {t("footer.connectWithUs")}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "60px" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className={`absolute bottom-0 ${i18n.language === 'ar' ? 'right-0' : 'left-0'} h-1 ${colors.underline} rounded-full`}
                />
              </h3>
            </motion.div>

            {/* Contact Info */}
            <div className="space-y-4 mb-6">
              <motion.div
                whileHover={{ x: i18n.language === 'ar' ? -5 : 5 }}
                className={`flex items-center space-x-3 ${colors.text.primary} ${
                  i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <FaEnvelope className="text-pink-500" />
                <span>{t("footer.contact.email")}</span>
              </motion.div>
              <motion.div
                whileHover={{ x: i18n.language === 'ar' ? -5 : 5 }}
                className={`flex items-center space-x-3 ${colors.text.primary} ${
                  i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <FaPhone className="text-pink-500" />
                <span>{t("footer.contact.phone")}</span>
              </motion.div>
              <motion.div
                whileHover={{ x: i18n.language === 'ar' ? -5 : 5 }}
                className={`flex items-center space-x-3 ${colors.text.primary} ${
                  i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <FaMapMarkerAlt className="text-pink-500" />
                <span>{t("footer.contact.address")}</span>
              </motion.div>
            </div>

            {/* Social Media Links */}
            <div>
              <p className={`${colors.text.primary} mb-4 font-medium`}>
                {t("footer.followUs")}
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    variants={socialVariants}
                    whileHover="hover"
                    whileTap={{ scale: 0.95 }}
                    className={`
                      w-12 h-12 rounded-xl bg-white/20 dark:bg-gray-800/50 
                      backdrop-blur-sm border border-white/30 dark:border-gray-700/50
                      flex items-center justify-center
                      ${colors.text.primary} ${social.color}
                      shadow-lg hover:shadow-xl
                      transition-all duration-300
                      group
                    `}
                    title={social.name}
                  >
                    <social.icon className="text-xl group-hover:scale-110 transition-transform duration-200" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-pink-300/30 dark:border-gray-700/30"
        >
          <div className={`flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 ${
            i18n.language === 'ar' ? 'md:flex-row-reverse' : ''
          }`}>
            <motion.div
              className={`${colors.text.primary} text-center md:text-left flex items-center space-x-2 ${
                i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <span>{t("footer.copyright")}</span>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <FaHeart className="text-red-500" />
              </motion.div>
              <span>{t("footer.allRightsReserved")}</span>
            </motion.div>

            <motion.div
              className={`flex items-center space-x-6 ${
                i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <a
                href="#"
                className={`${colors.text.primary} ${colors.text.hover} transition-colors duration-300`}
              >
                {t("footer.bottomLinks.sitemap")}
              </a>
              <a
                href="#"
                className={`${colors.text.primary} ${colors.text.hover} transition-colors duration-300`}
              >
                {t("footer.bottomLinks.accessibility")}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
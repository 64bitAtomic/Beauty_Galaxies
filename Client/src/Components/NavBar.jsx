import { useState, useEffect, useContext } from "react";
import { Menu, X, User, LogOut, Settings, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HiSun, HiMoon, HiLanguage } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import logo from "./Assets/beauty_galaxies.png";

// You can create these dropdown components or keep your existing ones
// For this example, I'll assume they exist and are styled similarly.
import BookDropdown from "./BookDropdown";
import PlansDropdown from "./PlansDropdown";
import Dropdown from "./Dropdown";

export default function NavBar() {
  const { setUserData, userData, getUserProfileData } = useContext(AppContext);
  const {  toggleLang, isDark, toggleTheme, setIsDark } = useContext(AppContext);
  const { t } = useTranslation();

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);

  const handleGetUserData = async () => {
    
    const user = await getUserProfileData();
    console.log("User Data Retrieved:", user);
    if(user) {
      setUserData(user);
    }
    console.log("Fetched User Data:", user);
    console.log("Fetched User Data Image:", user.avatarUrl);
    //userData.avatar_url = user.avatar_url; // Ensure avatar_url is updated
  }

  //Reusable component for the theme toggle button
  const ThemeToggleButton = () => (
    <ActionButton onClick={toggleTheme} >
      <AnimatePresence mode="wait">
                <motion.div
                  key={isDark ? "moon" : "sun"}
                  initial={{ opacity: 0, rotate: -30 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 30 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? <HiSun className="w-5 h-5 text-yellow-400" /> : <HiMoon className="w-5 h-5 text-pink-500" />}
                </motion.div>
      </AnimatePresence>
    </ActionButton>
  )

  // Effect to handle theme initialization and body scroll lock
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (userData === null && token) {
      handleGetUserData();
    }

    const Stoken = localStorage.getItem("sToken");
    console.log("Service Provider Token:", Stoken);
    
    console.log("User Data in NavBar:", userData);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  const roles = [
    { name: "User", href: "/login", icon: <User size={16} /> },
    { name: "provider", href: "/form", icon: <LayoutDashboard size={16} /> },
  ];

  const navLinks = [
    { name: t("nav.book"), href: "/book", hasDropdown: true, component: <BookDropdown /> },
    { name: t("nav.womenService"), href: "/service" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.ourMembers"), href: "/our-members", hasDropdown: true, component: <Dropdown /> },
    { name: t("nav.plan"), href: "#plans", hasDropdown: true, component: <PlansDropdown /> },
    { name: t("nav.contact"), href: "#contact" },
  ];
  
  const userMenuItems = [
    { name: "Profile", href: "/profile", icon: <User size={16} /> },
    { name: "Dashboard", href: "/user-dashboard", icon: <LayoutDashboard size={16} /> },
    { name: "Settings", href: "/settings", icon: <Settings size={16} /> },
    { name: "Logout", href: "/logout", icon: <LogOut size={16} /> },
  ];

  const handleAuthClick = () => {
    if (userData) {
      setProfileOpen(!isProfileOpen);
    } else {
      setDropdownOpen(!isDropdownOpen);
      //navigate("/login");
    }
  };

  // Animation Variants
  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const mobileMenuVariant = {
    hidden: { opacity: 0, y: "-100%" },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "circOut" } },
    exit: { opacity: 0, y: "-100%", transition: { duration: 0.3, ease: "circIn" } },
  };

  const mobileLinkVariant = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };
  
  return (
    <>
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 rounded-2xl
                    border border-white/10 dark:border-white/5
                    shadow-lg shadow-black/5 dark:shadow-pink-500/5
                    bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.img
              src={logo}
              alt={t("nav.brand")}
              className="w-8 h-8 drop-shadow-lg"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              {t("nav.brand")}
            </span>
          </a>

       {/* Desktop Navigation Links */}
<ul className="hidden lg:flex items-center gap-2">
  {navLinks.map((link) => (
    <li key={link.name} className="relative group">
      <a
        href={link.href}
        className="px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300
                   transition-colors duration-300 relative
                   hover:text-pink-600 dark:hover:text-pink-400"
      >
        {link.name}
      </a>
      {link.hasDropdown && (
        // This is the modified container
        <div className="absolute top-full left-3/2 -translate-x-1/2 w-[95vw] max-w-6xl pt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300">
          {link.component}
        </div>
      )}
    </li>
  ))}
</ul>
 <div id="google_translate_element" className="ml-4"></div>
          
          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <ActionButton onClick={toggleLang}>
              <HiLanguage className="w-5 h-5" />
            </ActionButton>

             <div className="hidden lg:flex">
    <ThemeToggleButton />
  </div>

            <div className="relative">
              <button
                onClick={handleAuthClick}
                className="w-10 h-10 rounded-full flex items-center justify-center
                          bg-pink-100/50 dark:bg-pink-900/50 
                          ring-2 ring-pink-300 dark:ring-pink-700 ring-offset-2 ring-offset-transparent
                          hover:scale-105 transition-transform duration-300"
              >
                {userData ? (
                  <img
                    className="w-full h-full rounded-full object-cover"
                    src={userData.avatarUrl}
                    alt="profile"
                  />
                ) : (
                  <User className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                )}
              </button>
              <UserSwitchDropdown isOpen={isDropdownOpen} items={roles} />
              <ProfileDropdown isOpen={isProfileOpen} items={userMenuItems} />
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <ActionButton onClick={() => setMobileMenuOpen(true)}>
                <Menu className="w-5 h-5" />
              </ActionButton>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100] bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg lg:hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <a href="/" className="flex items-center gap-2">
                <img src={logo} alt={t("nav.brand")} className="w-8 h-8"/>
                <span className="text-xl font-bold">{t("nav.brand")}</span>
              </a>
              <div className="flex items-center gap-2">
          <ThemeToggleButton /> {/* Add the theme button here */}
          <ActionButton onClick={() => setMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </ActionButton>
        </div>
            </div>
            
            <motion.ul
              className="flex flex-col p-8 space-y-6"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.07 }}
            >
              {navLinks.map((link) => (
                <motion.li key={link.name} variants={mobileLinkVariant}>
                  <a href={link.href} className="text-2xl font-semibold text-gray-800 dark:text-gray-200" onClick={() => setMobileMenuOpen(false)}>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Helper component for consistent icon buttons
const ActionButton = ({ onClick, children }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="w-10 h-10 rounded-full flex items-center justify-center 
               bg-white/50 dark:bg-slate-800/50 
               text-gray-700 dark:text-gray-300
               shadow-sm border border-transparent hover:border-pink-200 dark:hover:border-pink-800 transition-colors"
  >
    {children}
  </motion.button>
);

// Helper component for the Profile Dropdown
const ProfileDropdown = ({ isOpen, items }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="absolute top-14 right-0 z-20 w-56 rounded-2xl
                   border border-white/20 dark:border-slate-700/50
                   shadow-xl shadow-black/10 dark:shadow-pink-500/10
                   bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl"
      >
        <div className="p-2">
          {items.map((item, i) => (
            <a
              href={item.href}
              key={i}
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 
                         rounded-lg hover:bg-pink-100/50 dark:hover:bg-pink-900/50 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);


const UserSwitchDropdown =  ({ isOpen, items }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="absolute top-14 right-0 z-20 w-56 rounded-2xl
                   border border-white/20 dark:border-slate-700/50
                   shadow-xl shadow-black/10 dark:shadow-pink-500/10
                   bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl"
      >
        <div className="p-2">
          {items.map((item, i) => (
            <a
              href={item.href}
              key={i}
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 
                         rounded-lg hover:bg-pink-100/50 dark:hover:bg-pink-900/50 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

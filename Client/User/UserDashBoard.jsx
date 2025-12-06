// import { useContext, useEffect, useState } from 'react';
// import { LogOut, Moon, Sun, Globe } from "lucide-react"; 
// import { 
//   Calendar, 
//   CreditCard, 
//   User, 
//   Star, 
//   AlertTriangle, 
//   MessageCircle, 
//   Menu, 
//   X,
//   Home
// } from 'lucide-react';
// import UserForm from './UserForm';
// import DashboardContent from './DashboardContent';
// import colors from '../src/utilities/theme';
// import UserBookings from './UserBookings'
// import { AppContext } from '../src/context/AppContext';
// import { useLocation } from 'react-router-dom';
// const UserDashBoard = () => {
//   const { userData, getUserProfileData } = useContext(AppContext);
//   const [open, setOpen] = useState(false);
//   let user =  userData || false;
//   const { isDark, toggleTheme, setIsDark} = useContext(AppContext);
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const location = useLocation();



//   const navItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: Home },
//     { id: 'bookings', label: 'Bookings', icon: Calendar },
//     { id: 'payments', label: 'Payments', icon: CreditCard },
//     { id: 'profile', label: 'Profile', icon: User },
//     { id: 'reviews', label: 'Technicians', icon: Star },
//     { id: 'disputes', label: 'Dispute', icon: AlertTriangle },
//     { id: 'chat', label: 'Chat', icon: MessageCircle },
//   ];

//   useEffect(() => {
//   const params = new URLSearchParams(location.search);
//   const tab = params.get("tab");
//   const clientId = params.get("clientId");

//   if (tab) setActiveTab(tab);

//   if (tab === "bookings" && clientId) {
//     // Optional: pass clientId to your <UserBookings /> component
//     console.log("📦 Client ID from URL:", clientId);
//   }
// }, [location.search]);

//   const LogOutUser = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     window.location.href = "/"; // Redirect to home or login page
//   }

//   const handleGetUserData = async () => {
//     const user = await getUserProfileData();
//     console.log("Fetched User Data in Dashboard:", user);
//   }

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return <DashboardContent/> ;
//       case 'bookings':
//         return <UserBookings/>
//       case 'payments':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Payment History
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               View your payment history and manage payment methods.
//             </p>
//           </div>
//         );
//       case 'profile':
//         return <UserForm />;
//       case 'reviews':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Review Technicians
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Rate and review the technicians who have provided services.
//             </p>
//           </div>
//         );
//       case 'disputes':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Raise Dispute
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Submit and track any service-related disputes or issues.
//             </p>
//           </div>
//         );
//       case 'chat':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               In-App Chat
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Communicate with technicians and support team.
//             </p>
//           </div>
//         );
//       default:
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Content Area
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Select a navigation item to view content.
//             </p>
//           </div>
//         );
//     }
//   };

//     useEffect(() => {
//       handleGetUserData();
//       console.log("User in Dashboard:",user);
      
//       const savedTheme = localStorage.getItem("theme");
//       if (savedTheme === "dark") {
//         document.documentElement.classList.add("dark");
//         setIsDark(true);
//       }
//     }, []);
//   return (
//     <div className={`min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//          {/* Logo */}
//           <div className="p-7 space-x-2">
//             <a href="/">
//             <h2 className={`text-2xl font-bold ${colors.logoText}`}>
//               Beauty Galaxies
//             </h2>
//             </a>
//           </div>


// {/* Navbar (centered top) */}
//           <div className="fixed rounded-4xl top-4 left-1/2 transform -translate-x-1/2 z-40 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
//             <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14">
//               {/* Desktop Nav */}
//               <nav className="hidden lg:flex items-center space-x-6">
//                 {navItems.map((item) => {
//                   const Icon = item.icon;
//                   const isActive = activeTab === item.id;

//                   return (
//                     <button
//                       key={item.id}
//                       onClick={() => setActiveTab(item.id)}
//                       className={`flex items-center space-x-2 px-3 py-2 rounded-full transition ${
//                         isActive
//                           ? "bg-black dark:bg-pink-600 text-white shadow-md"
//                           : "text-gray-700  dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//                       }`}
//                     >
//                       <Icon className="w-4 h-4" />
//                       <span className="text-sm font-medium">{item.label}</span>
//                     </button>
//                   );
//                 })}
//               </nav>
//             </div>

//             {/* Mobile Nav Dropdown */}
//             {sidebarOpen && (
//               <div className="lg:hidden bg-white dark:bg-gray-800 shadow-md border-t border-gray-200 dark:border-gray-700">
//                 {navItems.map((item) => {
//                   const Icon = item.icon;
//                   const isActive = activeTab === item.id;

//                   return (
//                     <button
//                       key={item.id}
//                       onClick={() => {
//                         setActiveTab(item.id);
//                         setSidebarOpen(false);
//                       }}
//                       className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition ${
//                         isActive
//                           ? "bg-gray-200 dark:bg-gray-700 text-pink-600"
//                           : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//                       }`}
//                     >
//                       <Icon className="w-5 h-5" />
//                       <span className="font-medium">{item.label}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

// {/* User Info (top-right corner) */}
// <div className="fixed top-4 right-2 z-50 w-auto rounded-4xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
//   <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14 relative">
//     {/* User + Mobile Menu */}
//     <div className="flex items-center space-x-4">
//       {/* User Info */}
//       <div className="hidden lg:flex items-center space-x-3 relative">
//         {/* Avatar Button */}
//        <div 
//   onClick={() => setOpen(!open)} 
//   className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
// >
//   { user?.avatarUrl ? (
//     <img 
//       src={user.avatarUrl} 
//       alt="User avatar" 
//       className="w-full h-full object-cover" 
//     />
//   ) : (
//     <div className="w-full h-full bg-pink-400 flex items-center justify-center text-white font-bold">
//       {user?.name?.charAt(0) || "U"}
//     </div>
//   )}
// </div>


//         {/* Dropdown */}
//         {open && (
//           <div className="absolute right-0 top-12 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 animate-fade-in">
//             {/* Settings Header */}
//             <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
//               Settings
//             </p>

//             {/* Theme Toggle */}
//             <button
//               onClick={toggleTheme}
//               className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
//             >
//               {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
//               <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
//             </button>

//             {/* Language */}
//             <button className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
//               <Globe className="w-4 h-4" />
//               <span>Language</span>
//             </button>

//             {/* Logout */}
//             <button onClick={LogOutUser} className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-100 dark:hover:bg-red-700 text-sm text-red-600 dark:text-red-400">
//               <LogOut className="w-4 h-4" />
//               <span>Logout</span>
//             </button>
//           </div>
//         )}

//         {/* User Name & Email */}
//         <div>
//           <p className={`font-medium ${colors.text.primary}`}>{user.name}</p>
//           <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
//         </div>
//       </div>

//       {/* Mobile Menu Btn */}
//       <button
//         onClick={() => setSidebarOpen(!sidebarOpen)}
//         className={`lg:hidden p-2 rounded-lg ${colors.mobile.bg} ${colors.mobile.hover}`}
//       >
//         {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//       </button>
//     </div>
//   </div>
// </div>


//       {/* Main Content */}
//       <div className="pt-20 mt-4 px-4 lg:px-8">
//         <div className="max-w-7xl mx-auto">
          
//             {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDashBoard;
























// import { useContext, useEffect, useState } from 'react';
// import { LogOut, Moon, Sun, Globe } from "lucide-react"; 
// import { 
//   Calendar, 
//   CreditCard, 
//   User, 
//   Star, 
//   AlertTriangle, 
//   MessageCircle, 
//   Menu, 
//   X,
//   Home
// } from 'lucide-react';
// import UserForm from './UserForm';
// import DashboardContent from './DashboardContent';
// import colors from '../src/utilities/theme';
// import UserBookings from './UserBookings'
// import { AppContext } from '../src/context/AppContext';
// import { useLocation } from 'react-router-dom';

// const UserDashBoard = () => {
//   const { userData, getUserProfileData } = useContext(AppContext);
//   const [open, setOpen] = useState(false);
//   let user =  userData || false;
//   const { isDark, toggleTheme, setIsDark} = useContext(AppContext);
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const location = useLocation();
//   const [clientId, setClientId] = useState(null); // Add this state

//   const navItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: Home },
//     { id: 'bookings', label: 'Bookings', icon: Calendar },
//     { id: 'payments', label: 'Payments', icon: CreditCard },
//     { id: 'profile', label: 'Profile', icon: User },
//     { id: 'reviews', label: 'Technicians', icon: Star },
//     { id: 'disputes', label: 'Dispute', icon: AlertTriangle },
//     { id: 'chat', label: 'Chat', icon: MessageCircle },
//   ];

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const tab = params.get("tab");
//     const clientIdFromUrl = params.get("clientId");

//     if (tab) setActiveTab(tab);

//     if (clientIdFromUrl) {
//       setClientId(clientIdFromUrl);
//       console.log("📦 Client ID from URL:", clientIdFromUrl);
//     } else if (userData?.id) {
//       // Use user ID from context if no clientId in URL
//       setClientId(userData.id);
//       console.log("📦 Client ID from user data:", userData.id);
//     }
//   }, [location.search, userData]);

//   const LogOutUser = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     window.location.href = "/"; // Redirect to home or login page
//   }

//   const handleGetUserData = async () => {
//     const user = await getUserProfileData();
//     console.log("Fetched User Data in Dashboard:", user);
//   }

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return <DashboardContent/> ;
//       case 'bookings':
//         return <UserBookings clientId={clientId} />; // Pass clientId as prop
//       case 'payments':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Payment History
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               View your payment history and manage payment methods.
//             </p>
//           </div>
//         );
//       case 'profile':
//         return <UserForm />;
//       case 'reviews':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Review Technicians
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Rate and review the technicians who have provided services.
//             </p>
//           </div>
//         );
//       case 'disputes':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Raise Dispute
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Submit and track any service-related disputes or issues.
//             </p>
//           </div>
//         );
//       case 'chat':
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               In-App Chat
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Communicate with technicians and support team.
//             </p>
//           </div>
//         );
//       default:
//         return (
//           <div className="space-y-6">
//             <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
//               Content Area
//             </h1>
//             <p className="text-gray-600 dark:text-gray-400">
//               Select a navigation item to view content.
//             </p>
//           </div>
//         );
//     }
//   };

//   useEffect(() => {
//     handleGetUserData();
//     console.log("User in Dashboard:", user);
    
//     const savedTheme = localStorage.getItem("theme");
//     if (savedTheme === "dark") {
//       document.documentElement.classList.add("dark");
//       setIsDark(true);
//     }
//   }, []);

//   return (
//     <div className={`min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//       {/* Logo */}
//       <div className="p-7 space-x-2">
//         <a href="/">
//           <h2 className={`text-2xl font-bold ${colors.logoText}`}>
//             Beauty Galaxies
//           </h2>
//         </a>
//       </div>

//       {/* Navbar (centered top) */}
//       <div className="fixed rounded-4xl top-4 left-1/2 transform -translate-x-1/2 z-40 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14">
//           {/* Desktop Nav */}
//           <nav className="hidden lg:flex items-center space-x-6">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = activeTab === item.id;

//               return (
//                 <button
//                   key={item.id}
//                   onClick={() => setActiveTab(item.id)}
//                   className={`flex items-center space-x-2 px-3 py-2 rounded-full transition ${
//                     isActive
//                       ? "bg-black dark:bg-pink-600 text-white shadow-md"
//                       : "text-gray-700  dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//                   }`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   <span className="text-sm font-medium">{item.label}</span>
//                 </button>
//               );
//             })}
//           </nav>
//         </div>

//         {/* Mobile Nav Dropdown */}
//         {sidebarOpen && (
//           <div className="lg:hidden bg-white dark:bg-gray-800 shadow-md border-t border-gray-200 dark:border-gray-700">
//             {navItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = activeTab === item.id;

//               return (
//                 <button
//                   key={item.id}
//                   onClick={() => {
//                     setActiveTab(item.id);
//                     setSidebarOpen(false);
//                   }}
//                   className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition ${
//                     isActive
//                       ? "bg-gray-200 dark:bg-gray-700 text-pink-600"
//                       : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//                   }`}
//                 >
//                   <Icon className="w-5 h-5" />
//                   <span className="font-medium">{item.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* User Info (top-right corner) */}
//       <div className="fixed top-4 right-2 z-50 w-auto rounded-4xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
//         <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14 relative">
//           {/* User + Mobile Menu */}
//           <div className="flex items-center space-x-4">
//             {/* User Info */}
//             <div className="hidden lg:flex items-center space-x-3 relative">
//               {/* Avatar Button */}
//               <div 
//                 onClick={() => setOpen(!open)} 
//                 className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
//               >
//                 { user?.avatarUrl ? (
//                   <img 
//                     src={user.avatarUrl} 
//                     alt="User avatar" 
//                     className="w-full h-full object-cover" 
//                   />
//                 ) : (
//                   <div className="w-full h-full bg-pink-400 flex items-center justify-center text-white font-bold">
//                     {user?.name?.charAt(0) || "U"}
//                   </div>
//                 )}
//               </div>

//               {/* Dropdown */}
//               {open && (
//                 <div className="absolute right-0 top-12 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 animate-fade-in">
//                   {/* Settings Header */}
//                   <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
//                     Settings
//                   </p>

//                   {/* Theme Toggle */}
//                   <button
//                     onClick={toggleTheme}
//                     className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
//                   >
//                     {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
//                     <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
//                   </button>

//                   {/* Language */}
//                   <button className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
//                     <Globe className="w-4 h-4" />
//                     <span>Language</span>
//                   </button>

//                   {/* Logout */}
//                   <button onClick={LogOutUser} className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-100 dark:hover:bg-red-700 text-sm text-red-600 dark:text-red-400">
//                     <LogOut className="w-4 h-4" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               )}

//               {/* User Name & Email */}
//               <div>
//                 <p className={`font-medium ${colors.text.primary}`}>{user.name}</p>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
//               </div>
//             </div>

//             {/* Mobile Menu Btn */}
//             <button
//               onClick={() => setSidebarOpen(!sidebarOpen)}
//               className={`lg:hidden p-2 rounded-lg ${colors.mobile.bg} ${colors.mobile.hover}`}
//             >
//               {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="pt-20 mt-4 px-4 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDashBoard;















import { useContext, useEffect, useState, useRef } from "react";
import { LogOut, Moon, Sun, Globe } from "lucide-react";
import {
  Calendar,
  CreditCard,
  User,
  Star,
  AlertTriangle,
  MessageCircle,
  Menu,
  X,
  Home,
} from "lucide-react";
import UserForm from "./UserForm";
import DashboardContent from "./DashboardContent";
import colors from "../src/utilities/theme";
import UserBookings from "./UserBookings";
import { AppContext } from "../src/context/AppContext";
import { useLocation } from "react-router-dom";
import UserDisputes from "./UserDisputes";

const UserDashBoard = () => {
  const { userData, getUserProfileData, isDark, toggleTheme, setIsDark } =
    useContext(AppContext);

  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const desktopDropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);
  const sidebarRef = useRef(null);
  const location = useLocation();

  const user = userData || false;
  const [activeTab, setActiveTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "profile", label: "Profile", icon: User },
    { id: "reviews", label: "Technicians", icon: Star },
    { id: "disputes", label: "Dispute", icon: AlertTriangle },
    { id: "chat", label: "Chat", icon: MessageCircle },
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab) setActiveTab(tab);
  }, [location.search]);

  const LogOutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target) &&
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    getUserProfileData();
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardContent />;
      case "bookings":
        return <UserBookings />;
      case "payments":
        return (
          <div className="space-y-6">
            <h1 className={`text-2xl lg:text-3xl font-bold ${colors.text.primary}`}>
              Payment History
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm lg:text-base">
              View your payment history and manage payment methods.
            </p>
          </div>
        );
      case "profile":
        return <UserForm />;
      case "disputes": 
       return <UserDisputes/> 
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
      {/* Logo */}
      <div className="p-7 space-x-2">
        <a href="/">
          <h2 className={`text-2xl font-bold ${colors.logoText}`}>Beauty Galaxies</h2>
        </a>
      </div>

      {/* Navbar */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700 w-[90%] lg:w-auto">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14">
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full transition ${
                    isActive
                      ? "bg-black dark:bg-pink-600 text-white shadow-md"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Btn */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`lg:hidden p-2 rounded-lg ${colors.mobile.bg} ${colors.mobile.hover}`}
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {sidebarOpen && (
          <div
            ref={sidebarRef}
            className="lg:hidden bg-white dark:bg-gray-800 shadow-lg border-t border-gray-200 dark:border-gray-700 rounded-b-2xl"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="fixed top-4 right-2 z-50 w-auto rounded-4xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-14 relative">
          <div className="flex items-center space-x-4">
            {/* Desktop Dropdown */}
            <div
              className="hidden lg:flex items-center space-x-3 relative"
              ref={desktopDropdownRef}
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((prev) => !prev);
                }}
                className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt="User avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-pink-400 flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>

              {open && (
                <div className="absolute right-0 top-12 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-[9999]">
                  <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    Settings
                  </p>
                  <button
                    onClick={toggleTheme}
                    className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                    <Globe className="w-4 h-4" />
                    <span>Language</span>
                  </button>
                  <button
                    onClick={LogOutUser}
                    className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-100 dark:hover:bg-red-700 text-sm text-red-600 dark:text-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}

              <div>
                <p className={`font-medium ${colors.text.primary}`}>{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
              </div>
            </div>

            {/* Mobile Dropdown */}
            <div
              className="lg:hidden flex items-center space-x-3 relative"
              ref={mobileDropdownRef}
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((prev) => !prev);
                }}
                className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border-2 border-gray-200 dark:border-gray-600"
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt="User avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-pink-400 flex items-center justify-center text-white font-bold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>

              {open && (
                <div className="absolute right-0 top-12 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 py-3 z-[9999]">
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                    <p className={`font-medium ${colors.text.primary}`}>{user.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {user.email}
                    </p>
                  </div>
                  <p className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Settings
                  </p>
                  <button
                    onClick={toggleTheme}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                    <Globe className="w-4 h-4" />
                    <span>Language</span>
                  </button>
                  <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                  <button
                    onClick={LogOutUser}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm text-red-600 dark:text-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="pt-20 lg:pt-20 mt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </div>
    </div>
  );
};

export default UserDashBoard;


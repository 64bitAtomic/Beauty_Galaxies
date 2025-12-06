// import React, { useEffect, useState, useRef } from "react";
// import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
// import { HiHome, HiUserGroup, HiUsers, HiCalendar } from "react-icons/hi";

// export default function AdminLayout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const admin = JSON.parse(localStorage.getItem("admin") || "null");
//   const [openDropdown, setOpenDropdown] = useState(false);
//   const dropdownRef = useRef(null);

//   // Redirect /admin → /admin/dashboard
//   useEffect(() => {
//     if (window.location.pathname === "/admin") {
//       navigate("/admin/dashboard");
//     }
//   }, [navigate]);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpenDropdown(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("admin");
//     navigate("/");
//   };

//   // Mobile navigation buttons
//   const mobileLinks = [
//     { name: "Dashboard", icon: <HiHome />, path: "/admin/dashboard" },
//     { name: "ServiceProviders", icon: <HiUserGroup />, path: "/admin/ServiceProviders" },
//     { name: "Users", icon: <HiUsers />, path: "/admin/clients" },
//     { name: "Bookings", icon: <HiCalendar />, path: "/admin/bookings" },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 pb-20"> {/* pb-20 for mobile nav */}
//       {/* Top Navigation */}
//       <nav className="bg-white/80 backdrop-blur p-4 shadow sticky top-0 z-30">
//         <div className="max-w-7xl mx-auto flex items-center justify-between">
//           <div className="text-lg font-semibold text-pink-600">Admin Panel</div>

//           {/* Desktop Links */}
//           <div className="hidden md:flex gap-4">
//             <Link to="/admin/dashboard" className="px-4 py-2 rounded-lg bg-pink-600 text-white hover:bg-pink-700 transition">
//               Dashboard
//             </Link>
//             <Link to="/admin/ServiceProviders" className="px-4 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition">
//               ServiceProviders
//             </Link>
//             <Link to="/admin/clients" className="px-4 py-2 rounded-lg bg-pink-400 text-white hover:bg-pink-500 transition">
//               Users
//             </Link>
//             <Link to="/admin/bookings" className="px-4 py-2 rounded-lg bg-pink-300 text-white hover:bg-pink-400 transition">
//               Bookings
//             </Link>
//           </div>

//           {/* User Icon / Dropdown */}
//           <div className="relative" ref={dropdownRef}>
//             <button
//               onClick={() => setOpenDropdown(!openDropdown)}
//               className="flex items-center gap-2 bg-pink-600 text-white px-3 py-2 rounded-full hover:bg-pink-700 transition"
//             >
//               {/* User Icon */}
//               <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-pink-600 font-bold">
//                 {admin?.fullname ? admin.fullname.charAt(0) : "A"}
//               </div>
//               {/* Name or Role */}
//               <span className="hidden md:block">{admin?.role || "Admin"}</span>
//             </button>

//             {/* Dropdown Content */}
//             {openDropdown && (
//               <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
//                 <div className="px-4 py-2 text-sm text-gray-600 border-b border-gray-100">
//                   {admin?.fullname || "Admin"} <br />
//                   <span className="text-xs text-pink-600">{admin?.role || "Super Admin"}</span>
//                 </div>
//                 <button
//                   onClick={logout}
//                   className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
//                 >
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* Content Outlet */}
//       <div className="max-w-auto mx-auto p-6">
//         <Outlet />
//       </div>

//       {/* Mobile Bottom Navigation */}
//       <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow md:hidden flex justify-around items-center py-2 z-40">
//         {mobileLinks.map((link) => {
//           const isActive = location.pathname === link.path;
//           return (
//             <Link
//               key={link.name}
//               to={link.path}
//               className={`flex flex-col items-center justify-center text-sm ${
//                 isActive ? "text-pink-600" : "text-gray-500"
//               }`}
//             >
//               <div className={`text-2xl mb-1 ${isActive ? "text-pink-600" : "text-gray-500"}`}>
//                 {link.icon}
//               </div>
//               <span>{link.name}</span>
//             </Link>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  HiHome,
  HiUserGroup,
  HiUsers,
  HiCalendar,
  HiOutlineLogout,
  HiOutlineChevronDown,
  HiOutlineCog,
} from "react-icons/hi";

// A modern icon for the admin panel brand
const BrandIcon = () => (
  <div className="bg-pink-600 p-2 rounded-lg">
    <HiOutlineCog className="w-5 h-5 text-white" />
  </div>
);

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = JSON.parse(localStorage.getItem("admin") || "null");
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Centralized navigation links for DRY principle
  const navLinks = [
    { name: "Dashboard", icon: <HiHome />, path: "/admin/dashboard" },
    { name: "Providers", icon: <HiUserGroup />, path: "/admin/ServiceProviders" },
    { name: "Users", icon: <HiUsers />, path: "/admin/clients" },
    { name: "Bookings", icon: <HiCalendar />, path: "/admin/bookings" },
  ];

  // Redirect /admin to /admin/dashboard on initial load
  useEffect(() => {
    if (location.pathname === "/admin") {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [location.pathname, navigate]);

  // Handle clicking outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");
    navigate("/");
  };

  return (
    // Enhanced background color for a cleaner look
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-16 md:pb-0">
      {/* Top Navigation: Enhanced with better blur, shadow, and border */}
      <nav className="bg-white/90 backdrop-blur-lg shadow-sm sticky top-0 z-30 border-b border-slate-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          {/* Brand/Logo Section */}
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <BrandIcon />
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              Admin Panel
            </span>
          </Link>

          {/* Desktop Links: Improved active and hover states */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname.startsWith(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-pink-100 text-pink-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* User Profile & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className="flex items-center gap-2 text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors duration-200"
            >
              <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center text-white font-bold text-sm">
                {admin?.fullname ? admin.fullname.charAt(0).toUpperCase() : "A"}
              </div>
              <span className="hidden md:block font-medium">{admin?.fullname || "Admin"}</span>
              <HiOutlineChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${
                  openDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu: Added smooth transition for open/close */}
            <div
              className={`absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 origin-top-right
                          transition-all duration-200 ease-out
                          ${
                            openDropdown
                              ? "transform opacity-100 scale-100"
                              : "transform opacity-0 scale-95 pointer-events-none"
                          }`}
            >
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800 truncate">
                  {admin?.fullname || "Admin User"}
                </p>
                <p className="text-xs text-slate-500">{admin?.role || "Super Admin"}</p>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
              >
                <HiOutlineLogout className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-auto mx-auto p-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation: Improved active state and cleaner look */}
      <div className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t border-slate-200 md:hidden flex justify-around items-center h-16 z-40">
        {navLinks.map((link) => {
          const isActive = location.pathname.startsWith(link.path);
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex flex-col items-center justify-center text-xs font-medium w-full h-full transition-colors duration-200 ${
                isActive ? "text-pink-600 bg-pink-50" : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <div className="text-2xl">{link.icon}</div>
              <span>{link.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}



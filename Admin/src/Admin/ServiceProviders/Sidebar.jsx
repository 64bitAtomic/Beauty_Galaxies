// // src/pages/ServiceProviders/components/Sidebar.jsx
// import React from "react";
// import { FaTimes } from "react-icons/fa";
// import { motion, AnimatePresence } from "framer-motion";

// /**
//  * Sidebar.jsx
//  * - Displays all navigation items for the admin panel
//  * - Expands on hover (desktop)
//  * - Slides in/out on mobile
//  * - Handles collapse/expand smoothly
//  */

// export default function Sidebar({
//   sidebarExpanded,
//   setSidebarExpanded,
//   mobileSidebarOpen,
//   setMobileSidebarOpen,
//   sidebarItems,
//   currentSection,
//   setCurrentSection,
//   counts,
// }) {
//   return (
//     <>
//       {/* ===== Desktop Sidebar ===== */}
//       <aside
//         onMouseEnter={() => setSidebarExpanded(true)}
//         onMouseLeave={() => setSidebarExpanded(false)}
//         className={`hidden md:flex flex-col bg-pink-600 text-white min-h-screen transition-all duration-300 ease-in-out ${
//           sidebarExpanded ? "w-64" : "w-16"
//         }`}
//       >
//         {/* Logo / Header */}
//         <div className="flex items-center justify-center p-4 border-b border-pink-500">
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 rounded-lg bg-white text-pink-600 flex items-center justify-center font-semibold text-sm">
//               AG
//             </div>
//             {sidebarExpanded && (
//               <span className="text-lg font-semibold whitespace-nowrap">
//                 Admin Panel
//               </span>
//             )}
//           </div>
//         </div>

//         {/* Navigation Items */}
//         <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
//           {sidebarItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => setCurrentSection(item.id)}
//               className={`w-full flex items-center gap-3 px-4 py-2 text-sm rounded-md transition-all ${
//                 currentSection === item.id
//                   ? "bg-white text-pink-600 font-semibold"
//                   : "hover:bg-pink-500"
//               }`}
//             >
//               {/* Icon-like first letter */}
//               <div className="w-6 h-6 flex items-center justify-center bg-pink-500 rounded-md text-white font-bold">
//                 {item.label.charAt(0)}
//               </div>

//               {/* Label (visible when expanded) */}
//               {sidebarExpanded && (
//                 <span className="flex items-center justify-between w-full">
//                   {item.label}
//                   {/* Count bubble only for service providers */}
//                   {item.id === "serviceProviders" && (
//                     <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded-full">
//                       {counts.total}
//                     </span>
//                   )}
//                 </span>
//               )}
//             </button>
//           ))}
//         </nav>

//         {/* Stats footer (only when expanded) */}
//         {sidebarExpanded && (
//           <div className="p-4 text-xs text-pink-100 border-t border-pink-500 space-y-1">
//             <p>Total: {counts.total}</p>
//             <p>Active: {counts.active}</p>
//             <p>Requested: {counts.requested}</p>
//           </div>
//         )}
//       </aside>

//       {/* ===== Mobile Sidebar ===== */}
//       <AnimatePresence>
//         {mobileSidebarOpen && (
//           <motion.aside
//             initial={{ x: "-100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "-100%" }}
//             transition={{ duration: 0.3 }}
//             className="fixed inset-0 bg-black/50 z-50 flex"
//           >
//             {/* Drawer content */}
//             <div className="bg-pink-600 w-64 p-4 flex flex-col text-white">
//               {/* Header */}
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-lg font-semibold">Admin Panel</h2>
//                 <button
//                   className="text-white"
//                   onClick={() => setMobileSidebarOpen(false)}
//                 >
//                   <FaTimes />
//                 </button>
//               </div>

//               {/* Navigation */}
//               <nav className="flex-1 space-y-2">
//                 {sidebarItems.map((item) => (
//                   <button
//                     key={item.id}
//                     onClick={() => {
//                       setCurrentSection(item.id);
//                       setMobileSidebarOpen(false);
//                     }}
//                     className={`block w-full text-left px-3 py-2 rounded-md ${
//                       currentSection === item.id
//                         ? "bg-white text-pink-600 font-semibold"
//                         : "hover:bg-pink-500"
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 ))}
//               </nav>
//             </div>

//             {/* Click outside to close */}
//             <div
//               className="flex-1"
//               onClick={() => setMobileSidebarOpen(false)}
//             ></div>
//           </motion.aside>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// src/pages/ServiceProviders/components/Sidebar.jsx
import React from "react";
import { FaTimes, FaChevronRight, FaCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Enhanced Sidebar.jsx
 * - Smooth animations and transitions
 * - Better visual hierarchy and feedback
 * - Improved accessibility
 * - Enhanced mobile experience
 * - Richer visual states
 */

export default function Sidebar({
  sidebarExpanded,
  setSidebarExpanded,
  mobileSidebarOpen,
  setMobileSidebarOpen,
  sidebarItems,
  currentSection,
  setCurrentSection,
  counts,
}) {
  // Animation variants for better performance
  const sidebarVariants = {
    collapsed: { width: 64 },
    expanded: { width: 256 }
  };

  const itemVariants = {
    collapsed: { opacity: 0, scale: 0.8 },
    expanded: { opacity: 1, scale: 1 }
  };

  const mobileOverlayVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 }
  };

  const mobileSidebarVariants = {
    closed: { x: "-100%" },
    open: { x: 0 }
  };

  return (
    <>
      {/* ===== Enhanced Desktop Sidebar ===== */}
      <motion.aside
        initial="collapsed"
        animate={sidebarExpanded ? "expanded" : "collapsed"}
        variants={sidebarVariants}
        onMouseEnter={() => setSidebarExpanded(true)}
        onMouseLeave={() => setSidebarExpanded(false)}
        className="hidden md:flex flex-col bg-gradient-to-b from-pink-600 to-pink-700 text-white min-h-screen shadow-xl relative overflow-hidden"
      >
        {/* Background pattern for visual interest */}
        <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white via-transparent to-transparent pointer-events-none" />
        
        {/* Logo / Header with enhanced design */}
        <div className="relative z-10 flex items-center p-4 border-b border-pink-500/50 bg-pink-700/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-white to-pink-100 text-pink-600 flex items-center justify-center font-bold text-lg shadow-lg"
            >
              AG
            </motion.div>
            <AnimatePresence>
              {sidebarExpanded && (
                <motion.span
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  variants={itemVariants}
                  className="text-xl font-bold whitespace-nowrap bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent"
                >
                  Admin Panel
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Enhanced Navigation Items */}
        <nav className="relative z-10 flex-1 py-6 space-y-2 px-3 overflow-y-auto">
          {sidebarItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                whileHover={{ 
                  scale: 1.02,
                  x: sidebarExpanded ? 0 : 4
                }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 relative overflow-hidden group ${
                  isActive
                    ? "bg-white shadow-lg text-pink-600 font-semibold"
                    : "hover:bg-pink-500/50 hover:shadow-md"
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"
                  />
                )}

                {/* Enhanced icon with better styling */}
                <div className={`relative flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm transition-all ${
                  isActive 
                    ? "bg-pink-600 text-white" 
                    : "bg-pink-500/30 text-white group-hover:bg-pink-400/50"
                }`}>
                  {item.label.charAt(0)}
                  {/* Online indicator for specific items */}
                  {item.id === "serviceProviders" && counts.active > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-pink-600"
                    />
                  )}
                </div>

                {/* Label with smooth appearance */}
                <AnimatePresence>
                  {sidebarExpanded && (
                    <motion.span
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={itemVariants}
                      className="flex items-center justify-between flex-1 min-w-0"
                    >
                      <span className="truncate">{item.label}</span>
                      
                      {/* Enhanced count bubble */}
                      {item.id === "serviceProviders" && counts.total > 0 && (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className={`ml-2 text-xs px-2 py-1 rounded-full font-medium ${
                            isActive 
                              ? "bg-pink-100 text-pink-600" 
                              : "bg-white/20 text-white"
                          }`}
                        >
                          {counts.total}
                        </motion.span>
                      )}
                      
                      {/* Chevron for active item */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-pink-400"
                        >
                          <FaChevronRight size={12} />
                        </motion.div>
                      )}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors rounded-xl" />
              </motion.button>
            );
          })}
        </nav>

        {/* Enhanced Stats Footer */}
        <AnimatePresence>
          {sidebarExpanded && (
            <motion.div
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              variants={itemVariants}
              className="relative z-10 p-4 text-sm bg-pink-700/50 backdrop-blur-sm border-t border-pink-500/50 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-pink-200 font-medium">Statistics</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              </div>
              
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-pink-300">Total</span>
                  <span className="font-semibold text-white">{counts.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-pink-300">Active</span>
                  <span className="font-semibold text-green-300">{counts.active}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-pink-300">Requested</span>
                  <span className="font-semibold text-yellow-300">{counts.requested}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>

      {/* ===== Enhanced Mobile Sidebar ===== */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            {/* Enhanced Overlay */}
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileOverlayVariants}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              onClick={() => setMobileSidebarOpen(false)}
            />
            
            {/* Enhanced Drawer */}
            <motion.aside
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileSidebarVariants}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 max-w-[85vw] z-50 flex"
            >
              <div className="bg-gradient-to-b from-pink-600 to-pink-700 w-full p-6 flex flex-col text-white shadow-2xl relative overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white via-transparent to-transparent pointer-events-none" />
                
                {/* Enhanced Header */}
                <div className="relative z-10 flex justify-between items-center mb-8 pb-4 border-b border-pink-500/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white to-pink-100 text-pink-600 flex items-center justify-center font-bold text-lg">
                      AG
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">
                      Admin Panel
                    </h2>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500/50 hover:bg-pink-500 transition-colors"
                    onClick={() => setMobileSidebarOpen(false)}
                  >
                    <FaTimes className="text-white" />
                  </motion.button>
                </div>

                {/* Enhanced Mobile Navigation */}
                <nav className="relative z-10 flex-1 space-y-3">
                  {sidebarItems.map((item) => {
                    const isActive = currentSection === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => {
                          setCurrentSection(item.id);
                          setMobileSidebarOpen(false);
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-left transition-all ${
                          isActive
                            ? "bg-white shadow-lg text-pink-600 font-semibold"
                            : "hover:bg-pink-500/50 hover:shadow-md"
                        }`}
                      >
                        {/* Icon */}
                        <div className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold text-base ${
                          isActive ? "bg-pink-600 text-white" : "bg-pink-500/30 text-white"
                        }`}>
                          {item.label.charAt(0)}
                        </div>

                        {/* Content */}
                        <div className="flex items-center justify-between flex-1 min-w-0">
                          <span className="text-base">{item.label}</span>
                          
                          {/* Count and active indicator */}
                          <div className="flex items-center gap-2">
                            {item.id === "serviceProviders" && counts.total > 0 && (
                              <span className={`text-sm px-2 py-1 rounded-full ${
                                isActive ? "bg-pink-100 text-pink-600" : "bg-white/20 text-white"
                              }`}>
                                {counts.total}
                              </span>
                            )}
                            {isActive && (
                              <FaCircle className="text-pink-400" size={8} />
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Mobile Stats */}
                <div className="relative z-10 mt-6 pt-6 border-t border-pink-500/50">
                  <h3 className="text-pink-200 font-semibold mb-3">Quick Stats</h3>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-pink-500/30 rounded-lg p-3">
                      <div className="text-white font-bold text-lg">{counts.total}</div>
                      <div className="text-pink-200 text-xs">Total</div>
                    </div>
                    <div className="bg-green-500/30 rounded-lg p-3">
                      <div className="text-green-300 font-bold text-lg">{counts.active}</div>
                      <div className="text-green-200 text-xs">Active</div>
                    </div>
                    <div className="bg-yellow-500/30 rounded-lg p-3">
                      <div className="text-yellow-300 font-bold text-lg">{counts.requested}</div>
                      <div className="text-yellow-200 text-xs">Requested</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// // src/pages/Admin/ServiceProviders/Sections/ServiceProviderCards.jsx
// import React, { useEffect, useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { MdVerified } from "react-icons/md";
// import { FiMapPin, FiClock, FiArrowRight } from "react-icons/fi";
// import { FaStar } from "react-icons/fa";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// // Reusable theme
// const colors = {
//   text: {
//     primary: "text-purple-800 dark:text-pink-200",
//     secondary: "text-gray-600 dark:text-gray-400",
//   },
//   badge: {
//     bg: "bg-purple-100 dark:bg-gray-700",
//     text: "text-purple-800 dark:text-pink-300",
//   },
//   verified: "text-blue-500",
//   icon: "text-purple-600 dark:text-pink-400",
//   gradient: {
//     light: "from-pink-100 via-pink-50 to-purple-100",
//     dark: "dark:from-gray-900 dark:via-gray-800 dark:to-slate-900",
//   },
// };

// export default function ServiceProviderCards({
//   filter,
//   setFilter,
//   activeView,
//   unsubscribedView,
//   openModal,
// }) {
//   const navigate = useNavigate();
//   const [providers, setProviders] = useState([]);

//   // Fetch data from backend
//   const getServiceProviders = async () => {
//     try {
//       const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/service-provider/all`);
//       setProviders(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to fetch service providers.");
//     }
//   };



//   // Filter logic
//   const filteredProviders = useMemo(() => {
//     if (filter === "All") return providers;
//     return providers.filter((sp) => sp.status === filter);
//   }, [filter, providers]);

//   const handleCardClick = (business_name) => {
//     navigate(`/admin/serviceprovider/${business_name}`);
//   };

//   // Admin actions
//   const approveServiceProvider = async (id) => {
//     try {
      
//       await axios.put(`http://localhost:5000/api/service-provider/approve/${id}`);
//       toast.success("Service Provider Approved!");
//       getServiceProviders();
//     } catch (err) {
//       toast.error("Error approving provider.");
//     }
//   };

//   const blockServiceProvider = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/service-provider/block/${id}`);
//       toast.success("Service Provider Blocked!");
//       getServiceProviders();
//     } catch (err) {
//       toast.error("Error blocking provider.");
//     }
//   };

//   const reApproveServiceProvider = async (id) => {
//     try {
//       await axios.put(`http://localhost:5000/api/service-provider/reapprove/${id}`);
//       toast.success("Service Provider Re-approved!");
//       getServiceProviders();
//     } catch (err) {
//       toast.error("Error re-approving provider.");
//     }
//   };

//     useEffect(() => {
//     getServiceProviders();
//   }, []);
//   return (
//     <div
//       className={`min-h-screen bg-gradient-to-tr ${colors.gradient.light} ${colors.gradient.dark} p-4 sm:p-6 lg:p-8`}
//     >
//       <div className="max-w-7xl mx-auto">
//         {/* Filter Buttons */}
//         {!activeView && !unsubscribedView && (
//           <div className="flex flex-wrap gap-3 mb-6 mt-24">
//             {["All", "Requested", "Approved", "Blocked"].map((f) => (
//               <button
//                 key={f}
//                 onClick={() => setFilter(f)}
//                 className={`px-4 py-2 rounded-md text-sm font-medium transition ${
//                   filter === f
//                     ? "bg-pink-600 text-white"
//                     : "bg-pink-50 text-pink-700 hover:bg-pink-100"
//                 }`}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Cards Grid */}
//         <motion.div
//           layout
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: {},
//             visible: {
//               transition: { staggerChildren: 0.1 },
//             },
//           }}
//         >
//           <AnimatePresence>
//             {filteredProviders.length === 0 ? (
//               <div className="col-span-full text-center text-gray-500 text-sm">
//                 No service providers found.
//               </div>
//             ) : (
//               filteredProviders.map((sp, i) => (
//                 <motion.div
//                   key={sp.id || sp._id}
//                   layout
//                   initial={{ y: 50, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   exit={{ y: 50, opacity: 0 }}
//                   transition={{ type: "spring", stiffness: 350, damping: 25 }}
//                 >
//                   <ServiceProviderCard
//                     provider={sp}
//                     onView={() => handleCardClick(sp.business_name)}
//                     approve={() => approveServiceProvider(sp._id)}
//                     block={() => blockServiceProvider(sp._id)}
//                     reapprove={() => reApproveServiceProvider(sp._id)}
//                     activeView={activeView}
//                     unsubscribedView={unsubscribedView}
//                   />
//                 </motion.div>
//               ))
//             )}
//           </AnimatePresence>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



// // --- Card Component ---
// const ServiceProviderCard = ({
//   provider,
//   onView,
//   approve,
//   block,
//   reapprove,
//   activeView,
//   unsubscribedView, 
// }) => {
//   const {
//     business_name,
//     tagline,
//     profile_picture,
//     city,
//     area,
//     is_verified,
//     availability = [],
//     status,
//   } = provider;
//   console.log("Service Provider Card: ",provider);

//   const imageUrl = profile_picture
//     ? `http://localhost:5000/uploads/${profile_picture}`
//     : "/default-avatar.jpg";

//   return (
//     <motion.div
//       className="flex flex-col h-full rounded-2xl shadow-lg bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 overflow-hidden"
//       whileHover={{ scale: 1.02, boxShadow: "0px 15px 30px rgba(0,0,0,0.1)" }}
//       transition={{ type: "spring", stiffness: 300, damping: 20 }}
//     >
//       {/* Header */}
//       <div className="p-5 flex items-start space-x-4">
//         <img
//           src={imageUrl}
//           alt={business_name}
//           className="w-20 h-20 rounded-full object-cover border-4 border-white/50 shadow-md flex-shrink-0"
//         />
//         <div className="flex-1">
//           <div className="flex items-center gap-2">
//             <h2 className={`text-xl font-bold ${colors.text.primary}`}>
//               {business_name || "Unnamed Provider"}
//             </h2>
//             {is_verified && (
//               <MdVerified className={colors.verified} title="Verified Provider" size={20} />
//             )}
//           </div>
//           <p className={`italic ${colors.text.secondary}`}>
//             "{tagline || "No tagline"}"
//           </p>
//         </div>
//       </div>

//       {/* Body */}
//       <div className="px-5 pb-4">
//         <div className={`flex items-center space-x-2 mb-2 ${colors.text.secondary}`}>
//           <FiMapPin className={colors.icon} />
//           <span>{city ? `${city}, ${area}` : "Unknown location"}</span>
//         </div>

//         <div className={`flex items-center space-x-2 mb-4 ${colors.text.secondary}`}>
//           <FiClock className={colors.icon} />
//           <span>
//             {availability.length > 0
//               ? `Available: ${availability
//                   .map((a) => a.day_of_week?.slice(0, 3) || a.day?.slice(0, 3))
//                   .join(", ")}`
//               : "Availability not set"}
//           </span>
//         </div>

//         {/* Status Badge */}
//         <span
//           className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
//             status === "Approved"
//               ? "bg-green-100 text-green-700"
//               : status === "Requested"
//               ? "bg-yellow-100 text-yellow-700"
//               : status === "Blocked"
//               ? "bg-red-100 text-red-700"
//               : "bg-gray-100 text-gray-600"
//           }`}
//         >
//           {status || "Unknown"}
//         </span>
//       </div>

//       {/* Footer */}
//       <div className="mt-auto p-4 border-t border-purple-200/50 bg-white/20 dark:bg-gray-900/20">
//         <div className="flex items-center justify-between">
//           <motion.button
//             onClick={onView}
//             className={`flex items-center space-x-2 font-semibold p-2 rounded-lg ${colors.text.primary}`}
//             whileHover={{ x: 3 }}
//           >
//             <span>View</span>
//             <FiArrowRight size={20} />
//           </motion.button>

//           {/* Admin Actions */}
//           <div className="flex gap-2">
//             {!activeView && !unsubscribedView && status === "Requested" && (
//               <button
//                 onClick={approve}
//                 className="px-3 py-1.5 text-xs rounded-md bg-green-100 text-green-700 hover:bg-green-200"
//               >
//                 Approve
//               </button>
//             )}
//             {activeView && (
//               <button
//                 onClick={block}
//                 className="px-3 py-1.5 text-xs rounded-md bg-red-100 text-red-700 hover:bg-red-200"
//               >
//                 Block
//               </button>
//             )}
//             {unsubscribedView && (
//               <button
//                 onClick={reapprove}
//                 className="px-3 py-1.5 text-xs rounded-md bg-green-100 text-green-700 hover:bg-green-200"
//               >
//                 Re-approve
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </motion.div> 
//   );
// };


// src/pages/Admin/ServiceProviders/Sections/ServiceProviderCards.jsx
import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdVerified, MdBlock, MdCheckCircle, MdRefresh } from "react-icons/md";
import { FiMapPin, FiClock, FiArrowRight, FiSearch, FiFilter } from "react-icons/fi";
import { FaStar, FaRegStar } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// Enhanced theme with more colors
const colors = {
  text: {
    primary: "text-purple-800 dark:text-pink-200",
    secondary: "text-gray-600 dark:text-gray-400",
    tertiary: "text-gray-500 dark:text-gray-500",
  },
  badge: {
    bg: "bg-purple-100 dark:bg-gray-700",
    text: "text-purple-800 dark:text-pink-300",
  },
  verified: "text-blue-500",
  icon: "text-purple-600 dark:text-pink-400",
  gradient: {
    light: "from-pink-50 via-purple-50 to-indigo-50",
    dark: "dark:from-gray-900 dark:via-gray-800 dark:to-slate-900",
  },
  status: {
    requested: "bg-yellow-100 text-yellow-800 border-yellow-200",
    approved: "bg-green-100 text-green-800 border-green-200",
    blocked: "bg-red-100 text-red-800 border-red-200",
    default: "bg-gray-100 text-gray-800 border-gray-200",
  },
};

export default function ServiceProviderCards({
  filter,
  setFilter,
  activeView,
  unsubscribedView,
  openModal,
}) {
  const navigate = useNavigate();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch data from backend
  const getServiceProviders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/service-provider/all`);
      setProviders(res.data.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch service providers.");
    } finally {
      setLoading(false);
    }
  };

  // Enhanced filter and search logic
  const filteredProviders = useMemo(() => {
    let filtered = providers;
    
    // Apply status filter
    if (filter !== "All") {
      filtered = filtered.filter((sp) => sp.status === filter);
    }
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((sp) => 
        sp.business_name?.toLowerCase().includes(term) ||
        sp.city?.toLowerCase().includes(term) ||
        sp.area?.toLowerCase().includes(term) ||
        sp.tagline?.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  }, [filter, providers, searchTerm]);

  const handleCardClick = (business_name) => {
    navigate(`/admin/serviceprovider/${business_name}`);
  };

  // Enhanced admin actions with loading states
  const approveServiceProvider = async (id, businessName) => {
    try {
      await axios.put(`http://localhost:5000/api/service-provider/approve/${id}`);
      toast.success(`✅ ${businessName} approved successfully!`);
      getServiceProviders();
    } catch (err) {
      toast.error("Error approving provider.");
    }
  };

  const blockServiceProvider = async (id, businessName) => {
    try {
      await axios.put(`http://localhost:5000/api/service-provider/block/${id}`);
      toast.success(`🚫 ${businessName} blocked successfully!`);
      getServiceProviders();
    } catch (err) {
      toast.error("Error blocking provider.");
    }
  };

  const reApproveServiceProvider = async (id, businessName) => {
    try {
      await axios.put(`http://localhost:5000/api/service-provider/reapprove/${id}`);
      toast.success(`🔄 ${businessName} re-approved successfully!`);
      getServiceProviders();
    } catch (err) {
      toast.error("Error re-approving provider.");
    }
  };

  useEffect(() => {
    getServiceProviders();
  }, []);

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className="flex flex-col h-full rounded-2xl shadow-lg bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 overflow-hidden"
        >
          <div className="p-5 flex items-start space-x-4">
            <div className="w-20 h-20 rounded-full bg-gray-300 dark:bg-gray-600 animate-pulse flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse w-3/4" />
            </div>
          </div>
          <div className="px-5 pb-4 space-y-2">
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse w-2/3" />
          </div>
          <div className="mt-auto p-4 border-t border-purple-200/50 bg-white/20 dark:bg-gray-900/20">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div
      className={`min-h-screen bg-gradient-to-tr ${colors.gradient.light} ${colors.gradient.dark} p-4 sm:p-6 lg:p-8`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 mt-24">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Service Providers
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and monitor all service providers in your platform
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search Input */}
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search providers by name, location, or tagline..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Filter Buttons */}
          {!activeView && !unsubscribedView && (
            <div className="flex flex-wrap gap-2">
              {["All", "REQUESTED", "ACCEPTED", "BLOCED"].map((f) => (
                <motion.button
                  key={f}
                  onClick={() => setFilter(f)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    filter === f
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700"
                  }`}
                >
                  <FiFilter size={14} />
                  {f.charAt(0).toUpperCase() + f.slice(1).toLowerCase()}
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total", value: providers.length, color: "bg-blue-500" },
            { label: "Requested", value: providers.filter(p => p.status === "REQUESTED").length, color: "bg-yellow-500" },
            { label: "Approved", value: providers.filter(p => p.status === "ACCEPTED").length, color: "bg-green-500" },
            { label: "Blocked", value: providers.filter(p => p.status === "BLOCKED").length, color: "bg-red-500" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-full ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                  <div className={`w-8 h-8 rounded-full ${stat.color} bg-opacity-20 flex items-center justify-center`}>
                    <div className={`w-4 h-4 rounded-full ${stat.color}`} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cards Grid */}
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            <AnimatePresence mode="wait">
              {filteredProviders.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="col-span-full text-center py-16"
                >
                  <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <FiSearch size={32} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No service providers found
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500">
                    {searchTerm ? "Try adjusting your search terms" : "No providers match the current filters"}
                  </p>
                </motion.div>
              ) : (
                filteredProviders.map((sp, i) => (
                  <motion.div
                    key={sp.id || sp._id}
                    layout
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  >
                    <ServiceProviderCard
                      provider={sp}
                      onView={() => handleCardClick(sp.business_name)}
                      approve={() => approveServiceProvider(sp._id, sp.business_name)}
                      block={() => blockServiceProvider(sp._id, sp.business_name)}
                      reapprove={() => reApproveServiceProvider(sp._id, sp.business_name)}
                      activeView={activeView}
                      unsubscribedView={unsubscribedView}
                    />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Enhanced Card Component
const ServiceProviderCard = ({
  provider,
  onView,
  approve,
  block,
  reapprove,
  activeView,
  unsubscribedView,
}) => {
  const {
    business_name,
    tagline,
    profile_picture,
    city,
    country,
    is_verified,
    status,
    rating = 0,
    review_count = 0,
  } = provider;
  console.log(provider)
  const imageUrl = profile_picture
    ? `http://localhost:5000/uploads/${profile_picture}`
    : "/default-avatar.jpg";

  // Rating stars
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      i < Math.floor(rating) ? 
        <FaStar key={i} className="text-yellow-400" /> : 
        <FaRegStar key={i} className="text-gray-300" />
    ));
  };

  return (
    <motion.div
      className="flex flex-col h-full rounded-2xl shadow-lg bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg border border-white/30 dark:border-gray-700/50 overflow-hidden group hover:shadow-xl transition-all duration-300"
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)" 
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 p-5">
        <div className="flex items-start space-x-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="relative"
          >
            <img
              src={imageUrl}
              alt={business_name}
              className="w-20 h-20 rounded-full object-cover border-4 border-white/70 shadow-lg flex-shrink-0"
            />
            {is_verified && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-md"
              >
                <MdVerified className={colors.verified} size={16} />
              </motion.div>
            )}
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h2 className={`text-xl font-bold truncate ${colors.text.primary}`}>
                {business_name || "Unnamed Provider"}
              </h2>
            </div>
            <p className={`italic text-sm truncate ${colors.text.secondary} mb-2`}>
              "{tagline || "No tagline provided"}"
            </p>
            
            {/* Rating */}
            {(rating > 0 || review_count > 0) && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {renderStars(rating)}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({review_count} reviews)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1">
        <div className="space-y-3">
          <div className={`flex items-center space-x-3 ${colors.text.secondary}`}>
            <div className="p-2 bg-purple-100 dark:bg-gray-700 rounded-lg">
              <FiMapPin className={colors.icon} size={16} />
            </div>
            <div>
              <span className="text-sm font-medium">{city ? `${city}, ${country}` : "Location not set"}</span>
            </div>
          </div>

          <div className={`flex items-start space-x-3 ${colors.text.secondary}`}>
            <div className="p-2 bg-purple-100 dark:bg-gray-700 rounded-lg mt-1">
              <FiClock className={colors.icon} size={16} />
            </div>
            <div>
              <span className="text-sm">
                {new Date(provider.service_provider.createdAt).toLocaleDateString() + " - "}
                {new Date(provider.service_provider.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <motion.div 
          className="mt-4 inline-block"
          whileHover={{ scale: 1.05 }}
        >
          <span
            className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${
              colors.status[status?.toLowerCase()] || colors.status.default
            }`}
          >
            <div className={`w-2 h-2 rounded-full mr-2 ${
              status === "Approved" ? "bg-green-500" :
              status === "Requested" ? "bg-yellow-500" :
              status === "Blocked" ? "bg-red-500" : "bg-gray-500"
            }`} />
            {status || "Unknown"}
          </span>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-auto p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-white/30 dark:bg-gray-900/30">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={onView}
            className={`flex items-center space-x-2 font-semibold p-2 rounded-lg group-hover:bg-white/50 dark:group-hover:bg-gray-800/50 transition-colors duration-200 ${colors.text.primary}`}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View Details</span>
            <FiArrowRight 
              size={16} 
              className="transition-transform duration-200 group-hover:translate-x-1" 
            />
          </motion.button>

          {/* Admin Actions */}
          <div className="flex gap-2">
            {!activeView && !unsubscribedView && status === "Requested" && (
              <motion.button
                onClick={approve}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MdCheckCircle size={14} />
                Approve
              </motion.button>
            )}
            {activeView && (
              <motion.button
                onClick={block}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MdBlock size={14} />
                Block
              </motion.button>
            )}
            {unsubscribedView && (
              <motion.button
                onClick={reapprove}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MdRefresh size={14} />
                Re-approve
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};




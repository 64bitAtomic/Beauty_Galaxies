// import React, { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaRegCalendarAlt, FaTwitterSquare, FaSearch, FaTimes } from "react-icons/fa";
// import { MdOutlineViewAgenda, MdVerified } from "react-icons/md";
// import { FiMapPin, FiClock, FiArrowRight, FiChevronLeft, FiChevronRight, FiFilter } from "react-icons/fi";
// import { FaStar } from "react-icons/fa";
// import colors from "../utilities/theme";
// import servicesData from "../serviceprovider/servicesList.json";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import axios from "axios";
// import { useEffect } from "react";

// /**
//  * Enhanced SearchBar Component
//  */
// const SearchBar = ({ searchTerm, setSearchTerm, selectedServices, setSelectedServices, selectedLocation, setSelectedLocation, servicesData }) => {
//   const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  
//   // Extract all available services from servicesData
//   const allServices = useMemo(() => {
//     const services = new Set();
//     servicesData?.forEach(service => {
//       service.sub?.forEach(sub => {
//         services.add(sub.name);
//       });
//     });
//     return Array.from(services).sort();
//   }, [servicesData]);

//   // Extract unique locations from provider data
//   const locations = useMemo(() => {
//     // This would be populated from actual provider data
//     return ["New York", "Los Angeles", "Chicago", "Miami", "Houston", "Phoenix"];
//   }, []);

//   const toggleService = (service) => {
//     setSelectedServices(prev =>
//       prev.includes(service)
//         ? prev.filter(s => s !== service)
//         : [...prev, service]
//     );
//   };

//   const clearAllFilters = () => {
//     setSearchTerm("");
//     setSelectedServices([]);
//     setSelectedLocation("");
//   };

//   const hasActiveFilters = searchTerm || selectedServices.length > 0 || selectedLocation;

//   return (
//     <div className="mb-8">
//       {/* Main Search Bar */}
//       <div className="relative">
//         <div className={`flex items-center rounded-2xl shadow-lg backdrop-blur-lg border transition-all duration-300 ${
//           hasActiveFilters 
//             ? 'border-purple-400 bg-white/60 dark:bg-gray-800/60' 
//             : 'border-white/20 bg-white/40 dark:bg-gray-800/40'
//         }`}>
//           {/* Search Icon */}
//           <div className="pl-4 pr-3">
//             <FaSearch className={`w-5 h-5 ${hasActiveFilters ? 'text-purple-500' : colors.text.secondary}`} />
//           </div>
          
//           {/* Search Input */}
//           <input
//             type="text"
//             placeholder="Search by provider name, location, or service..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="flex-1 py-4 px-2 bg-transparent border-none outline-none placeholder-gray-500 dark:placeholder-gray-400 text-gray-800 dark:text-white"
//           />
          
//           {/* Clear Button */}
//           {searchTerm && (
//             <button
//               onClick={() => setSearchTerm("")}
//               className="p-2 mr-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors"
//             >
//               <FaTimes className="w-4 h-4 text-gray-500" />
//             </button>
//           )}
          
//           {/* Filter Toggle Button */}
//           <button
//             onClick={() => setIsFiltersOpen(!isFiltersOpen)}
//             className={`flex items-center space-x-2 py-2 px-4 m-2 rounded-xl transition-all duration-300 ${
//               hasActiveFilters
//                 ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
//                 : 'bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-gray-600/50'
//             }`}
//           >
//             <FiFilter className="w-4 h-4" />
//             <span className="text-sm font-medium">Filters</span>
//             {hasActiveFilters && (
//               <span className="flex items-center justify-center w-5 h-5 text-xs bg-white text-purple-500 rounded-full">
//                 {selectedServices.length + (selectedLocation ? 1 : 0)}
//               </span>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Advanced Filters Panel */}
//       <AnimatePresence>
//         {isFiltersOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className="mt-4 rounded-2xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 p-6 overflow-hidden"
//           >
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Services Filter */}
//               <div>
//                 <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
//                   <FiFilter className="w-4 h-4 mr-2" />
//                   Services Offered
//                 </h3>
//                 <div className="max-h-48 overflow-y-auto space-y-2">
//                   {allServices.map((service) => (
//                     <label key={service} className="flex items-center space-x-3 cursor-pointer group">
//                       <input
//                         type="checkbox"
//                         checked={selectedServices.includes(service)}
//                         onChange={() => toggleService(service)}
//                         className="w-4 h-4 text-purple-500 bg-white dark:bg-gray-700 border-gray-300 rounded focus:ring-purple-400"
//                       />
//                       <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-purple-600 transition-colors">
//                         {service}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               {/* Location Filter */}
//               <div>
//                 <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
//                   <FiMapPin className="w-4 h-4 mr-2" />
//                   Location
//                 </h3>
//                 <select
//                   value={selectedLocation}
//                   onChange={(e) => setSelectedLocation(e.target.value)}
//                   className="w-full p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-white/20 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
//                 >
//                   <option value="">All Locations</option>
//                   {locations.map((location) => (
//                     <option key={location} value={location}>
//                       {location}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Filter Actions */}
//             {hasActiveFilters && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="flex justify-end items-center space-x-3 mt-4 pt-4 border-t border-white/20"
//               >
//                 <span className="text-sm text-gray-600 dark:text-gray-400">
//                   {selectedServices.length} service{selectedServices.length !== 1 ? 's' : ''} selected
//                   {selectedLocation && ` • ${selectedLocation}`}
//                 </span>
//                 <button
//                   onClick={clearAllFilters}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 transition-colors"
//                 >
//                   Clear All
//                 </button>
//               </motion.div>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// /**
//  * Enhanced BookingCard with gallery carousel
//  */
// const BookingCard = ({ providerData, servicesData }) => {
//   const navigate = useNavigate();
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [imageLoading, setImageLoading] = useState(true);

//   // 🟢 Safety check for array response
//   if (!providerData || Object.keys(providerData).length === 0) return null;

//   // 🟢 Extract from the object (first item in array or direct object)
//   const data = Array.isArray(providerData) ? providerData[0] : providerData;
  
//   const {
//     business_name,
//     tagline,
//     profile_picture,
//     city,
//     state,
//     country,
//     is_verified = false,
//     availability = [],
//     services = [],
//     subcategories = [],
//     customServices = [],
//     gallery = [],
//     about,
//     awards = []
//   } = data;

//   // 🟢 Combine all services: regular services + subcategories + custom services
//   const allServiceNames = useMemo(() => {
//     const serviceNames = [];
    
//     // Add regular services
//     services.forEach(service => {
//       serviceNames.push(service.name);
//     });
    
//     // Add subcategories
//     subcategories.forEach(sub => {
//       serviceNames.push(sub.name);
//     });
    
//     // Add custom services and their subcategories
//     customServices.forEach(customService => {
//       serviceNames.push(customService.name);
//       customService.subcategories?.forEach(sub => {
//         serviceNames.push(sub.name);
//       });
//     });
    
//     return serviceNames;
//   }, [services, subcategories, customServices]);

//   const MAX_SERVICES_TO_SHOW = 4;
//   const servicesToShow = allServiceNames.slice(0, MAX_SERVICES_TO_SHOW);
//   const remainingServicesCount = allServiceNames.length - MAX_SERVICES_TO_SHOW;

//   const handleCardClick = () => {
//     navigate(`/booking/${business_name}`);
//     console.log(`Navigating to booking page for ${business_name}`);
//   };

//   // 🟢 Image gallery functions
//   const nextImage = (e) => {
//     e.stopPropagation();
//     setCurrentImageIndex((prev) => 
//       prev === gallery.length - 1 ? 0 : prev + 1
//     );
//     setImageLoading(true);
//   };

//   const prevImage = (e) => {
//     e.stopPropagation();
//     setCurrentImageIndex((prev) => 
//       prev === 0 ? gallery.length - 1 : prev - 1
//     );
//     setImageLoading(true);
//   };

//   const goToImage = (e, index) => {
//     e.stopPropagation();
//     setCurrentImageIndex(index);
//     setImageLoading(true);
//   };

//   // 🟢 Fallbacks
//   const getImageUrl = (filename) => {
//     return filename ? `${import.meta.env.VITE_BACKEND_URL}/uploads/${filename}` : "/default-avatar.jpg";
//   };

//   const profileImageUrl = getImageUrl(profile_picture);
//   const hasGallery = gallery && gallery.length > 0;
//   const currentGalleryImage = hasGallery ? gallery[currentImageIndex]?.image_url : null;

//   // 🟢 Get first available day
//   const firstAvailableDay = availability.length > 0 ? availability[0] : null;

//   return (
//     <motion.div
//       onClick={handleCardClick}
//       className="flex flex-col h-full rounded-2xl shadow-lg cursor-pointer bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 overflow-hidden"
//       whileHover={{ scale: 1.02, boxShadow: "0px 15px 30px rgba(0,0,0,0.1)" }}
//       transition={{ type: "spring", stiffness: 300, damping: 20 }}
//     >
//       {/* ===== Enhanced Card Header with Gallery ===== */}
//       <div className="relative">
//         {/* Gallery Section */}
//         {hasGallery ? (
//           <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
//             {/* Main Gallery Image */}
//             <motion.img
//               key={currentImageIndex}
//               src={getImageUrl(currentGalleryImage)}
//               alt={`${business_name} gallery ${currentImageIndex + 1}`}
//               className="w-full h-full object-cover"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: imageLoading ? 0 : 1 }}
//               transition={{ duration: 0.3 }}
//               onLoad={() => setImageLoading(false)}
//               onError={() => setImageLoading(false)}
//             />
            
//             {/* Loading Skeleton */}
//             {imageLoading && (
//               <div className="absolute inset-0 bg-gray-300 dark:bg-gray-600 animate-pulse flex items-center justify-center">
//                 <div className="text-gray-500">Loading...</div>
//               </div>
//             )}

//             {/* Gallery Navigation Arrows */}
//             {gallery.length > 1 && (
//               <>
//                 <button
//                   onClick={prevImage}
//                   className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
//                 >
//                   <FiChevronLeft size={20} />
//                 </button>
//                 <button
//                   onClick={nextImage}
//                   className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
//                 >
//                   <FiChevronRight size={20} />
//                 </button>
//               </>
//             )}

//             {/* Gallery Indicators */}
//             {gallery.length > 1 && (
//               <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
//                 {gallery.map((_, index) => (
//                   <button
//                     key={index}
//                     onClick={(e) => goToImage(e, index)}
//                     className={`w-2 h-2 rounded-full transition-all duration-200 ${
//                       index === currentImageIndex 
//                         ? 'bg-white scale-125' 
//                         : 'bg-white/50 hover:bg-white/70'
//                     }`}
//                   />
//                 ))}
//               </div>
//             )}

//             {/* Gallery Badge */}
//             <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
//               {currentImageIndex + 1}/{gallery.length}
//             </div>
//           </div>
//         ) : (
//           // Fallback when no gallery images
//           <div className="h-48 bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
//             <div className="text-white text-center">
//               <img
//                 src={profileImageUrl}
//                 alt={business_name}
//                 className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-white/50"
//               />
//               <p className="text-sm font-medium">No Gallery Images</p>
//             </div>
//           </div>
//         )}

//         {/* Profile Overlay */}
//         <div className="absolute -bottom-6 left-5 flex items-end">
//           <img
//             src={profileImageUrl}
//             alt={business_name}
//             className="w-16 h-16 rounded-full object-cover border-4 border-white/80 shadow-lg bg-white"
//           />
//           {is_verified && (
//             <div className="ml-2 mb-1">
//               <MdVerified className="text-blue-500" title="Verified Provider" size={24} />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ===== Card Body ===== */}
//       <div className="pt-8 px-5 pb-5 flex-grow flex flex-col">
//         {/* Business Name and Location */}
//         <div className="mb-3">
//           <h2 className={`text-xl font-bold ${colors.text.primary} truncate`}>
//             {business_name || "Unnamed Provider"}
//           </h2>
//           <div className={`flex items-center space-x-1 mt-1 ${colors.text.secondary}`}>
//             <FiMapPin className="w-4 h-4" />
//             <span className="text-sm">
//               {[city, state, country].filter(Boolean).join(", ")}
//             </span>
//           </div>
//         </div>

//         {/* Rating */}
//         <div className="flex items-center mb-4">
//           {[...Array(5)].map((_, i) => (
//             <FaStar
//               key={i}
//               className={`w-4 h-4 ${i < 4 ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
//             />
//           ))}
//           <span className="ml-2 text-sm font-medium text-gray-800 dark:text-white">4.0</span>
//           <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">(25)</span>
//         </div>

//         {/* Tagline */}
//         <p className={`italic mb-4 text-sm ${colors.text.secondary} line-clamp-2`}>
//           "{tagline || "No tagline provided"}"
//         </p>

//         {/* Services */}
//         <div className="mb-4">
//           <h3 className={`mb-2 font-semibold text-sm ${colors.text.primary}`}>Services Offered</h3>
//           <div className="flex flex-wrap gap-1.5">
//             {servicesToShow.map((name, index) => (
//               <span
//                 key={index}
//                 className={`px-2 py-1 text-xs font-medium rounded-full ${colors.badge.bg} ${colors.badge.text}`}
//               >
//                 {name}
//               </span>
//             ))}
//             {remainingServicesCount > 0 && (
//               <span
//                 className={`px-2 py-1 text-xs font-medium rounded-full ${colors.badge.bg} ${colors.badge.text}`}
//               >
//                 +{remainingServicesCount}
//               </span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* ===== Card Footer ===== */}
//       <div className="mt-auto p-5 border-t border-purple-200/50 dark:border-gray-700/50 bg-white/20 dark:bg-gray-900/20">
//         <div className="flex items-center justify-between">
//           <div className={`flex items-center space-x-2 text-sm ${colors.text.secondary}`}>
//             <FiClock className="w-4 h-4" />
//             <span className="text-xs">
//               {firstAvailableDay
//                 ? `Open ${firstAvailableDay.day_of_week.slice(0, 3)} ${firstAvailableDay.start_time}-${firstAvailableDay.end_time}`
//                 : "Check availability"}
//             </span>
//           </div>
//           <motion.div
//             className={`flex items-center space-x-1 font-semibold p-2 rounded-lg text-sm ${colors.text.primary}`}
//             whileHover={{ x: 3 }}
//             transition={{ type: "spring", stiffness: 400, damping: 17 }}
//           >
//             <span>Book Now</span>
//             <FiArrowRight size={16} />
//           </motion.div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// /**
//  * The main page component that displays a grid of booking cards.
//  */
// export const Booking = () => {
//   const [BookingData, setBookingData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedServices, setSelectedServices] = useState([]);
//   const [selectedLocation, setSelectedLocation] = useState("");
  
//   const getBookingData = async () => {
//     try {
//       const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/all`);
//       // Handle both array response and object with data property
//       const data = response.data.data || response.data;
//       setBookingData(Array.isArray(data) ? data : [data]);
//       console.log("Booking data:", data);
//     } catch (error) {
//       console.log(error.message);
//       toast.error("Something went wrong!!");
//     }
//   };

//   useEffect(() => { 
//     getBookingData(); 
//   }, []);

//   // Filter providers based on search criteria
//   const filteredProviders = useMemo(() => {
//     return BookingData.filter(provider => {
//       // Handle both array items and direct objects
//       const providerData = Array.isArray(provider) ? provider[0] : provider;
      
//       // Filter by status
//       if (providerData.status !== "ACCEPTED") return false;

//       // Combine all service names for search
//       const allServiceNames = [
//         ...(providerData.services || []).map(s => s.name),
//         ...(providerData.subcategories || []).map(s => s.name),
//         ...(providerData.customServices || []).flatMap(cs => 
//           [cs.name, ...(cs.subcategories || []).map(sub => sub.name)]
//         )
//       ];

//       // Filter by search term (business name, location, services)
//       const matchesSearch = searchTerm === "" || 
//         providerData.business_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         [providerData.city, providerData.state, providerData.country].some(loc => 
//           loc?.toLowerCase().includes(searchTerm.toLowerCase())
//         ) ||
//         allServiceNames.some(serviceName => 
//           serviceName?.toLowerCase().includes(searchTerm.toLowerCase())
//         );

//       // Filter by selected services
//       const matchesServices = selectedServices.length === 0 || 
//         selectedServices.some(serviceName => 
//           allServiceNames.includes(serviceName)
//         );

//       // Filter by location
//       const matchesLocation = !selectedLocation || 
//         [providerData.city, providerData.state].some(loc => 
//           loc?.toLowerCase().includes(selectedLocation.toLowerCase())
//         );

//       return matchesSearch && matchesServices && matchesLocation;
//     });
//   }, [BookingData, searchTerm, selectedServices, selectedLocation]);

//   // Count accepted providers
//   const acceptedProvidersCount = useMemo(() => {
//     return BookingData.filter(provider => {
//       const providerData = Array.isArray(provider) ? provider[0] : provider;
//       return providerData.status === "ACCEPTED";
//     }).length;
//   }, [BookingData]);

//   return (
//     <div
//       className={
//         `min-h-screen ` +
//         `bg-gradient-to-tr ${colors.gradient.light} ${colors.gradient.dark} p-4 sm:p-6 lg:p-8`
//       }
//     >
//       <div className="max-w-7xl mx-auto">
//         <div className="flex items-center gap-2 mb-6 mt-24">
//           <FaRegCalendarAlt className={`w-8 h-8 ${colors.icon}`} />
//           <h2 className={`text-3xl font-semibold tracking-tight ${colors.text.primary}`}>
//             Find Your Service
//           </h2>
//         </div>
//         <div className="flex items-center gap-2 mb-8">
//           <MdOutlineViewAgenda className={`w-5 h-5 ${colors.icon}`} />
//           <p className={`text-lg ${colors.text.secondary}`}>
//             Browse and book from our top-rated providers.
//           </p>
//         </div>
        
//         {/* Enhanced Search Bar */}
//         <SearchBar
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//           selectedServices={selectedServices}
//           setSelectedServices={setSelectedServices}
//           selectedLocation={selectedLocation}
//           setSelectedLocation={setSelectedLocation}
//           servicesData={servicesData}
//         />

//         {/* Results Count */}
//         <div className="mb-6 flex items-center justify-between">
//           <p className={`text-sm ${colors.text.secondary}`}>
//             Showing {filteredProviders.length} of {acceptedProvidersCount} providers
//           </p>
//           {(searchTerm || selectedServices.length > 0 || selectedLocation) && (
//             <button
//               onClick={() => {
//                 setSearchTerm("");
//                 setSelectedServices([]);
//                 setSelectedLocation("");
//               }}
//               className="text-sm text-purple-500 hover:text-purple-600 font-medium transition-colors"
//             >
//               Clear all filters
//             </button>
//           )}
//         </div>
        
//         {/* Grid for Booking Cards */}
//         <motion.div
//           layout
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: {},
//             visible: {
//               transition: {
//                 staggerChildren: 0.1,
//               },
//             },
//           }}
//         >
//           <AnimatePresence>
//             {filteredProviders.map((providerData, index) => (
//               <motion.div
//                 key={Array.isArray(providerData) ? providerData[0]?.id : providerData.id || index}
//                 layout
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 exit={{ y: 50, opacity: 0 }}
//                 transition={{
//                   type: "spring",
//                   stiffness: 350,
//                   damping: 25,
//                 }}
//               >
//                 <BookingCard providerData={providerData} servicesData={servicesData} />
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>

//         {/* Empty State */}
//         {filteredProviders.length === 0 && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="text-center py-16"
//           >
//             <div className={`text-6xl mb-4 ${colors.text.secondary}`}>🔍</div>
//             <h3 className={`text-xl font-semibold mb-2 ${colors.text.primary}`}>
//               No Service Providers Found
//             </h3>
//             <p className={colors.text.secondary}>
//               {searchTerm || selectedServices.length > 0 || selectedLocation
//                 ? "Try adjusting your search criteria or filters."
//                 : "Check back later for new service providers."}
//             </p>
//             {(searchTerm || selectedServices.length > 0 || selectedLocation) && (
//               <button
//                 onClick={() => {
//                   setSearchTerm("");
//                   setSelectedServices([]);
//                   setSelectedLocation("");
//                 }}
//                 className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors"
//               >
//                 Clear Search
//               </button>
//             )}
//           </motion.div>
//         )}
//       </div>
//     </div>
//   );
// };

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRegCalendarAlt, FaTwitterSquare, FaSearch, FaTimes } from "react-icons/fa";
import { MdOutlineViewAgenda, MdVerified } from "react-icons/md";
import { FiMapPin, FiClock, FiArrowRight, FiChevronLeft, FiChevronRight, FiFilter } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import colors from "../utilities/theme";
import servicesData from "../serviceprovider/servicesList.json";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

/**
 * Enhanced SearchBar Component
 */
const SearchBar = ({ searchTerm, setSearchTerm, selectedServices, setSelectedServices, selectedLocation, setSelectedLocation, servicesData }) => {
  const { t } = useTranslation();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  
  // Extract all available services from servicesData
  const allServices = useMemo(() => {
    const services = new Set();
    servicesData?.forEach(service => {
      service.sub?.forEach(sub => {
        services.add(sub.name);
      });
    });
    return Array.from(services).sort();
  }, [servicesData]);

  // Extract unique locations from provider data
  const locations = useMemo(() => {
    return [
      t("bookServicePage.locations.newYork"),
      t("bookServicePage.locations.losAngeles"), 
      t("bookServicePage.locations.chicago"),
      t("bookServicePage.locations.miami"),
      t("bookServicePage.locations.houston"),
      t("bookServicePage.locations.phoenix")
    ];
  }, [t]);

  const toggleService = (service) => {
    setSelectedServices(prev =>
      prev.includes(service)
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedServices([]);
    setSelectedLocation("");
  };

  const hasActiveFilters = searchTerm || selectedServices.length > 0 || selectedLocation;

  return (
    <div className="mb-8">
      {/* Main Search Bar */}
      <div className="relative">
        <div className={`flex items-center rounded-2xl shadow-lg backdrop-blur-lg border transition-all duration-300 ${
          hasActiveFilters 
            ? 'border-purple-400 bg-white/60 dark:bg-gray-800/60' 
            : 'border-white/20 bg-white/40 dark:bg-gray-800/40'
        }`}>
          {/* Search Icon */}
          <div className="pl-4 pr-3">
            <FaSearch className={`w-5 h-5 ${hasActiveFilters ? 'text-purple-500' : colors.text.secondary}`} />
          </div>
          
          {/* Search Input */}
          <input
            type="text"
            placeholder={t("bookServicePage.searchPlaceholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 py-4 px-2 bg-transparent border-none outline-none placeholder-gray-500 dark:placeholder-gray-400 text-gray-800 dark:text-white"
            dir="auto"
          />
          
          {/* Clear Button */}
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="p-2 mr-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <FaTimes className="w-4 h-4 text-gray-500" />
            </button>
          )}
          
          {/* Filter Toggle Button */}
          <button
            onClick={() => setIsFiltersOpen(!isFiltersOpen)}
            className={`flex items-center space-x-2 py-2 px-4 m-2 rounded-xl transition-all duration-300 ${
              hasActiveFilters
                ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                : 'bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-gray-600/50'
            }`}
          >
            <FiFilter className="w-4 h-4" />
            <span className="text-sm font-medium">{t("bookServicePage.filters")}</span>
            {hasActiveFilters && (
              <span className="flex items-center justify-center w-5 h-5 text-xs bg-white text-purple-500 rounded-full">
                {selectedServices.length + (selectedLocation ? 1 : 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {isFiltersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 rounded-2xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 p-6 overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Services Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                  <FiFilter className="w-4 h-4 mr-2" />
                  {t("bookServicePage.servicesOffered")}
                </h3>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {allServices.map((service) => (
                    <label key={service} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => toggleService(service)}
                        className="w-4 h-4 text-purple-500 bg-white dark:bg-gray-700 border-gray-300 rounded focus:ring-purple-400"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-purple-600 transition-colors">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-3 flex items-center">
                  <FiMapPin className="w-4 h-4 mr-2" />
                  {t("bookServicePage.location")}
                </h3>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/50 dark:bg-gray-700/50 border border-white/20 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="">{t("bookServicePage.allLocations")}</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Filter Actions */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end items-center space-x-3 mt-4 pt-4 border-t border-white/20"
              >
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t("bookServicePage.servicesSelected", { count: selectedServices.length })}
                  {selectedLocation && ` • ${selectedLocation}`}
                </span>
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 transition-colors"
                >
                  {t("bookServicePage.clearAll")}
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Enhanced BookingCard with gallery carousel
 */
const BookingCard = ({ providerData, servicesData }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoading, setImageLoading] = useState(true);

  // 🟢 Safety check for array response
  if (!providerData || Object.keys(providerData).length === 0) return null;

  // 🟢 Extract from the object (first item in array or direct object)
  const data = Array.isArray(providerData) ? providerData[0] : providerData;
  
  const {
    business_name,
    tagline,
    profile_picture,
    city,
    state,
    country,
    is_verified = false,
    availability = [],
    services = [],
    subcategories = [],
    customServices = [],
    gallery = [],
    about,
    awards = []
  } = data;

  // 🟢 Combine all services: regular services + subcategories + custom services
  const allServiceNames = useMemo(() => {
    const serviceNames = [];
    
    // Add regular services
    services.forEach(service => {
      serviceNames.push(service.name);
    });
    
    // Add subcategories
    subcategories.forEach(sub => {
      serviceNames.push(sub.name);
    });
    
    // Add custom services and their subcategories
    customServices.forEach(customService => {
      serviceNames.push(customService.name);
      customService.subcategories?.forEach(sub => {
        serviceNames.push(sub.name);
      });
    });
    
    return serviceNames;
  }, [services, subcategories, customServices]);

  const MAX_SERVICES_TO_SHOW = 4;
  const servicesToShow = allServiceNames.slice(0, MAX_SERVICES_TO_SHOW);
  const remainingServicesCount = allServiceNames.length - MAX_SERVICES_TO_SHOW;

  const handleCardClick = () => {
    navigate(`/booking/${business_name}`);
    console.log(`Navigating to booking page for ${business_name}`);
  };

  // 🟢 Image gallery functions
  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === gallery.length - 1 ? 0 : prev + 1
    );
    setImageLoading(true);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? gallery.length - 1 : prev - 1
    );
    setImageLoading(true);
  };

  const goToImage = (e, index) => {
    e.stopPropagation();
    setCurrentImageIndex(index);
    setImageLoading(true);
  };

  // 🟢 Fallbacks
  const getImageUrl = (filename) => {
    return filename ? `${import.meta.env.VITE_BACKEND_URL}/uploads/${filename}` : "/default-avatar.jpg";
  };

  const profileImageUrl = getImageUrl(profile_picture);
  const hasGallery = gallery && gallery.length > 0;
  const currentGalleryImage = hasGallery ? gallery[currentImageIndex]?.image_url : null;

  // 🟢 Get first available day
  const firstAvailableDay = availability.length > 0 ? availability[0] : null;

  // 🟢 Day translation mapping
  const dayTranslations = {
    'Monday': t("bookServicePage.days.monday"),
    'Tuesday': t("bookServicePage.days.tuesday"),
    'Wednesday': t("bookServicePage.days.wednesday"),
    'Thursday': t("bookServicePage.days.thursday"),
    'Friday': t("bookServicePage.days.friday"),
    'Saturday': t("bookServicePage.days.saturday"),
    'Sunday': t("bookServicePage.days.sunday")
  };

  const translatedDay = firstAvailableDay ? 
    dayTranslations[firstAvailableDay.day_of_week] || firstAvailableDay.day_of_week : '';

  return (
    <motion.div
      onClick={handleCardClick}
      className="flex flex-col h-full rounded-2xl shadow-lg cursor-pointer bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg border border-white/20 overflow-hidden"
      whileHover={{ scale: 1.02, boxShadow: "0px 15px 30px rgba(0,0,0,0.1)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* ===== Enhanced Card Header with Gallery ===== */}
      <div className="relative">
        {/* Gallery Section */}
        {hasGallery ? (
          <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            {/* Main Gallery Image */}
            <motion.img
              key={currentImageIndex}
              src={getImageUrl(currentGalleryImage)}
              alt={`${business_name} gallery ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: imageLoading ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              onLoad={() => setImageLoading(false)}
              onError={() => setImageLoading(false)}
            />
            
            {/* Loading Skeleton */}
            {imageLoading && (
              <div className="absolute inset-0 bg-gray-300 dark:bg-gray-600 animate-pulse flex items-center justify-center">
                <div className="text-gray-500">{t("bookServicePage.commonBooking.loading")}</div>
              </div>
            )}

            {/* Gallery Navigation Arrows */}
            {gallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className={`absolute top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
                    i18n.language === 'ar' ? 'right-2' : 'left-2'
                  }`}
                >
                  {i18n.language === 'ar' ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
                </button>
                <button
                  onClick={nextImage}
                  className={`absolute top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
                    i18n.language === 'ar' ? 'left-2' : 'right-2'
                  }`}
                >
                  {i18n.language === 'ar' ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
                </button>
              </>
            )}

            {/* Gallery Indicators */}
            {gallery.length > 1 && (
              <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {gallery.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => goToImage(e, index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentImageIndex 
                        ? 'bg-white scale-125' 
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Gallery Badge */}
            <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
              {currentImageIndex + 1}/{gallery.length}
            </div>
          </div>
        ) : (
          // Fallback when no gallery images
          <div className="h-48 bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
            <div className="text-white text-center">
              <img
                src={profileImageUrl}
                alt={business_name}
                className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-white/50"
              />
              <p className="text-sm font-medium">{t("bookServicePage.noGallery")}</p>
            </div>
          </div>
        )}

        {/* Profile Overlay */}
        <div className={`absolute -bottom-6 flex items-end ${
          i18n.language === 'ar' ? 'right-5' : 'left-5'
        }`}>
          <img
            src={profileImageUrl}
            alt={business_name}
            className="w-16 h-16 rounded-full object-cover border-4 border-white/80 shadow-lg bg-white"
          />
          {is_verified && (
            <div className={i18n.language === 'ar' ? "mr-2 mb-1" : "ml-2 mb-1"}>
              <MdVerified className="text-blue-500" title={t("bookServicePage.verifiedProvider")} size={24} />
            </div>
          )}
        </div>
      </div>

      {/* ===== Card Body ===== */}
      <div className="pt-8 px-5 pb-5 flex-grow flex flex-col">
        {/* Business Name and Location */}
        <div className="mb-3">
          <h2 className={`text-xl font-bold ${colors.text.primary} truncate`}>
            {business_name || t("bookServicePage.unnamedProvider")}
          </h2>
          <div className={`flex items-center space-x-1 mt-1 ${colors.text.secondary} ${
            i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
          }`}>
            <FiMapPin className="w-4 h-4" />
            <span className="text-sm">
              {[city, state, country].filter(Boolean).join(", ")}
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`w-4 h-4 ${i < 4 ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
            />
          ))}
          <span className={`mx-2 text-sm font-medium text-gray-800 dark:text-white ${
            i18n.language === 'ar' ? 'mr-2' : 'ml-2'
          }`}>4.0</span>
          <span className="text-sm text-gray-500 dark:text-gray-400">(25)</span>
        </div>

        {/* Tagline */}
        <p className={`italic mb-4 text-sm ${colors.text.secondary} line-clamp-2`}>
          "{tagline || t("bookServicePage.noTagline")}"
        </p>

        {/* Services */}
        <div className="mb-4">
          <h3 className={`mb-2 font-semibold text-sm ${colors.text.primary}`}>
            {t("bookServicePage.servicesOffered")}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {servicesToShow.map((name, index) => (
              <span
                key={index}
                className={`px-2 py-1 text-xs font-medium rounded-full ${colors.badge.bg} ${colors.badge.text}`}
              >
                {name}
              </span>
            ))}
            {remainingServicesCount > 0 && (
              <span
                className={`px-2 py-1 text-xs font-medium rounded-full ${colors.badge.bg} ${colors.badge.text}`}
              >
                +{remainingServicesCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ===== Card Footer ===== */}
      <div className="mt-auto p-5 border-t border-purple-200/50 dark:border-gray-700/50 bg-white/20 dark:bg-gray-900/20">
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-2 text-sm ${colors.text.secondary} ${
            i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
          }`}>
            <FiClock className="w-4 h-4" />
            <span className="text-xs">
              {firstAvailableDay
                ? `${t("bookServicePage.open")} ${translatedDay} ${firstAvailableDay.start_time}-${firstAvailableDay.end_time}`
                : t("bookServicePage.checkAvailability")}
            </span>
          </div>
          <motion.div
            className={`flex items-center space-x-1 font-semibold p-2 rounded-lg text-sm ${colors.text.primary} ${
              i18n.language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
            whileHover={{ x: i18n.language === 'ar' ? -3 : 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span>{t("bookServicePage.bookNow")}</span>
            <FiArrowRight size={16} className={i18n.language === 'ar' ? 'rotate-180' : ''} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * The main page component that displays a grid of booking cards.
 */
export const Booking = () => {
  const { t, i18n } = useTranslation();
  const [BookingData, setBookingData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  
  const getBookingData = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/all`);
      // Handle both array response and object with data property
      const data = response.data.data || response.data;
      setBookingData(Array.isArray(data) ? data : [data]);
      console.log("Booking data:", data);
    } catch (error) {
      console.log(error.message);
      toast.error(t("bookServicePage.commonBooking.somethingWentWrong"));
    }
  };

  useEffect(() => { 
    getBookingData(); 
  }, [t]);

  // Filter providers based on search criteria
  const filteredProviders = useMemo(() => {
    return BookingData.filter(provider => {
      // Handle both array items and direct objects
      const providerData = Array.isArray(provider) ? provider[0] : provider;
      
      // Filter by status
      if (providerData.status !== "ACCEPTED") return false;

      // Combine all service names for search
      const allServiceNames = [
        ...(providerData.services || []).map(s => s.name),
        ...(providerData.subcategories || []).map(s => s.name),
        ...(providerData.customServices || []).flatMap(cs => 
          [cs.name, ...(cs.subcategories || []).map(sub => sub.name)]
        )
      ];

      // Filter by search term (business name, location, services)
      const matchesSearch = searchTerm === "" || 
        providerData.business_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        [providerData.city, providerData.state, providerData.country].some(loc => 
          loc?.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        allServiceNames.some(serviceName => 
          serviceName?.toLowerCase().includes(searchTerm.toLowerCase())
        );

      // Filter by selected services
      const matchesServices = selectedServices.length === 0 || 
        selectedServices.some(serviceName => 
          allServiceNames.includes(serviceName)
        );

      // Filter by location
      const matchesLocation = !selectedLocation || 
        [providerData.city, providerData.state].some(loc => 
          loc?.toLowerCase().includes(selectedLocation.toLowerCase())
        );

      return matchesSearch && matchesServices && matchesLocation;
    });
  }, [BookingData, searchTerm, selectedServices, selectedLocation]);

  // Count accepted providers
  const acceptedProvidersCount = useMemo(() => {
    return BookingData.filter(provider => {
      const providerData = Array.isArray(provider) ? provider[0] : provider;
      return providerData.status === "ACCEPTED";
    }).length;
  }, [BookingData]);

  return (
    <div
      className={
        `min-h-screen ` +
        `bg-gradient-to-tr ${colors.gradient.light} ${colors.gradient.dark} p-4 sm:p-6 lg:p-8`
      }
      dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`flex items-center gap-2 mb-6 mt-24 ${
          i18n.language === 'ar' ? 'flex-row-reverse' : ''
        }`}>
          <FaRegCalendarAlt className={`w-8 h-8 ${colors.icon}`} />
          <h2 className={`text-3xl font-semibold tracking-tight ${colors.text.primary}`}>
            {t("bookServicePage.findYourService")}
          </h2>
        </div>
        <div className={`flex items-center gap-2 mb-8 ${
          i18n.language === 'ar' ? 'flex-row-reverse' : ''
        }`}>
          <MdOutlineViewAgenda className={`w-5 h-5 ${colors.icon}`} />
          <p className={`text-lg ${colors.text.secondary}`}>
            {t("bookServicePage.browseProviders")}
          </p>
        </div>
        
        {/* Enhanced Search Bar */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedServices={selectedServices}
          setSelectedServices={setSelectedServices}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          servicesData={servicesData}
        />

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className={`text-sm ${colors.text.secondary}`}>
            {t("bookServicePage.showingResults", { 
              showing: filteredProviders.length, 
              total: acceptedProvidersCount 
            })}
          </p>
          {(searchTerm || selectedServices.length > 0 || selectedLocation) && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedServices([]);
                setSelectedLocation("");
              }}
              className="text-sm text-purple-500 hover:text-purple-600 font-medium transition-colors"
            >
              {t("bookServicePage.clearAllFilters")}
            </button>
          )}
        </div>
        
        {/* Grid for Booking Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <AnimatePresence>
            {filteredProviders.map((providerData, index) => (
              <motion.div
                key={Array.isArray(providerData) ? providerData[0]?.id : providerData.id || index}
                layout
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 25,
                }}
              >
                <BookingCard providerData={providerData} servicesData={servicesData} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProviders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className={`text-6xl mb-4 ${colors.text.secondary}`}>🔍</div>
            <h3 className={`text-xl font-semibold mb-2 ${colors.text.primary}`}>
              {t("bookServicePage.noProvidersFound")}
            </h3>
            <p className={colors.text.secondary}>
              {searchTerm || selectedServices.length > 0 || selectedLocation
                ? t("bookServicePage.adjustSearch")
                : t("bookServicePage.checkBackLater")}
            </p>
            {(searchTerm || selectedServices.length > 0 || selectedLocation) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedServices([]);
                  setSelectedLocation("");
                }}
                className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors"
              >
                {t("bookServicePage.clearSearch")}
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// // import colors from "../utilities/theme";
// import serviceList from "../utilities/servicesList.json";
// import { 
//   FaUser, 
//   FaEnvelope, 
//   FaPhone, 
//   FaMapMarkerAlt, 
//   FaWhatsapp, 
//   FaCheckCircle, 
//   FaTimesCircle, 
//   FaClock, 
//   FaHome, 
//   FaCreditCard, 
//   FaAward, 
//   FaImages,
//   FaStar,
//   FaCalendarAlt,
//   FaIdBadge,
//   FaBan,
//   FaCheck,
//   FaTimes,
//   FaRupeeSign
// } from "react-icons/fa";
// import { 
//   FiMail, 
//   FiPhone, 
//   FiMapPin, 
//   FiCheckCircle, 
//   FiXCircle 
// } from "react-icons/fi";
// import { toast } from "react-toastify";

// // Theme colors
// const colors = {
//   gradient: {
//     light: "from-pink-100 via-pink-200 to-purple-200",
//     dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
//   },
//   text: {
//     primary: "text-purple-800 dark:text-pink-200",
//     secondary: "text-gray-600 dark:text-gray-400",
//     hover: "hover:text-pink-600 dark:hover:text-pink-400",
//   },
//   badge: {
//     bg: "bg-purple-100 dark:bg-gray-700",
//     text: "text-purple-800 dark:text-pink-300",
//   },
//   verified: "text-blue-500",
//   icon: "text-purple-600 dark:text-pink-400",
//   mobile: {
//     bg: "bg-pink-50 dark:bg-gray-800",
//     hover: "hover:bg-pink-200 dark:hover:bg-gray-700",
//   },
// };

// const ServiceProviderPage = () => {
//   const { business_name } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState("overview");
//   const [actionLoading, setActionLoading] = useState(false);

//   const getServiceProviderData = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/service-provider/${business_name}`);
//       setData(data.data);
//       console.log("Fetched Data:", data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const approveServiceProvider = async (id, businessName) => {
//     try {
//       setActionLoading(true);
//       await axios.put(`http://localhost:5000/api/service-provider/${id}/approve`);
//       toast.success(`✅ ${businessName} approved successfully!`);
//       getServiceProviderData();
//     } catch (err) {
//       toast.error("Error approving provider.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const rejectServiceProvider = async (id, businessName) => {
//     try {
//       setActionLoading(true);
//       await axios.put(`http://localhost:5000/api/service-provider/${id}/reject`);
//       toast.success(`❌ ${businessName} rejected successfully!`);
//       getServiceProviderData();
//     } catch (err) {
//       toast.error("Error rejecting provider.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const blockServiceProvider = async (id, businessName) => {
//     try {
//       setActionLoading(true);
//       await axios.put(`http://localhost:5000/api/service-provider/${id}/block`);
//       toast.success(`🚫 ${businessName} blocked successfully!`);
//       getServiceProviderData();
//     } catch (err) {
//       toast.error("Error blocking provider.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const unblockServiceProvider = async (id, businessName) => {
//     try {
//       setActionLoading(true);
//       await axios.put(`http://localhost:5000/api/service-provider/${id}/unblock`);
//       toast.success(`🔓 ${businessName} unblocked successfully!`);
//       getServiceProviderData();
//     } catch (err) {
//       toast.error("Error unblocking provider.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const reApproveServiceProvider = async (id, businessName) => {
//     try {
//       setActionLoading(true);
//       await axios.put(`http://localhost:5000/api/service-provider/${id}/reapprove`);
//       toast.success(`🔄 ${businessName} re-approved successfully!`);
//       getServiceProviderData();
//     } catch (err) {
//       toast.error("Error re-approving provider.");
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   // Helper function to get service details by IDs
//   const getServiceDetails = (serviceIds) => {
//     return serviceIds.map(id => {
//       const service = serviceList.find(s => s.id === id);
//       return service ? {
//         id: service.id,
//         name: service.name,
//         amount: 0, // Standard services don't have amounts in your current data structure
//         type: 'standard'
//       } : {
//         id: id,
//         name: `Service ${id}`,
//         amount: 0,
//         type: 'standard'
//       };
//     });
//   };

//   // Helper function to get subcategory details with amounts
//   const getSubcategoryDetails = (subcategoryIds) => {
//     const subcategories = [];
//     serviceList.forEach(service => {
//       service.sub.forEach(sub => {
//         if (subcategoryIds.includes(sub.id)) {
//           subcategories.push({
//             id: sub.id,
//             serviceId: service.id,
//             serviceName: service.name,
//             name: sub.name,
//             amount: 0, // Standard subcategories don't have amounts
//             type: 'standard'
//           });
//         }
//       });
//     });
//     return subcategories;
//   };

//   // Helper function to get custom services with their subcategories
//   const getCustomServicesWithSubcategories = (customServices, customSubcategories) => {
//     return customServices.map(service => {
//       const subcats = customSubcategories.filter(sub => sub.custom_service_id === service.id);
//       return {
//         ...service,
//         type: 'custom',
//         subcategories: subcats.map(sub => ({
//           ...sub,
//           type: 'custom'
//         }))
//       };
//     });
//   };

//   useEffect(() => {
//     getServiceProviderData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
//         <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
//         <div className="text-center">
//           <FiXCircle className="mx-auto text-6xl text-red-500 mb-4" />
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Service Provider Not Found</h2>
//           <p className="text-gray-600 dark:text-gray-400">Unable to load service provider data.</p>
//         </div>
//       </div>
//     );
//   }

//   const { service_provider, basicInfo, services, subcategories, custom_service, custom_subcategory, availability, portfolio } = data;

//   // Get all service details
//   const serviceDetails = getServiceDetails(services);
//   const subcategoryDetails = getSubcategoryDetails(subcategories);
//   const customServicesWithSubcats = getCustomServicesWithSubcategories(custom_service, custom_subcategory);

//   // Combine all services for display
//   const allServices = [
//     ...serviceDetails.map(service => ({
//       ...service,
//       category: 'Standard Service'
//     })),
//     ...customServicesWithSubcats.map(service => ({
//       ...service,
//       category: 'Custom Service'
//     }))
//   ];

//   // Determine which action buttons to show based on current status
//   const showApproveButton = basicInfo.status !== 'ACCEPTED' && basicInfo.status !== 'BLOCKED';
//   const showRejectButton = basicInfo.status !== 'REJECTED' && basicInfo.status !== 'BLOCKED';
//   const showBlockButton = basicInfo.status !== 'BLOCKED';
//   const showUnblockButton = basicInfo.status === 'BLOCKED';
//   const showReapproveButton = basicInfo.status === 'REJECTED';

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-4 lg:p-6">
//       {/* Header with Action Buttons */}
//       <div className="max-w-7xl mx-auto mb-6">
//         <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Service Provider Profile</h1>
//             <p className="text-gray-600 dark:text-gray-400">Admin dashboard for managing service provider details</p>
//           </div>
          
//           {/* Action Buttons */}
//           <div className="flex flex-wrap gap-2 lg:gap-3">
//             {showApproveButton && (
//               <button
//                 onClick={() => approveServiceProvider(service_provider.id, basicInfo.business_name)}
//                 disabled={actionLoading}
//                 className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <FaCheck className="text-sm" />
//                 <span className="hidden sm:inline">Approve</span>
//               </button>
//             )}

//             {showRejectButton && (
//               <button
//                 onClick={() => rejectServiceProvider(service_provider.id, basicInfo.business_name)}
//                 disabled={actionLoading}
//                 className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <FaTimes className="text-sm" />
//                 <span className="hidden sm:inline">Reject</span>
//               </button>
//             )}

//             {showBlockButton && (
//               <button
//                 onClick={() => blockServiceProvider(service_provider.id, basicInfo.business_name)}
//                 disabled={actionLoading}
//                 className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <FaBan className="text-sm" />
//                 <span className="hidden sm:inline">Block</span>
//               </button>
//             )}

//             {showUnblockButton && (
//               <button
//                 onClick={() => unblockServiceProvider(service_provider.id, basicInfo.business_name)}
//                 disabled={actionLoading}
//                 className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <FaCheck className="text-sm" />
//                 <span className="hidden sm:inline">Unblock</span>
//               </button>
//             )}

//             {showReapproveButton && (
//               <button
//                 onClick={() => reApproveServiceProvider(service_provider.id, basicInfo.business_name)}
//                 disabled={actionLoading}
//                 className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <FaCheck className="text-sm" />
//                 <span className="hidden sm:inline">Re-approve</span>
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
//         {/* Sidebar Profile Card */}
//         <div className="lg:col-span-1">
//           <div className={`bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} rounded-2xl shadow-xl p-6 sticky top-6`}>
//             {/* Profile Picture */}
//             <div className="text-center mb-6">
//               <div className="relative inline-block">
//                 <img
//                   src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${basicInfo.profile_picture}`}
//                   alt="Profile"
//                   className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-lg mx-auto"
//                 />
//                 {basicInfo.is_verified && (
//                   <FaCheckCircle className="absolute bottom-2 right-2 text-blue-500 text-xl bg-white rounded-full" />
//                 )}
//               </div>
//               <h2 className={`text-xl font-bold mt-4 ${colors.text.primary}`}>
//                 {service_provider.fullname}
//               </h2>
//               <p className={`text-sm ${colors.text.secondary} mt-1`}>{basicInfo.tagline}</p>
//             </div>

//             {/* Business Info */}
//             <div className="space-y-4">
//               <div className="flex items-center space-x-3">
//                 <FaIdBadge className={`text-lg ${colors.icon}`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Provider ID</p>
//                   <p className={`text-sm ${colors.text.secondary} font-mono`}>{service_provider.id}</p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-3">
//                 <FaIdBadge className={`text-lg ${colors.icon}`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Business</p>
//                   <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.business_name}</p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-3">
//                 <FaEnvelope className={`text-lg ${colors.icon}`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
//                   <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.email}</p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-3">
//                 <FaPhone className={`text-lg ${colors.icon}`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Contact</p>
//                   <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.contact_1}</p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-3">
//                 <FaWhatsapp className={`text-lg text-green-500`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">WhatsApp</p>
//                   <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.whatsapp}</p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-3">
//                 <FaMapMarkerAlt className={`text-lg ${colors.icon}`} />
//                 <div>
//                   <p className="text-sm font-medium text-gray-900 dark:text-white">Location</p>
//                   <p className={`text-sm ${colors.text.secondary}`}>
//                     {basicInfo.city}, {basicInfo.state}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Status Badges */}
//             <div className="mt-6 space-y-3">
//               <div className="flex justify-between items-center">
//                 <span className="text-sm font-medium text-gray-900 dark:text-white">Status</span>
//                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                   basicInfo.status === 'ACCEPTED' 
//                     ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
//                     : basicInfo.status === 'REJECTED'
//                     ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
//                     : basicInfo.status === 'BLOCKED'
//                     ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
//                     : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
//                 }`}>
//                   {basicInfo.status}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-sm font-medium text-gray-900 dark:text-white">Home Services</span>
//                 {basicInfo.home_services ? (
//                   <FaCheckCircle className="text-green-500" />
//                 ) : (
//                   <FaTimesCircle className="text-red-500" />
//                 )}
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-sm font-medium text-gray-900 dark:text-white">Online Payment</span>
//                 {basicInfo.payment ? (
//                   <FaCheckCircle className="text-green-500" />
//                 ) : (
//                   <FaTimesCircle className="text-red-500" />
//                 )}
//               </div>

//               <div className="flex justify-between items-center">
//                 <span className="text-sm font-medium text-gray-900 dark:text-white">Subscription</span>
//                 {basicInfo.is_subcribed ? (
//                   <FaCheckCircle className="text-green-500" />
//                 ) : (
//                   <FaTimesCircle className="text-red-500" />
//                 )}
//               </div>
//             </div>

//             {/* Mobile Action Buttons - Only show on small screens */}
//             <div className="mt-6 lg:hidden space-y-2">
//               {showApproveButton && (
//                 <button
//                   onClick={() => approveServiceProvider(service_provider.id, basicInfo.business_name)}
//                   disabled={actionLoading}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FaCheck className="text-sm" />
//                   Approve
//                 </button>
//               )}

//               {showRejectButton && (
//                 <button
//                   onClick={() => rejectServiceProvider(service_provider.id, basicInfo.business_name)}
//                   disabled={actionLoading}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FaTimes className="text-sm" />
//                   Reject
//                 </button>
//               )}

//               {showBlockButton && (
//                 <button
//                   onClick={() => blockServiceProvider(service_provider.id, basicInfo.business_name)}
//                   disabled={actionLoading}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FaBan className="text-sm" />
//                   Block
//                 </button>
//               )}

//               {showUnblockButton && (
//                 <button
//                   onClick={() => unblockServiceProvider(service_provider.id, basicInfo.business_name)}
//                   disabled={actionLoading}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FaCheck className="text-sm" />
//                   Unblock
//                 </button>
//               )}

//               {showReapproveButton && (
//                 <button
//                   onClick={() => reApproveServiceProvider(service_provider.id, basicInfo.business_name)}
//                   disabled={actionLoading}
//                   className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   <FaCheck className="text-sm" />
//                   Re-approve
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="lg:col-span-3 space-y-6">
//           {/* Navigation Tabs */}
//           <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
//             <div className="border-b border-gray-200 dark:border-gray-700">
//               <nav className="flex overflow-x-auto px-4 lg:px-6 hide-scrollbar">
//                 {['overview', 'services', 'portfolio', 'availability'].map((tab) => (
//                   <button
//                     key={tab}
//                     onClick={() => setActiveTab(tab)}
//                     className={`flex-shrink-0 py-4 px-3 lg:px-4 border-b-2 font-medium text-sm capitalize transition-colors duration-200 whitespace-nowrap ${
//                       activeTab === tab
//                         ? 'border-purple-500 text-purple-600 dark:text-pink-400'
//                         : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
//                     }`}
//                   >
//                     {tab}
//                   </button>
//                 ))}
//               </nav>
//             </div>

//             {/* Tab Content */}
//             <div className="p-4 lg:p-6">
//               {/* Overview Tab */}
//               {activeTab === 'overview' && (
//                 <div className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
//                     {/* Business Details */}
//                     <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                         <FaIdBadge className="mr-2 text-purple-600" />
//                         Business Details
//                       </h3>
//                       <div className="space-y-3">
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Name</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.business_name}</p>
//                         </div>
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Tagline</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.tagline}</p>
//                         </div>
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Address</label>
//                           <p className="text-gray-900 dark:text-white text-sm">
//                             {basicInfo.street}, {basicInfo.area}, {basicInfo.city}, {basicInfo.state}, {basicInfo.country} - {basicInfo.postal_code}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Contact Information */}
//                     <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                         <FaPhone className="mr-2 text-purple-600" />
//                         Contact Information
//                       </h3>
//                       <div className="space-y-3">
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Primary Contact</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.contact_1}</p>
//                         </div>
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Secondary Contact</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.contact_2}</p>
//                         </div>
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">WhatsApp</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.whatsapp}</p>
//                         </div>
//                         <div>
//                           <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Email</label>
//                           <p className="text-gray-900 dark:text-white">{basicInfo.email}</p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Service Summary */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                       <FaStar className="mr-2 text-purple-600" />
//                       Service Summary
//                     </h3>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//                       <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{serviceDetails.length}</div>
//                         <div className="text-sm text-blue-800 dark:text-blue-300">Standard Services</div>
//                       </div>
//                       <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-green-600 dark:text-green-400">{customServicesWithSubcats.length}</div>
//                         <div className="text-sm text-green-800 dark:text-green-300">Custom Services</div>
//                       </div>
//                       <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{subcategories.length}</div>
//                         <div className="text-sm text-purple-800 dark:text-purple-300">Total Subcategories</div>
//                       </div>
//                     </div>
//                     <div className="flex flex-wrap gap-2">
//                       {serviceDetails.map((service, index) => (
//                         <span
//                           key={index}
//                           className={`px-3 py-1 rounded-full text-sm ${colors.badge.bg} ${colors.badge.text}`}
//                         >
//                           {service.name}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Services Tab */}
//               {activeTab === 'services' && (
//                 <div className="space-y-6">
//                   {/* Service Provider ID */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                       <FaIdBadge className="mr-2 text-purple-600" />
//                       Service Provider Information
//                     </h3>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       <div>
//                         <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Provider ID</label>
//                         <p className="text-gray-900 dark:text-white font-mono">{service_provider.id}</p>
//                       </div>
//                       <div>
//                         <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Provider Name</label>
//                         <p className="text-gray-900 dark:text-white">{service_provider.fullname}</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Standard Services */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                       Standard Services ({serviceDetails.length})
//                     </h3>
//                     <div className="space-y-4">
//                       {serviceList
//                         .filter(service => services.includes(service.id))
//                         .map(service => (
//                           <div key={service.id} className="border-l-4 border-blue-500 pl-4 bg-white dark:bg-gray-600 rounded-r-lg p-4">
//                             <div className="flex justify-between items-start mb-2">
//                               <h4 className="font-semibold text-gray-900 dark:text-white">{service.name}</h4>
//                               <span className="text-sm text-gray-500 dark:text-gray-400">ID: {service.id}</span>
//                             </div>
//                             <div className="space-y-2">
//                               {service.sub
//                                 .filter(sub => subcategories.includes(sub.id))
//                                 .map(sub => (
//                                   <div key={sub.id} className="flex justify-between items-center py-2 px-3 bg-gray-100 dark:bg-gray-500 rounded">
//                                     <span className="text-gray-700 dark:text-gray-300">{sub.name}</span>
//                                     <span className="text-sm text-gray-500 dark:text-gray-400">Standard Rate</span>
//                                   </div>
//                                 ))}
//                             </div>
//                           </div>
//                         ))}
//                     </div>
//                   </div>

//                   {/* Custom Services */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//                       Custom Services ({customServicesWithSubcats.length})
//                     </h3>
//                     <div className="space-y-4">
//                       {customServicesWithSubcats.map(service => (
//                         <div key={service.id} className="border-l-4 border-green-500 pl-4 bg-white dark:bg-gray-600 rounded-r-lg p-4">
//                           <div className="flex justify-between items-start mb-2">
//                             <h4 className="font-semibold text-gray-900 dark:text-white">{service.name}</h4>
//                             <div className="text-right">
//                               <span className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
//                                 <FaRupeeSign className="text-sm" />
//                                 {service.amount}
//                               </span>
//                               <span className="block text-sm text-gray-500 dark:text-gray-400">ID: {service.id}</span>
//                             </div>
//                           </div>
                          
//                           {service.subcategories && service.subcategories.length > 0 && (
//                             <div className="space-y-2 mt-3">
//                               <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Subcategories:</p>
//                               {service.subcategories.map(sub => (
//                                 <div key={sub.id} className="flex justify-between items-center py-2 px-3 bg-green-50 dark:bg-green-900/20 rounded">
//                                   <span className="text-gray-700 dark:text-gray-300">{sub.name}</span>
//                                   <span className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
//                                     <FaRupeeSign className="text-xs" />
//                                     {sub.amount}
//                                   </span>
//                                 </div>
//                               ))}
//                             </div>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Services Summary */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Services Summary</h3>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                       <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{serviceDetails.length}</div>
//                         <div className="text-sm text-blue-800 dark:text-blue-300">Standard Services</div>
//                       </div>
//                       <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-green-600 dark:text-green-400">{customServicesWithSubcats.length}</div>
//                         <div className="text-sm text-green-800 dark:text-green-300">Custom Services</div>
//                       </div>
//                       <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-lg text-center">
//                         <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{subcategories.length}</div>
//                         <div className="text-sm text-purple-800 dark:text-purple-300">Total Subcategories</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Portfolio Tab */}
//               {activeTab === 'portfolio' && (
//                 <div className="space-y-6">
//                   {/* Description */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Business Description</h3>
//                     <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
//                       {portfolio.description}
//                     </p>
//                   </div>

//                   {/* Gallery */}
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                       <FaImages className="mr-2 text-purple-600" />
//                       Gallery ({portfolio.gallery.length} images)
//                     </h3>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                       {portfolio.gallery.map((image, index) => (
//                         <div key={index} className="group relative">
//                             {console.log(`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`)}
//                           <img
//                             src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`}
//                             alt={`Gallery ${index + 1}`}
//                             className="w-full h-48 object-cover rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-300"
//                           />
//                           <div className="absolute inset-0   group-hover:bg-opacity-20 transition-all duration-300 rounded-lg" />
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Awards */}
//                   {portfolio.awards && portfolio.awards.length > 0 && (
//                     <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                         <FaAward className="mr-2 text-purple-600" />
//                         Awards & Certifications
//                       </h3>
//                       <div className="space-y-3">
//                         {portfolio.awards.map((award, index) => (
//                           <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-white dark:bg-gray-600 rounded-lg gap-2">
//                             <div className="flex items-center space-x-3">
//                               <FaAward className="text-yellow-500 text-xl" />
//                               <div>
//                                 <p className="font-medium text-gray-900 dark:text-white">{award.title}</p>
//                                 <p className="text-sm text-gray-600 dark:text-gray-400">{`${award.file_type.toUpperCase()} DOCUMENT`}</p>
//                               </div>
//                             </div>
//                             <a
//                               href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 text-sm text-center"
//                             >
//                               View
//                             </a>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Availability Tab */}
//               {activeTab === 'availability' && (
//                 <div className="space-y-6">
//                   <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
//                       <FaCalendarAlt className="mr-2 text-purple-600" />
//                       Weekly Availability
//                     </h3>
//                     <div className="space-y-3">
//                       {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
//                         const slot = availability.find(a => a.day === day);
//                         return (
//                           <div key={day} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-white dark:bg-gray-600 rounded-lg gap-2">
//                             <span className="font-medium text-gray-900 dark:text-white">{day}</span>
//                             {slot ? (
//                               <div className="flex items-center space-x-2">
//                                 <FaClock className="text-purple-600" />
//                                 <span className="text-gray-700 dark:text-gray-300">
//                                   {slot.start} - {slot.end}
//                                 </span>
//                               </div>
//                             ) : (
//                               <span className="text-red-500 text-sm">Not Available</span>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Custom CSS for hiding scrollbar */}
//       <style jsx>{`
//         .hide-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .hide-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ServiceProviderPage;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import serviceList from "../utilities/servicesList.json";
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaWhatsapp, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaClock, 
  FaHome, 
  FaCreditCard, 
  FaAward, 
  FaImages,
  FaStar,
  FaCalendarAlt,
  FaIdBadge,
  FaBan,
  FaCheck,
  FaTimes,
  FaRupeeSign
} from "react-icons/fa";
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiCheckCircle, 
  FiXCircle 
} from "react-icons/fi";
import { toast } from "react-toastify";

// Theme colors
const colors = {
  gradient: {
    light: "from-pink-100 via-pink-200 to-purple-200",
    dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
  },
  text: {
    primary: "text-purple-800 dark:text-pink-200",
    secondary: "text-gray-600 dark:text-gray-400",
    hover: "hover:text-pink-600 dark:hover:text-pink-400",
  },
  badge: {
    bg: "bg-purple-100 dark:bg-gray-700",
    text: "text-purple-800 dark:text-pink-300",
  },
  verified: "text-blue-500",
  icon: "text-purple-600 dark:text-pink-400",
  mobile: {
    bg: "bg-pink-50 dark:bg-gray-800",
    hover: "hover:bg-pink-200 dark:hover:bg-gray-700",
  },
};

// Status enum
const SERVICE_PROVIDER_STATUS = {
  REQUESTED: 'REQUESTED',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
  BLOCKED: 'BLOCKED'
};

const ServiceProviderPage = () => {
  const { business_name } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [actionLoading, setActionLoading] = useState(false);

  const getServiceProviderData = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/service-provider/${business_name}`);
      setData(data.data);
      console.log("Fetched Data:", data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const approveServiceProvider = async (id, businessName) => {
    try {
      setActionLoading(true);
      await axios.put(`http://localhost:5000/api/service-provider/${id}/approve`);
      toast.success(`✅ ${businessName} approved successfully!`);
      getServiceProviderData();
    } catch (err) {
      toast.error("Error approving provider.");
    } finally {
      setActionLoading(false);
    }
  };

  const rejectServiceProvider = async (id, businessName) => {
    try {
      setActionLoading(true);
      await axios.put(`http://localhost:5000/api/service-provider/${id}/reject`);
      toast.success(`❌ ${businessName} rejected successfully!`);
      getServiceProviderData();
    } catch (err) {
      toast.error("Error rejecting provider.");
    } finally {
      setActionLoading(false);
    }
  };

  const blockServiceProvider = async (id, businessName) => {
    try {
      setActionLoading(true);
      await axios.put(`http://localhost:5000/api/service-provider/${id}/block`);
      toast.success(`🚫 ${businessName} blocked successfully!`);
      getServiceProviderData();
    } catch (err) {
      toast.error("Error blocking provider.");
    } finally {
      setActionLoading(false);
    }
  };

  const unblockServiceProvider = async (id, businessName) => {
    try {
      setActionLoading(true);
      await axios.put(`http://localhost:5000/api/service-provider/${id}/unblock`);
      toast.success(`🔓 ${businessName} unblocked successfully!`);
      getServiceProviderData();
    } catch (err) {
      toast.error("Error unblocking provider.");
    } finally {
      setActionLoading(false);
    }
  };

  const reApproveServiceProvider = async (id, businessName) => {
    try {
      setActionLoading(true);
      await axios.put(`http://localhost:5000/api/service-provider/${id}/reapprove`);
      toast.success(`🔄 ${businessName} re-approved successfully!`);
      getServiceProviderData();
    } catch (err) {
      toast.error("Error re-approving provider.");
    } finally {
      setActionLoading(false);
    }
  };

  // Helper function to get service details by IDs
  const getServiceDetails = (serviceIds) => {
    return serviceIds.map(id => {
      const service = serviceList.find(s => s.id === id);
      return service ? {
        id: service.id,
        name: service.name,
        amount: 0,
        type: 'standard'
      } : {
        id: id,
        name: `Service ${id}`,
        amount: 0,
        type: 'standard'
      };
    });
  };

  // Helper function to get subcategory details with amounts
  const getSubcategoryDetails = (subcategoryIds) => {
    const subcategories = [];
    serviceList.forEach(service => {
      service.sub.forEach(sub => {
        if (subcategoryIds.includes(sub.id)) {
          subcategories.push({
            id: sub.id,
            serviceId: service.id,
            serviceName: service.name,
            name: sub.name,
            amount: 0,
            type: 'standard'
          });
        }
      });
    });
    return subcategories;
  };

  // Helper function to get custom services with their subcategories
  const getCustomServicesWithSubcategories = (customServices, customSubcategories) => {
    return customServices.map(service => {
      const subcats = customSubcategories.filter(sub => sub.custom_service_id === service.id);
      return {
        ...service,
        type: 'custom',
        subcategories: subcats.map(sub => ({
          ...sub,
          type: 'custom'
        }))
      };
    });
  };

  // Determine which action buttons to show based on current status
  const getActionButtons = (status) => {
    const buttons = {
      showApproveButton: false,
      showRejectButton: false,
      showBlockButton: false,
      showUnblockButton: false,
      showReapproveButton: false
    };

    switch (status) {
      case SERVICE_PROVIDER_STATUS.REQUESTED:
        buttons.showApproveButton = true;
        buttons.showRejectButton = true;
        buttons.showBlockButton = true;
        break;
      
      case SERVICE_PROVIDER_STATUS.ACCEPTED:
        buttons.showRejectButton = true;
        buttons.showBlockButton = true;
        break;
      
      case SERVICE_PROVIDER_STATUS.REJECTED:
        buttons.showApproveButton = true;
        buttons.showBlockButton = true;
        buttons.showReapproveButton = true;
        break;
      
      case SERVICE_PROVIDER_STATUS.BLOCKED:
        buttons.showUnblockButton = true;
        break;
      
      default:
        // For any unknown status, show all options
        buttons.showApproveButton = true;
        buttons.showRejectButton = true;
        buttons.showBlockButton = true;
        buttons.showUnblockButton = status === SERVICE_PROVIDER_STATUS.BLOCKED;
        buttons.showReapproveButton = status === SERVICE_PROVIDER_STATUS.REJECTED;
    }

    return buttons;
  };

  useEffect(() => {
    getServiceProviderData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <FiXCircle className="mx-auto text-6xl text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Service Provider Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400">Unable to load service provider data.</p>
        </div>
      </div>
    );
  }

  const { service_provider, basicInfo, services, subcategories, custom_service, custom_subcategory, availability, portfolio } = data;

  // Get all service details
  const serviceDetails = getServiceDetails(services);
  const subcategoryDetails = getSubcategoryDetails(subcategories);
  const customServicesWithSubcats = getCustomServicesWithSubcategories(custom_service, custom_subcategory);

  // Get action buttons configuration based on current status
  const actionButtons = getActionButtons(basicInfo.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-4 lg:p-6">
      {/* Header with Action Buttons */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Service Provider Profile</h1>
            <p className="text-gray-600 dark:text-gray-400">Admin dashboard for managing service provider details</p>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 lg:gap-3">
            {actionButtons.showApproveButton && (
              <button
                onClick={() => approveServiceProvider(service_provider.id, basicInfo.business_name)}
                disabled={actionLoading}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaCheck className="text-sm" />
                <span className="hidden sm:inline">Approve</span>
              </button>
            )}

            {actionButtons.showRejectButton && (
              <button
                onClick={() => rejectServiceProvider(service_provider.id, basicInfo.business_name)}
                disabled={actionLoading}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaTimes className="text-sm" />
                <span className="hidden sm:inline">Reject</span>
              </button>
            )}

            {actionButtons.showBlockButton && (
              <button
                onClick={() => blockServiceProvider(service_provider.id, basicInfo.business_name)}
                disabled={actionLoading}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaBan className="text-sm" />
                <span className="hidden sm:inline">Block</span>
              </button>
            )}

            {actionButtons.showUnblockButton && (
              <button
                onClick={() => unblockServiceProvider(service_provider.id, basicInfo.business_name)}
                disabled={actionLoading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaCheck className="text-sm" />
                <span className="hidden sm:inline">Unblock</span>
              </button>
            )}

            {actionButtons.showReapproveButton && (
              <button
                onClick={() => reApproveServiceProvider(service_provider.id, basicInfo.business_name)}
                disabled={actionLoading}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaCheck className="text-sm" />
                <span className="hidden sm:inline">Re-approve</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Profile Card */}
        <div className="lg:col-span-1">
          <div className={`bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} rounded-2xl shadow-xl p-6 sticky top-6`}>
            {/* Profile Picture */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${basicInfo.profile_picture}`}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-lg mx-auto"
                />
                {basicInfo.is_verified && (
                  <FaCheckCircle className="absolute bottom-2 right-2 text-blue-500 text-xl bg-white rounded-full" />
                )}
              </div>
              <h2 className={`text-xl font-bold mt-4 ${colors.text.primary}`}>
                {service_provider.fullname}
              </h2>
              <p className={`text-sm ${colors.text.secondary} mt-1`}>{basicInfo.tagline}</p>
            </div>

            {/* Business Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FaIdBadge className={`text-lg ${colors.icon}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Provider ID</p>
                  <p className={`text-sm ${colors.text.secondary} font-mono`}>{service_provider.id}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FaIdBadge className={`text-lg ${colors.icon}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Business</p>
                  <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.business_name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FaEnvelope className={`text-lg ${colors.icon}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                  <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FaPhone className={`text-lg ${colors.icon}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Contact</p>
                  <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.contact_1}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FaWhatsapp className={`text-lg text-green-500`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">WhatsApp</p>
                  <p className={`text-sm ${colors.text.secondary}`}>{basicInfo.whatsapp}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className={`text-lg ${colors.icon}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Location</p>
                  <p className={`text-sm ${colors.text.secondary}`}>
                    {basicInfo.city}, {basicInfo.state}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Badges */}
            <div className="mt-6 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Status</span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  basicInfo.status === "ACCEPTED"
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : basicInfo.status === "REJECTED"
                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    : basicInfo.status === "BLOCKED"
                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {basicInfo.status}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Home Services</span>
                {basicInfo.home_services ? (
                  <FaCheckCircle className="text-green-500" />
                ) : (
                  <FaTimesCircle className="text-red-500" />
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Online Payment</span>
                {basicInfo.payment ? (
                  <FaCheckCircle className="text-green-500" />
                ) : (
                  <FaTimesCircle className="text-red-500" />
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900 dark:text-white">Subscription</span>
                {basicInfo.is_subcribed ? (
                  <FaCheckCircle className="text-green-500" />
                ) : (
                  <FaTimesCircle className="text-red-500" />
                )}
              </div>
            </div>

            {/* Mobile Action Buttons - Only show on small screens */}
            <div className="mt-6 lg:hidden space-y-2">
              {actionButtons.showApproveButton && (
                <button
                  onClick={() => approveServiceProvider(service_provider.id, basicInfo.business_name)}
                  disabled={actionLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheck className="text-sm" />
                  Approve
                </button>
              )}

              {actionButtons.showRejectButton && (
                <button
                  onClick={() => rejectServiceProvider(service_provider.id, basicInfo.business_name)}
                  disabled={actionLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaTimes className="text-sm" />
                  Reject
                </button>
              )}

              {actionButtons.showBlockButton && (
                <button
                  onClick={() => blockServiceProvider(service_provider.id, basicInfo.business_name)}
                  disabled={actionLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaBan className="text-sm" />
                  Block
                </button>
              )}

              {actionButtons.showUnblockButton && (
                <button
                  onClick={() => unblockServiceProvider(service_provider.id, basicInfo.business_name)}
                  disabled={actionLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheck className="text-sm" />
                  Unblock
                </button>
              )}

              {actionButtons.showReapproveButton && (
                <button
                  onClick={() => reApproveServiceProvider(service_provider.id, basicInfo.business_name)}
                  disabled={actionLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaCheck className="text-sm" />
                  Re-approve
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Navigation Tabs */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex overflow-x-auto px-4 lg:px-6 hide-scrollbar">
                {['overview', 'services', 'portfolio', 'availability'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-shrink-0 py-4 px-3 lg:px-4 border-b-2 font-medium text-sm capitalize transition-colors duration-200 whitespace-nowrap ${
                      activeTab === tab
                        ? 'border-purple-500 text-purple-600 dark:text-pink-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-4 lg:p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    {/* Business Details */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <FaIdBadge className="mr-2 text-purple-600" />
                        Business Details
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Business Name</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.business_name}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Tagline</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.tagline}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Address</label>
                          <p className="text-gray-900 dark:text-white text-sm">
                            {basicInfo.street}, {basicInfo.area}, {basicInfo.city}, {basicInfo.state}, {basicInfo.country} - {basicInfo.postal_code}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <FaPhone className="mr-2 text-purple-600" />
                        Contact Information
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Primary Contact</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.contact_1}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Secondary Contact</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.contact_2}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">WhatsApp</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.whatsapp}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Email</label>
                          <p className="text-gray-900 dark:text-white">{basicInfo.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Service Summary */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <FaStar className="mr-2 text-purple-600" />
                      Service Summary
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{serviceDetails.length}</div>
                        <div className="text-sm text-blue-800 dark:text-blue-300">Standard Services</div>
                      </div>
                      <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{custom_service.length}</div>
                        <div className="text-sm text-green-800 dark:text-green-300">Custom Services</div>
                      </div>
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{subcategories.length}</div>
                        <div className="text-sm text-purple-800 dark:text-purple-300">Total Subcategories</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {serviceDetails.map((service, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 rounded-full text-sm ${colors.badge.bg} ${colors.badge.text}`}
                        >
                          {service.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Services Tab */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  {/* Service Provider ID */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <FaIdBadge className="mr-2 text-purple-600" />
                      Service Provider Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Provider ID</label>
                        <p className="text-gray-900 dark:text-white font-mono">{service_provider.id}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Provider Name</label>
                        <p className="text-gray-900 dark:text-white">{service_provider.fullname}</p>
                      </div>
                    </div>
                  </div>

                  {/* Standard Services */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Standard Services ({serviceDetails.length})
                    </h3>
                    <div className="space-y-4">
                      {serviceList
                        .filter(service => services.includes(service.id))
                        .map(service => (
                          <div key={service.id} className="border-l-4 border-blue-500 pl-4 bg-white dark:bg-gray-600 rounded-r-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-gray-900 dark:text-white">{service.name}</h4>
                              <span className="text-sm text-gray-500 dark:text-gray-400">ID: {service.id}</span>
                            </div>
                            <div className="space-y-2">
                              {service.sub
                                .filter(sub => subcategories.includes(sub.id))
                                .map(sub => (
                                  <div key={sub.id} className="flex justify-between items-center py-2 px-3 bg-gray-100 dark:bg-gray-500 rounded">
                                    <span className="text-gray-700 dark:text-gray-300">{sub.name}</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Standard Rate</span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Custom Services */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Custom Services ({custom_service.length})
                    </h3>
                    <div className="space-y-4">
                      {customServicesWithSubcats.map(service => (
                        <div key={service.id} className="border-l-4 border-green-500 pl-4 bg-white dark:bg-gray-600 rounded-r-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-gray-900 dark:text-white">{service.name}</h4>
                            <div className="text-right">
                              <span className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                                <FaRupeeSign className="text-sm" />
                                {service.amount}
                              </span>
                              <span className="block text-sm text-gray-500 dark:text-gray-400">ID: {service.id}</span>
                            </div>
                          </div>
                          
                          {service.subcategories && service.subcategories.length > 0 && (
                            <div className="space-y-2 mt-3">
                              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Subcategories:</p>
                              {service.subcategories.map(sub => (
                                <div key={sub.id} className="flex justify-between items-center py-2 px-3 bg-green-50 dark:bg-green-900/20 rounded">
                                  <span className="text-gray-700 dark:text-gray-300">{sub.name}</span>
                                  <span className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
                                    <FaRupeeSign className="text-xs" />
                                    {sub.amount}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Services Summary */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Services Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{serviceDetails.length}</div>
                        <div className="text-sm text-blue-800 dark:text-blue-300">Standard Services</div>
                      </div>
                      <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{custom_service.length}</div>
                        <div className="text-sm text-green-800 dark:text-green-300">Custom Services</div>
                      </div>
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{subcategories.length}</div>
                        <div className="text-sm text-purple-800 dark:text-purple-300">Total Subcategories</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio Tab */}
              {activeTab === 'portfolio' && (
                <div className="space-y-6">
                  {/* Description */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Business Description</h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {portfolio.description}
                    </p>
                  </div>

                  {/* Gallery */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <FaImages className="mr-2 text-purple-600" />
                      Gallery ({portfolio.gallery.length} images)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {portfolio.gallery.map((image, index) => (
                        <div key={index} className="group relative">
                          <img
                            src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`}
                            alt={`Gallery ${index + 1}`}
                            className="w-full h-48 object-cover rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-300"
                          />
                          <div className="absolute inset-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-lg" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Awards */}
                  {portfolio.awards && portfolio.awards.length > 0 && (
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <FaAward className="mr-2 text-purple-600" />
                        Awards & Certifications
                      </h3>
                      <div className="space-y-3">
                        {portfolio.awards.map((award, index) => (
                          <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-white dark:bg-gray-600 rounded-lg gap-2">
                            <div className="flex items-center space-x-3">
                              <FaAward className="text-yellow-500 text-xl" />
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{award.title}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{`${award.file_type.toUpperCase()} DOCUMENT`}</p>
                              </div>
                            </div>
                            <a
                              href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 text-sm text-center"
                            >
                              View
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Availability Tab */}
              {activeTab === 'availability' && (
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 lg:p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <FaCalendarAlt className="mr-2 text-purple-600" />
                      Weekly Availability
                    </h3>
                    <div className="space-y-3">
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
                        const slot = availability.find(a => a.day === day);
                        return (
                          <div key={day} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 bg-white dark:bg-gray-600 rounded-lg gap-2">
                            <span className="font-medium text-gray-900 dark:text-white">{day}</span>
                            {slot ? (
                              <div className="flex items-center space-x-2">
                                <FaClock className="text-purple-600" />
                                <span className="text-gray-700 dark:text-gray-300">
                                  {slot.start} - {slot.end}
                                </span>
                              </div>
                            ) : (
                              <span className="text-red-500 text-sm">Not Available</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ServiceProviderPage;
// import React, { useState, useEffect, useContext } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { 
//   ChevronDown, 
//   ChevronUp, 
//   MapPin, 
//   Mail, 
//   MessageCircle,
//   Calendar,
//   Clock,
//   X,
//   Award,
//   Image as ImageIcon,
//   Check,
//   Star,
//   Download,
//   Home,
//   Info,
//   ChevronLeft,
//   ChevronRight,
//   Tag,
//   Copy,
//   CheckCircle,
//   Zap,
//   Shield,
//   Sparkles,
//   Phone,
//   User,
//   CreditCard
// } from 'lucide-react';
// import colors from '../utilities/theme';
// import servicesList from '../serviceprovider/servicesList.json';
// import { AppContext } from '../context/AppContext';

// const BookingPage = () => {
//   const { userData } = useContext(AppContext);
//   const { business_name } = useParams();
//   const [data, setData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const navigate = useNavigate();

//   // Booking state
//   const [selectedServices, setSelectedServices] = useState(new Set());
//   const [selectedDate, setSelectedDate] = useState('');
//   const [selectedTime, setSelectedTime] = useState('');
//   const [availableTimes, setAvailableTimes] = useState([]);
//   const [totalAmount, setTotalAmount] = useState(0);
//   const [isBooking, setIsBooking] = useState(false);
//   const [requiresHomeService, setRequiresHomeService] = useState(false);
//   const [homeServiceFee, setHomeServiceFee] = useState(75);
//   const [showHomeServiceInfo, setShowHomeServiceInfo] = useState(false);
  
//   // Coupon state
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [couponInput, setCouponInput] = useState('');
//   const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
//   const [copiedCoupon, setCopiedCoupon] = useState(null);
  
//   // UI State
//   const [openAccordion, setOpenAccordion] = useState(null);
//   const [isGalleryOpen, setGalleryOpen] = useState(false);
//   const [isAwardsOpen, setAwardsOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState('standard');
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [showRewards, setShowRewards] = useState(false);

//   useEffect(() => {
//     const getServiceProviderBookingData = async () => {
//       setIsLoading(true);
//       try {
//         const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/${business_name}`);
//         console.log("API Response:", response.data);

//         if (response.data.success) {
//           setData(response.data.data);
//         } else {
//           toast.error("Could not fetch provider data.");
//         }
//       } catch (error) {
//         console.error("API Error:", error);
//         toast.error("Something went wrong.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     getServiceProviderBookingData();
//   }, [business_name]);

//   // Get all available services (standard + custom) with proper amounts
//   const getAllServices = () => {
//     if (!data) return [];
    
//     const standardServices = data.standardServices?.services?.map(service => {
//       const serviceFromList = servicesList.find(s => s.id === service.id);
//       const subcategoryIds = data.standardServices?.subcategories?.map(sub => sub.subcategory_id) || [];
      
//       const subcategories = (serviceFromList?.sub || []).map(sub => {
//         const isOffered = subcategoryIds.includes(sub.id);
//         const amount = isOffered ? (service.amount || 0) : 0;
        
//         return {
//           id: sub.id,
//           name: sub.name,
//           amount: amount,
//           isOffered: isOffered
//         };
//       }).filter(sub => sub.isOffered);

//       return {
//         ...service,
//         type: 'standard',
//         subcategories: subcategories
//       };
//     }).filter(service => service.subcategories.length > 0) || [];

//     const customServices = data.customServices?.map(service => ({
//       ...service,
//       type: 'custom',
//       subcategories: service.subcategories.map(sub => ({
//         ...sub,
//         isOffered: true
//       }))
//     })) || [];

//     return [...standardServices, ...customServices];
//   };

//   // Calculate total amount with coupon discount
//   useEffect(() => {
//     let total = 0;
//     selectedServices.forEach(serviceId => {
//       const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//       if (service) {
//         total += service.amount || 0;
//       }
//     });
    
//     if (requiresHomeService) {
//       total += homeServiceFee;
//     }
    
//     // Apply coupon discount if applicable
//     if (appliedCoupon && total >= (appliedCoupon.minBookingAmount || 0)) {
//       if (appliedCoupon.discountType === 'SAR') {
//         total -= appliedCoupon.discountValue;
//       } else if (appliedCoupon.discountType === 'PERCENTAGE') {
//         total -= (total * appliedCoupon.discountValue) / 100;
//       }
//       total = Math.max(total, 0);
//     }
    
//     setTotalAmount(total);
//   }, [selectedServices, requiresHomeService, homeServiceFee, appliedCoupon]);

//   // Get minimum available date (3 days from today)
//   const getMinDate = () => {
//     const minDate = new Date();
//     minDate.setDate(minDate.getDate() + 3);
//     return minDate.toISOString().split('T')[0];
//   };

//   // Get maximum available date (30 days from today)
//   const getMaxDate = () => {
//     const maxDate = new Date();
//     maxDate.setDate(maxDate.getDate() + 30);
//     return maxDate.toISOString().split('T')[0];
//   };

//   // Check if a date is available based on provider's availability
//   const isDateAvailable = (dateString) => {
//     const date = new Date(dateString);
//     const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
//     return data?.availability?.some(avail => 
//       avail.day.toLowerCase() === dayName.toLowerCase()
//     );
//   };

//   // Convert 24-hour format to AM/PM format
//   const formatTimeToAMPM = (time24) => {
//     const [hours, minutes] = time24.split(':').map(Number);
//     const period = hours >= 12 ? 'PM' : 'AM';
//     const hours12 = hours % 12 || 12;
//     return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
//   };

//   // Generate time slots based on selected date
//   const generateTimeSlots = () => {
//     if (!selectedDate || !data?.availability) return [];
    
//     const selectedDay = new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' });
//     const dayAvailability = data.availability.find(avail => 
//       avail.day.toLowerCase() === selectedDay.toLowerCase()
//     );
    
//     if (!dayAvailability) return [];
    
//     const slots = [];
//     const [startHour, startMinute] = dayAvailability.start.split(':').map(Number);
//     const [endHour, endMinute] = dayAvailability.end.split(':').map(Number);
    
//     let currentHour = startHour;
//     let currentMinute = startMinute;
    
//     while (currentHour < endHour || (currentHour === endHour && currentMinute < endMinute)) {
//       const time24 = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;
//       const timeAMPM = formatTimeToAMPM(time24);
//       slots.push({
//         time24: time24,
//         timeAMPM: timeAMPM
//       });
      
//       currentHour += 1;
//       if (currentHour === 24) break;
//     }
    
//     return slots;
//   };

//   // Update available times when date changes
//   useEffect(() => {
//     if (selectedDate && isDateAvailable(selectedDate)) {
//       const times = generateTimeSlots();
//       setAvailableTimes(times);
//       setSelectedTime('');
//     } else {
//       setAvailableTimes([]);
//       setSelectedTime('');
//     }
//   }, [selectedDate]);

//   // Handle date change
//   const handleDateChange = (dateString) => {
//     setSelectedDate(dateString);
//     if (!isDateAvailable(dateString)) {
//       toast.error('Selected date is not available. Please choose another date.');
//     }
//   };

//   // Toggle service selection
//   const toggleService = (serviceId, amount) => {
//     const newSelectedServices = new Set(selectedServices);
//     if (newSelectedServices.has(serviceId)) {
//       newSelectedServices.delete(serviceId);
//     } else {
//       newSelectedServices.add(serviceId);
//     }
//     setSelectedServices(newSelectedServices);
//   };

//   // Coupon functions
//   const copyCouponCode = (couponCode) => {
//     navigator.clipboard.writeText(couponCode);
//     setCopiedCoupon(couponCode);
//     toast.success(`Copied: ${couponCode}`);
//     setTimeout(() => setCopiedCoupon(null), 2000);
//   };

//   const applyCoupon = () => {
//     setIsApplyingCoupon(true);
    
//     const coupon = data.serviceProviderRewards?.find(
//       reward => reward.title.toUpperCase() === couponInput.toUpperCase().trim() && reward.isActive
//     );

//     setTimeout(() => {
//       if (coupon) {
//         const currentTotal = calculateSubtotal();
//         if (coupon.minBookingAmount && currentTotal < coupon.minBookingAmount) {
//           toast.error(`Minimum booking amount ${coupon.minBookingAmount} SAR required`);
//         } else {
//           setAppliedCoupon(coupon);
//           toast.success(`Coupon applied! ${coupon.discountValue}${coupon.discountType === 'SAR' ? ' SAR' : '%'} off`);
//         }
//       } else {
//         toast.error('Invalid or expired coupon code');
//       }
//       setIsApplyingCoupon(false);
//       setCouponInput('');
//     }, 1000);
//   };

//   const removeCoupon = () => {
//     setAppliedCoupon(null);
//     toast.info('Coupon removed');
//   };

//   const calculateSubtotal = () => {
//     let subtotal = 0;
//     selectedServices.forEach(serviceId => {
//       const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//       if (service) {
//         subtotal += service.amount || 0;
//       }
//     });
//     if (requiresHomeService) {
//       subtotal += homeServiceFee;
//     }
//     return subtotal;
//   };

//   const calculateDiscount = () => {
//     if (!appliedCoupon) return 0;
    
//     const subtotal = calculateSubtotal();
//     if (subtotal < (appliedCoupon.minBookingAmount || 0)) return 0;
    
//     if (appliedCoupon.discountType === 'SAR') {
//       return appliedCoupon.discountValue;
//     } else if (appliedCoupon.discountType === 'PERCENTAGE') {
//       return (subtotal * appliedCoupon.discountValue) / 100;
//     }
//     return 0;
//   };

//   // Handle booking submission
//   const handleBooking = async () => {
//     if (!selectedDate || !selectedTime || selectedServices.size === 0) {
//       toast.error('Please select services, date, and time');
//       return;
//     }

//     if (!isDateAvailable(selectedDate)) {
//       toast.error('Selected date is not available. Please choose another date.');
//       return;
//     }

//     const bookingDetails = {
//       bookingServices: Array.from(selectedServices).map(serviceId => {
//         const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//         return service;
//       }),
//       date: selectedDate,
//       time: selectedTime,
//       requiresHomeService: requiresHomeService,
//       homeServiceFee: requiresHomeService ? homeServiceFee : 0,
//       totalAmount: totalAmount,
//       appliedCoupon: appliedCoupon,
//       discount: calculateDiscount(),
//       provider: data.basicInfo.business_name,
//       currency: 'SAR',
//       clientId: userData ? userData.id : null,
//       serviceProviderId: data.basicInfo.id
//     };
//     console.log("Submitting Booking Details:",bookingDetails);
//     const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/booking/booking-details`, bookingDetails);
//     if(response.data.success){
//       toast.success('Booking details submitted successfully!');
//       console.log('Booking Details Submitted:', response.data.data);
//       navigate(`/user-dashboard?tab=bookings&clientId=${userData.id}`);
//     }else{
//       toast.error('Failed to submit booking details.');
//     }

//     console.log('🎯 Booking Details:', bookingDetails);
//     setIsBooking(true);
    
//     setTimeout(() => {
//       toast.success(
//         requiresHomeService 
//           ? 'Booking confirmed! Home service fee will be confirmed by the provider.' 
//           : 'Booking confirmed successfully!'
//       );
//       setIsBooking(false);
      
//       // Reset form
//       setSelectedServices(new Set());
//       setSelectedDate('');
//       setSelectedTime('');
//       setTotalAmount(0);
//       setRequiresHomeService(false);
//       setAppliedCoupon(null);
//     }, 2000);
//   };

//   // Home Service Info Modal
//   const HomeServiceInfoModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-md w-full shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
//               <Home className="text-purple-600 dark:text-purple-400" size={24} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">Home Service Information</h3>
//           </div>
//           <button 
//             onClick={() => setShowHomeServiceInfo(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={20} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6">
//           <div className="space-y-4 text-sm">
//             <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
//               <CreditCard className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="font-medium text-gray-700 dark:text-gray-300">
//                 Fixed service charge: <strong className="text-purple-600 dark:text-purple-400">75 SAR</strong>
//               </span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <User className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">Professional service at your location</span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <Shield className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">All equipment provided</span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <Clock className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">Flexible timing based on availability</span>
//             </div>
//           </div>
//           <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
//             <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
//               💡 The home service fee is fixed at 75 SAR regardless of your location.
//             </p>
//           </div>
//         </div>
//         <div className="flex justify-end p-6 border-t dark:border-gray-700">
//           <button
//             onClick={() => setShowHomeServiceInfo(false)}
//             className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
//           >
//             Understand
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   // Rewards/Coupons Modal
//   const RewardsModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
//               <Tag className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Available Offers & Coupons</h3>
//           </div>
//           <button 
//             onClick={() => setShowRewards(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6 overflow-y-auto max-h-[60vh]">
//           <div className="space-y-4">
//             {data.serviceProviderRewards?.filter(reward => reward.isActive).map((reward, index) => (
//               <div key={reward.id} className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl border-2 border-purple-200 dark:border-purple-800 shadow-lg">
//                 <div className="flex justify-between items-start mb-4">
//                   <div className="flex items-center space-x-4">
//                     <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
//                       <Tag className="text-white" size={24} />
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-lg text-gray-800 dark:text-white">{reward.title}</h4>
//                       <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{reward.description}</p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => copyCouponCode(reward.title)}
//                     className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
//                   >
//                     {copiedCoupon === reward.title ? (
//                       <CheckCircle size={18} />
//                     ) : (
//                       <Copy size={18} />
//                     )}
//                     <span className="font-semibold">{copiedCoupon === reward.title ? 'Copied!' : 'Copy'}</span>
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div className="flex items-center space-x-2">
//                     <Zap size={18} className="text-green-500" />
//                     <span className="font-semibold text-gray-700 dark:text-gray-300">
//                       {reward.discountValue}{reward.discountType === 'SAR' ? ' SAR' : '%'} OFF
//                     </span>
//                   </div>
                  
//                   {reward.minBookingAmount && (
//                     <div className="flex items-center space-x-2">
//                       <Shield size={18} className="text-blue-500" />
//                       <span className="text-gray-600 dark:text-gray-400">
//                         Min: {reward.minBookingAmount} SAR
//                       </span>
//                     </div>
//                   )}
                  
//                   {reward.rewardType && (
//                     <div className="flex items-center space-x-2">
//                       <Sparkles size={18} className="text-yellow-500" />
//                       <span className="text-gray-600 dark:text-gray-400 capitalize">
//                         {reward.rewardType.toLowerCase()}
//                       </span>
//                     </div>
//                   )}
                  
//                   {reward.endDate && (
//                     <div className="flex items-center space-x-2">
//                       <Calendar size={18} className="text-red-500" />
//                       <span className="text-gray-600 dark:text-gray-400">
//                         Valid until {new Date(reward.endDate).toLocaleDateString()}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
            
//             {(!data.serviceProviderRewards || data.serviceProviderRewards.filter(reward => reward.isActive).length === 0) && (
//               <div className="text-center py-12">
//                 <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
//                   <Tag size={32} className="text-gray-400" />
//                 </div>
//                 <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No active offers available at the moment.</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Gallery modal
//   const GalleryModal = () => (
//     <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex flex-col shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700 flex-shrink-0">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
//               <ImageIcon className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Gallery</h3>
//           </div>
//           <button 
//             onClick={() => setGalleryOpen(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
        
//         <div className="flex-1 flex items-center justify-center p-4 relative min-h-0">
//           <div className="relative max-w-full max-h-full flex items-center justify-center">
//             <img 
//               src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.portfolio.gallery[currentImageIndex].image_url}`}
//               alt="Gallery"
//               className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
//             />
            
//             {data.portfolio.gallery.length > 1 && (
//               <>
//                 <button 
//                   onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : data.portfolio.gallery.length - 1)}
//                   className="absolute left-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-2xl hover:scale-110 transition-all duration-200 z-10 border border-white/20"
//                 >
//                   <ChevronLeft size={28} className="text-gray-800 dark:text-white" />
//                 </button>
//                 <button 
//                   onClick={() => setCurrentImageIndex(prev => prev < data.portfolio.gallery.length - 1 ? prev + 1 : 0)}
//                   className="absolute right-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-2xl hover:scale-110 transition-all duration-200 z-10 border border-white/20"
//                 >
//                   <ChevronRight size={28} className="text-gray-800 dark:text-white" />
//                 </button>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="flex justify-center items-center p-6 border-t dark:border-gray-700 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50">
//           <span className="text-lg font-semibold text-gray-800 dark:text-white bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full border border-white/20">
//             {currentImageIndex + 1} of {data.portfolio.gallery.length}
//           </span>
//         </div>

//         {data.portfolio.gallery.length > 1 && (
//           <div className="p-6 border-t dark:border-gray-700 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50">
//             <div className="flex space-x-3 overflow-x-auto pb-2 justify-center">
//               {data.portfolio.gallery.map((image, index) => (
//                 <img
//                   key={index}
//                   src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`}
//                   alt={`Thumbnail ${index + 1}`}
//                   onClick={() => setCurrentImageIndex(index)}
//                   className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all duration-200 flex-shrink-0 ${
//                     currentImageIndex === index 
//                       ? 'border-purple-500 scale-110 shadow-lg' 
//                       : 'border-transparent hover:border-purple-300 opacity-70 hover:opacity-100'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );

//   // Awards modal
//   const AwardsModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
//               <Award className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Awards & Certifications</h3>
//           </div>
//           <button 
//             onClick={() => setAwardsOpen(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6 overflow-y-auto max-h-[60vh]">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {data.portfolio.awards.map((award, index) => (
//               <div key={index} className="flex items-start space-x-4 p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 shadow-lg">
//                 <div className="flex-shrink-0">
//                   <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
//                     <Award className="text-white" size={28} />
//                   </div>
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
//                     {award.title}
//                   </h4>
//                   <div className="flex items-center space-x-4">
//                     <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 capitalize border border-purple-200 dark:border-purple-700">
//                       {award.file_type}
//                     </span>
//                     <a 
//                       href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
//                     >
//                       <Download size={16} />
//                       <span>Download</span>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (isLoading) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
//           <h2 className={`text-xl font-semibold ${colors.text.primary}`}>Loading...</h2>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//         <div className="text-center">
//           <h2 className={`text-2xl font-bold ${colors.text.primary} mb-2`}>Service Provider Not Found</h2>
//           <p className={colors.text.secondary}>The business you're looking for is not available.</p>
//         </div>
//       </div>
//     );
//   }

//   const subtotal = calculateSubtotal();
//   const discount = calculateDiscount();

//   return (
//     <div className={`min-h-screen mt-16 bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} py-8 px-4 sm:px-6 lg:px-8`}>
//       {/* Header Section */}
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden mb-8 border border-white/20">
//           <div className="p-8">
//             <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
//               {/* Profile Image */}
//               <div className="flex-shrink-0">
//                 <div className="relative">
//                   <img 
//                     src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.basicInfo.profile_picture}`}
//                     alt={data.basicInfo.business_name}
//                     className="w-32 h-32 rounded-2xl object-cover border-4 border-purple-200 dark:border-gray-600 shadow-2xl"
//                   />
//                   {data.basicInfo.is_verified && (
//                     <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-1 shadow-2xl border-2 border-white dark:border-gray-800">
//                       <Check size={16} className="text-white" />
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               {/* Business Info */}
//               <div className="flex-1">
//                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
//                   <div>
//                     <h1 className={`text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2`}>
//                       {data.basicInfo.business_name}
//                     </h1>
//                     <p className={`text-xl ${colors.text.secondary} mb-4`}>
//                       {data.basicInfo.tagline}
//                     </p>
//                   </div>
//                   <div className="flex flex-wrap gap-3">
//                     {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
//                       <button
//                         onClick={() => setShowRewards(true)}
//                         className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                       >
//                         <Tag size={18} />
//                         <span>View Offers</span>
//                       </button>
//                     )}
//                   </div>
//                 </div>
                
//                 {/* Contact & Location */}
//                 <div className="flex flex-wrap gap-6 mt-6">
//                   <div className="flex items-center space-x-3">
//                     <MapPin size={20} className="text-purple-500" />
//                     <span className={`${colors.text.secondary} font-medium`}>
//                       {data.basicInfo.city}, {data.basicInfo.country}
//                     </span>
//                   </div>
//                   {data.basicInfo.email && (
//                     <div className="flex items-center space-x-3">
//                       <Mail size={20} className="text-purple-500" />
//                       <span className={`${colors.text.secondary} font-medium`}>
//                         {data.basicInfo.email}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Portfolio Actions */}
//                 <div className="flex flex-wrap gap-4 mt-6">
//                   {data.portfolio.gallery.length > 0 && (
//                     <button
//                       onClick={() => setGalleryOpen(true)}
//                       className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                     >
//                       <ImageIcon size={20} />
//                       <span>View Gallery ({data.portfolio.gallery.length})</span>
//                     </button>
//                   )}
//                   {data.portfolio.awards.length > 0 && (
//                     <button
//                       onClick={() => setAwardsOpen(true)}
//                       className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                     >
//                       <Award size={20} />
//                       <span>Awards ({data.portfolio.awards.length})</span>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//           {/* Services Selection */}
//           <div className="xl:col-span-2 space-y-8">
//             {/* Service Tabs */}
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20">
//               <div className="border-b dark:border-gray-700">
//                 <div className="flex">
//                   <button
//                     onClick={() => setActiveTab('standard')}
//                     className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
//                       activeTab === 'standard'
//                         ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
//                         : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     Standard Services
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('custom')}
//                     className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
//                       activeTab === 'custom'
//                         ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
//                         : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     Custom Services
//                   </button>
//                 </div>
//               </div>

//               <div className="p-6 max-h-[600px] overflow-y-auto">
//                 {getAllServices()
//                   .filter(service => 
//                     (activeTab === 'standard' && service.type === 'standard') ||
//                     (activeTab === 'custom' && service.type === 'custom')
//                   )
//                   .map((service) => (
//                     <div key={service.id} className="mb-6 last:mb-0">
//                       <button
//                         onClick={() => setOpenAccordion(openAccordion === service.id ? null : service.id)}
//                         className="flex justify-between items-center w-full p-6 bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-700 dark:to-purple-900/20 rounded-2xl hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/30 dark:hover:to-pink-900/20 transition-all duration-200 shadow-sm hover:shadow-md border border-white/20"
//                       >
//                         <div className="text-left">
//                           <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-2">
//                             {service.name}
//                           </h3>
//                           <p className="text-lg font-semibold text-purple-600 dark:text-pink-400">
//                             Starting from {service.amount} SAR
//                           </p>
//                         </div>
//                         <div className="flex items-center space-x-3">
//                           <span className="text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-600/50 px-2 py-1 rounded-full">
//                             {service.subcategories.length} options
//                           </span>
//                           {openAccordion === service.id ? 
//                             <ChevronUp size={24} className="text-purple-600 dark:text-pink-400" /> : 
//                             <ChevronDown size={24} className="text-purple-600 dark:text-pink-400" />
//                           }
//                         </div>
//                       </button>
                      
//                       {openAccordion === service.id && (
//                         <div className="mt-4 space-y-3">
//                           {service.subcategories.map((subcategory) => (
//                             <div
//                               key={subcategory.id}
//                               onClick={() => toggleService(subcategory.id, subcategory.amount)}
//                               className={`flex justify-between items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 transform hover:scale-[1.02] ${
//                                 selectedServices.has(subcategory.id)
//                                   ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 shadow-md'
//                                   : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700'
//                               }`}
//                             >
//                               <div className="flex items-center space-x-4">
//                                 <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
//                                   selectedServices.has(subcategory.id)
//                                     ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500'
//                                     : 'border-gray-300 dark:border-gray-500'
//                                 }`}>
//                                   {selectedServices.has(subcategory.id) && (
//                                     <Check size={16} className="text-white" />
//                                   )}
//                                 </div>
//                                 <div>
//                                   <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
//                                     {subcategory.name}
//                                   </h4>
//                                 </div>
//                               </div>
//                               <span className="font-bold text-xl text-purple-600 dark:text-pink-400">
//                                 {subcategory.amount} SAR
//                               </span>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ))}
                
//                 {getAllServices().filter(service => 
//                   (activeTab === 'standard' && service.type === 'standard') ||
//                   (activeTab === 'custom' && service.type === 'custom')
//                 ).length === 0 && (
//                   <div className="text-center py-12">
//                     <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
//                       <Info size={32} className="text-gray-400" />
//                     </div>
//                     <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
//                       No {activeTab} services available at the moment.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Home Service Option */}
//             {data.basicInfo.home_services && (
//               <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
//                 <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Home Service Option</h2>
//                 <div className="space-y-4">
//                   <div className="flex items-center justify-between p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
//                     <div className="flex items-center space-x-4">
//                       <div className="flex-shrink-0">
//                         <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
//                           <Home className="text-white" size={28} />
//                         </div>
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
//                           Require Home Service?
//                         </h3>
//                         <p className="text-gray-600 dark:text-gray-400 mt-1">
//                           Professional service at your location - 75 SAR
//                         </p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => setShowHomeServiceInfo(true)}
//                       className="p-3 text-gray-400 hover:text-purple-600 dark:hover:text-pink-400 transition-colors duration-200 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-xl"
//                       title="Learn more about home service"
//                     >
//                       <Info size={20} />
//                     </button>
//                   </div>

//                   <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl border border-gray-200 dark:border-gray-600">
//                     <div>
//                       <h4 className="font-medium text-gray-800 dark:text-white">
//                         Home Service
//                       </h4>
//                       <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Fixed fee: 75 SAR
//                       </p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={requiresHomeService}
//                         onChange={(e) => setRequiresHomeService(e.target.checked)}
//                         className="sr-only peer"
//                       />
//                       <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-pink-600"></div>
//                     </label>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Availability Calendar */}
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
//               <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Select Date & Time</h2>
              
//               {/* Date Selection */}
//               <div className="mb-8">
//                 <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                   📅 Select Date
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="date"
//                     value={selectedDate}
//                     onChange={(e) => handleDateChange(e.target.value)}
//                     min={getMinDate()}
//                     max={getMaxDate()}
//                     className="w-full px-4 py-3 text-lg border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
//                   />
//                   <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
//                 </div>
                
//                 {/* Date Information */}
//                 <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
//                   <p>• Available dates start from 3 days in advance</p>
//                   <p>• Only dates where the provider is available are selectable</p>
//                   {selectedDate && !isDateAvailable(selectedDate) && (
//                     <p className="text-red-500 font-medium bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">
//                       ⚠️ The provider is not available on this day. Please choose another date.
//                     </p>
//                   )}
//                   {selectedDate && isDateAvailable(selectedDate) && (
//                     <p className="text-green-500 font-medium bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg border border-green-200 dark:border-green-800">
//                       ✅ This date is available! Now select a time slot below.
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* Time Selection */}
//               {selectedDate && isDateAvailable(selectedDate) && (
//                 <div>
//                   <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                     🕒 Select Time Slot
//                   </label>
//                   {availableTimes.length > 0 ? (
//                     <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
//                       {availableTimes.map((timeSlot) => (
//                         <button
//                           key={timeSlot.time24}
//                           onClick={() => setSelectedTime(timeSlot.time24)}
//                           className={`p-4 text-center rounded-xl border-2 transition-all duration-200 transform hover:scale-105 font-medium ${
//                             selectedTime === timeSlot.time24
//                               ? 'border-purple-500 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
//                               : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-sm hover:shadow-md'
//                           }`}
//                         >
//                           {timeSlot.timeAMPM}
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <div className="text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
//                       <Clock size={48} className="text-gray-400 mx-auto mb-4" />
//                       <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
//                         No time slots available for this date.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Booking Summary */}
//           <div className="space-y-8">
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sticky top-8 border border-white/20">
//               <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Booking Summary</h2>
              
//               {/* Coupon Section */}
//               <div className="mb-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Apply Coupon</h3>
//                   {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
//                     <button
//                       onClick={() => setShowRewards(true)}
//                       className="text-sm text-purple-600 dark:text-pink-400 hover:underline font-medium"
//                     >
//                       View all offers
//                     </button>
//                   )}
//                 </div>
                
//                 {appliedCoupon ? (
//                   <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
//                     <div className="flex justify-between items-center">
//                       <div className="flex items-center space-x-3">
//                         <CheckCircle className="text-green-500" size={20} />
//                         <div>
//                           <p className="font-semibold text-green-800 dark:text-green-200">{appliedCoupon.title}</p>
//                           <p className="text-sm text-green-600 dark:text-green-400">
//                             {appliedCoupon.discountValue}{appliedCoupon.discountType === 'SAR' ? ' SAR' : '%'} off
//                           </p>
//                         </div>
//                       </div>
//                       <button
//                         onClick={removeCoupon}
//                         className="text-red-500 hover:text-red-700 transition-colors duration-200 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
//                       >
//                         <X size={20} />
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="flex space-x-2">
//                     <input
//                       type="text"
//                       value={couponInput}
//                       onChange={(e) => setCouponInput(e.target.value)}
//                       placeholder="Enter coupon code"
//                       className="flex-1 px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
//                     />
//                     <button
//                       onClick={applyCoupon}
//                       disabled={!couponInput.trim() || isApplyingCoupon}
//                       className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:shadow-none"
//                     >
//                       {isApplyingCoupon ? '...' : 'Apply'}
//                     </button>
//                   </div>
//                 )}
//               </div>
              
//               {/* Selected Services */}
//               <div className="space-y-4 mb-6">
//                 <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Selected Services:</h3>
//                 {Array.from(selectedServices).map(serviceId => {
//                   const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//                   return service ? (
//                     <div key={service.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
//                       <span className="text-gray-600 dark:text-gray-400 font-medium">{service.name}</span>
//                       <span className="font-bold text-purple-600 dark:text-pink-400">
//                         {service.amount} SAR
//                       </span>
//                     </div>
//                   ) : null;
//                 })}
//                 {selectedServices.size === 0 && (
//                   <div className="text-center py-6 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
//                     <p className="text-gray-500 dark:text-gray-400 font-medium">No services selected</p>
//                   </div>
//                 )}
//               </div>

//               {/* Home Service Fee */}
//               {requiresHomeService && (
//                 <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
//                   <div className="flex justify-between items-center">
//                     <div className="flex items-center space-x-2">
//                       <Home size={18} className="text-purple-600 dark:text-pink-400" />
//                       <span className="font-medium text-gray-700 dark:text-gray-300">Home Service Fee</span>
//                     </div>
//                     <span className="font-bold text-purple-600 dark:text-pink-400">75 SAR</span>
//                   </div>
//                 </div>
//               )}

//               {/* Date & Time */}
//               {(selectedDate || selectedTime) && (
//                 <div className="space-y-3 mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
//                   <div className="flex items-center space-x-3">
//                     <Calendar size={20} className="text-purple-500" />
//                     <span className="text-gray-700 dark:text-gray-300 font-medium">
//                       {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', {
//                         weekday: 'long',
//                         year: 'numeric',
//                         month: 'long',
//                         day: 'numeric'
//                       })}
//                     </span>
//                   </div>
//                   {selectedTime && (
//                     <div className="flex items-center space-x-3">
//                       <Clock size={20} className="text-purple-500" />
//                       <span className="text-gray-700 dark:text-gray-300 font-medium">
//                         {formatTimeToAMPM(selectedTime)}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Price Breakdown */}
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between text-lg">
//                   <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
//                   <span className="font-semibold text-gray-800 dark:text-white">{subtotal} SAR</span>
//                 </div>
                
//                 {appliedCoupon && discount > 0 && (
//                   <div className="flex justify-between text-lg">
//                     <span className="text-green-600 dark:text-green-400">Discount:</span>
//                     <span className="font-semibold text-green-600 dark:text-green-400">-{discount} SAR</span>
//                   </div>
//                 )}
                
//                 <div className="border-t dark:border-gray-600 pt-3">
//                   <div className="flex justify-between items-center text-2xl font-bold">
//                     <span className="text-gray-800 dark:text-white">Total Amount:</span>
//                     <span className="text-purple-600 dark:text-pink-400">{totalAmount} SAR</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Book Button */}
//               <button
//                 onClick={handleBooking}
//                 disabled={isBooking || selectedServices.size === 0 || !selectedDate || !selectedTime || !isDateAvailable(selectedDate)}
//                 className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-2xl hover:shadow-3xl text-lg"
//               >
//                 {isBooking ? (
//                   <div className="flex items-center justify-center space-x-3">
//                     <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
//                     <span>Processing Booking...</span>
//                   </div>
//                 ) : (
//                   <span>Book Appointment</span>
//                 )}
//               </button>

//               {/* Requirements */}
//               <div className="mt-4 text-center">
//                 <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
//                   {selectedServices.size === 0 && (
//                     <p>📍 Select at least one service</p>
//                   )}
//                   {selectedServices.size > 0 && !selectedDate && (
//                     <p>📅 Choose a date</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && !isDateAvailable(selectedDate) && (
//                     <p>❌ Date not available</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && !selectedTime && (
//                     <p>🕒 Pick a time slot</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && selectedTime && (
//                     <p className="text-green-600 dark:text-green-400 font-semibold">✅ Ready to book!</p>
//                   )}
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Modals */}
//       {showHomeServiceInfo && <HomeServiceInfoModal />}
//       {showRewards && <RewardsModal />}
//       {isGalleryOpen && <GalleryModal />}
//       {isAwardsOpen && <AwardsModal />}
//     </div>
//   );
// };

// export default BookingPage;





// import React, { useState, useEffect, useContext } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { 
//   ChevronDown, 
//   ChevronUp, 
//   MapPin, 
//   Mail, 
//   MessageCircle,
//   Calendar,
//   Clock,
//   X,
//   Award,
//   Image as ImageIcon,
//   Check,
//   Star,
//   Download,
//   Home,
//   Info,
//   ChevronLeft,
//   ChevronRight,
//   Tag,
//   Copy,
//   CheckCircle,
//   Zap,
//   Shield,
//   Sparkles,
//   Phone,
//   User,
//   CreditCard,
//   Users
// } from 'lucide-react';
// import colors from '../utilities/theme';
// import servicesList from '../serviceprovider/servicesList.json';
// import { AppContext } from '../context/AppContext';

// const BookingPage = () => {
//   const { userData } = useContext(AppContext);
//   const { business_name } = useParams();
//   const [data, setData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const navigate = useNavigate();

//   // Booking state
//   const [selectedServices, setSelectedServices] = useState(new Set());
//   const [selectedDate, setSelectedDate] = useState('');
//   const [selectedTime, setSelectedTime] = useState('');
//   const [availableTimes, setAvailableTimes] = useState([]);
//   const [totalAmount, setTotalAmount] = useState(0);
//   const [isBooking, setIsBooking] = useState(false);
//   const [requiresHomeService, setRequiresHomeService] = useState(false);
//   const [homeServiceFee, setHomeServiceFee] = useState(75);
//   const [showHomeServiceInfo, setShowHomeServiceInfo] = useState(false);
  
//   // Coupon state
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [couponInput, setCouponInput] = useState('');
//   const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
//   const [copiedCoupon, setCopiedCoupon] = useState(null);
  
//   // UI State
//   const [openAccordion, setOpenAccordion] = useState(null);
//   const [isGalleryOpen, setGalleryOpen] = useState(false);
//   const [isAwardsOpen, setAwardsOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState('standard');
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [showRewards, setShowRewards] = useState(false);

//   useEffect(() => {
//     const getServiceProviderBookingData = async () => {
//       setIsLoading(true);
//       try {
//         const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/${business_name}`);
//         console.log("API Response:", response.data);

//         if (response.data.success) {
//           setData(response.data.data);
//           console.log("Time slots data:", response.data.data.timeSlots);
//         } else {
//           toast.error("Could not fetch provider data.");
//         }
//       } catch (error) {
//         console.error("API Error:", error);
//         toast.error("Something went wrong.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     getServiceProviderBookingData();
//   }, [business_name]);

//   // Get all available services (standard + custom) with proper amounts
//   const getAllServices = () => {
//     if (!data) return [];
    
//     const standardServices = data.standardServices?.services?.map(service => {
//       const serviceFromList = servicesList.find(s => s.id === service.id);
//       const subcategoryIds = data.standardServices?.subcategories?.map(sub => sub.subcategory_id) || [];
      
//       const subcategories = (serviceFromList?.sub || []).map(sub => {
//         const isOffered = subcategoryIds.includes(sub.id);
//         const amount = isOffered ? (service.amount || 0) : 0;
        
//         return {
//           id: sub.id,
//           name: sub.name,
//           amount: amount,
//           isOffered: isOffered
//         };
//       }).filter(sub => sub.isOffered);

//       return {
//         ...service,
//         type: 'standard',
//         subcategories: subcategories
//       };
//     }).filter(service => service.subcategories.length > 0) || [];

//     const customServices = data.customServices?.map(service => ({
//       ...service,
//       type: 'custom',
//       subcategories: service.subcategories.map(sub => ({
//         ...sub,
//         isOffered: true
//       }))
//     })) || [];

//     return [...standardServices, ...customServices];
//   };

//   // Calculate total amount with coupon discount
//   useEffect(() => {
//     let total = 0;
//     selectedServices.forEach(serviceId => {
//       const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//       if (service) {
//         total += service.amount || 0;
//       }
//     });
    
//     if (requiresHomeService) {
//       total += homeServiceFee;
//     }
    
//     // Apply coupon discount if applicable
//     if (appliedCoupon && total >= (appliedCoupon.minBookingAmount || 0)) {
//       if (appliedCoupon.discountType === 'SAR') {
//         total -= appliedCoupon.discountValue;
//       } else if (appliedCoupon.discountType === 'PERCENTAGE') {
//         total -= (total * appliedCoupon.discountValue) / 100;
//       }
//       total = Math.max(total, 0);
//     }
    
//     setTotalAmount(total);
//   }, [selectedServices, requiresHomeService, homeServiceFee, appliedCoupon]);

//   // Get minimum available date (3 days from today)
//   const getMinDate = () => {
//     const minDate = new Date();
//     minDate.setDate(minDate.getDate() + 3);
//     return minDate.toISOString().split('T')[0];
//   };

//   // Get maximum available date (30 days from today)
//   const getMaxDate = () => {
//     const maxDate = new Date();
//     maxDate.setDate(maxDate.getDate() + 30);
//     return maxDate.toISOString().split('T')[0];
//   };

//   // NEW: Check if a date is available based on provider's time slots
//   const isDateAvailable = (dateString) => {
//     const date = new Date(dateString);
//     const dayName = date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    
//     // Check if there are any active and available time slots for this day
//     const hasAvailableSlots = data?.timeSlots?.some(slot => 
//       slot.day === dayName && 
//       slot.is_active && 
//       !slot.is_blocked && 
//       slot.available_slots > 0
//     );
    
//     return hasAvailableSlots;
//   };

//   // Convert 24-hour format to AM/PM format
//   const formatTimeToAMPM = (time24) => {
//     const [hours, minutes] = time24.split(':').map(Number);
//     const period = hours >= 12 ? 'PM' : 'AM';
//     const hours12 = hours % 12 || 12;
//     return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
//   };

//   // NEW: Generate time slots based on actual time slots from database
//   const generateTimeSlots = () => {
//     if (!selectedDate || !data?.timeSlots) return [];
    
//     const selectedDay = new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
    
//     // Filter available time slots for the selected day
//     const availableSlots = data.timeSlots.filter(slot => 
//       slot.day === selectedDay && 
//       slot.is_active && 
//       !slot.is_blocked && 
//       slot.available_slots > 0
//     );
    
//     // Convert to the required format for the UI
//     const slots = availableSlots.map(slot => ({
//       time24: slot.start_time,
//       timeAMPM: formatTimeToAMPM(slot.start_time),
//       slotId: slot.id,
//       available_slots: slot.available_slots,
//       max_customers: slot.max_customers,
//       end_time: slot.end_time
//     }));
    
//     console.log("Generated time slots:", slots);
//     return slots;
//   };

//   // Update available times when date changes
//   useEffect(() => {
//     if (selectedDate && isDateAvailable(selectedDate)) {
//       const times = generateTimeSlots();
//       setAvailableTimes(times);
//       setSelectedTime('');
//     } else {
//       setAvailableTimes([]);
//       setSelectedTime('');
//     }
//   }, [selectedDate, data]);

//   // Handle date change
//   const handleDateChange = (dateString) => {
//     setSelectedDate(dateString);
//     if (!isDateAvailable(dateString)) {
//       toast.error('Selected date is not available. Please choose another date.');
//     }
//   };

//   // Toggle service selection
//   const toggleService = (serviceId, amount) => {
//     const newSelectedServices = new Set(selectedServices);
//     if (newSelectedServices.has(serviceId)) {
//       newSelectedServices.delete(serviceId);
//     } else {
//       newSelectedServices.add(serviceId);
//     }
//     setSelectedServices(newSelectedServices);
//   };

//   // Coupon functions
//   const copyCouponCode = (couponCode) => {
//     navigator.clipboard.writeText(couponCode);
//     setCopiedCoupon(couponCode);
//     toast.success(`Copied: ${couponCode}`);
//     setTimeout(() => setCopiedCoupon(null), 2000);
//   };

//   const applyCoupon = () => {
//     setIsApplyingCoupon(true);
    
//     const coupon = data.serviceProviderRewards?.find(
//       reward => reward.title.toUpperCase() === couponInput.toUpperCase().trim() && reward.isActive
//     );

//     setTimeout(() => {
//       if (coupon) {
//         const currentTotal = calculateSubtotal();
//         if (coupon.minBookingAmount && currentTotal < coupon.minBookingAmount) {
//           toast.error(`Minimum booking amount ${coupon.minBookingAmount} SAR required`);
//         } else {
//           setAppliedCoupon(coupon);
//           toast.success(`Coupon applied! ${coupon.discountValue}${coupon.discountType === 'SAR' ? ' SAR' : '%'} off`);
//         }
//       } else {
//         toast.error('Invalid or expired coupon code');
//       }
//       setIsApplyingCoupon(false);
//       setCouponInput('');
//     }, 1000);
//   };

//   const removeCoupon = () => {
//     setAppliedCoupon(null);
//     toast.info('Coupon removed');
//   };

//   const calculateSubtotal = () => {
//     let subtotal = 0;
//     selectedServices.forEach(serviceId => {
//       const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//       if (service) {
//         subtotal += service.amount || 0;
//       }
//     });
//     if (requiresHomeService) {
//       subtotal += homeServiceFee;
//     }
//     return subtotal;
//   };

//   const calculateDiscount = () => {
//     if (!appliedCoupon) return 0;
    
//     const subtotal = calculateSubtotal();
//     if (subtotal < (appliedCoupon.minBookingAmount || 0)) return 0;
    
//     if (appliedCoupon.discountType === 'SAR') {
//       return appliedCoupon.discountValue;
//     } else if (appliedCoupon.discountType === 'PERCENTAGE') {
//       return (subtotal * appliedCoupon.discountValue) / 100;
//     }
//     return 0;
//   };

//   // NEW: Check slot availability before booking
//   const checkSlotAvailability = async () => {
//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${data.basicInfo.id}/check-availability`,
//         {
//           date: selectedDate,
//           time: selectedTime
//         }
//       );
      
//       return response.data;
//     } catch (error) {
//       console.error("Error checking slot availability:", error);
//       return { available: false, reason: 'Error checking availability' };
//     }
//   };

//   // Handle booking submission
//   const handleBooking = async () => {
//     if (!selectedDate || !selectedTime || selectedServices.size === 0) {
//       toast.error('Please select services, date, and time');
//       return;
//     }

//     if (!isDateAvailable(selectedDate)) {
//       toast.error('Selected date is not available. Please choose another date.');
//       return;
//     }

//     // NEW: Check slot availability before proceeding
//     const availabilityCheck = await checkSlotAvailability();
//     if (!availabilityCheck.available) {
//       toast.error(`Slot not available: ${availabilityCheck.reason}`);
//       return;
//     }

//     const bookingDetails = {
//       bookingServices: Array.from(selectedServices).map(serviceId => {
//         const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//         return service;
//       }),
//       date: selectedDate,
//       time: selectedTime,
//       requiresHomeService: requiresHomeService,
//       homeServiceFee: requiresHomeService ? homeServiceFee : 0,
//       totalAmount: totalAmount,
//       appliedCoupon: appliedCoupon,
//       discount: calculateDiscount(),
//       provider: data.basicInfo.business_name,
//       currency: 'SAR',
//       clientId: userData ? userData.id : null,
//       serviceProviderId: data.basicInfo.id
//     };
    
//     console.log("Submitting Booking Details:", bookingDetails);
    
//     try {
//       const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/booking/booking-details`, bookingDetails);
      
//       if(response.data.success){
//         toast.success('Booking confirmed successfully!');
//         console.log('Booking Details Submitted:', response.data.data);
//         navigate(`/user-dashboard?tab=bookings&clientId=${userData.id}`);
//       } else {
//         toast.error('Failed to submit booking details.');
//       }
//     } catch (error) {
//       console.error('Booking submission error:', error);
//       toast.error('Failed to submit booking. Please try again.');
//     }

//     setIsBooking(true);
    
//     setTimeout(() => {
//       setIsBooking(false);
//     }, 2000);
//   };

//   // Home Service Info Modal
//   const HomeServiceInfoModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-md w-full shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
//               <Home className="text-purple-600 dark:text-purple-400" size={24} />
//             </div>
//             <h3 className="text-xl font-bold text-gray-800 dark:text-white">Home Service Information</h3>
//           </div>
//           <button 
//             onClick={() => setShowHomeServiceInfo(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={20} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6">
//           <div className="space-y-4 text-sm">
//             <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
//               <CreditCard className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="font-medium text-gray-700 dark:text-gray-300">
//                 Fixed service charge: <strong className="text-purple-600 dark:text-purple-400">75 SAR</strong>
//               </span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <User className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">Professional service at your location</span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <Shield className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">All equipment provided</span>
//             </div>
//             <div className="flex items-center space-x-3 p-3">
//               <Clock className="text-purple-600 dark:text-purple-400" size={18} />
//               <span className="text-gray-600 dark:text-gray-400">Flexible timing based on availability</span>
//             </div>
//           </div>
//           <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
//             <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
//               💡 The home service fee is fixed at 75 SAR regardless of your location.
//             </p>
//           </div>
//         </div>
//         <div className="flex justify-end p-6 border-t dark:border-gray-700">
//           <button
//             onClick={() => setShowHomeServiceInfo(false)}
//             className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
//           >
//             Understand
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   // Rewards/Coupons Modal
//   const RewardsModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
//               <Tag className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Available Offers & Coupons</h3>
//           </div>
//           <button 
//             onClick={() => setShowRewards(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6 overflow-y-auto max-h-[60vh]">
//           <div className="space-y-4">
//             {data.serviceProviderRewards?.filter(reward => reward.isActive).map((reward, index) => (
//               <div key={reward.id} className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl border-2 border-purple-200 dark:border-purple-800 shadow-lg">
//                 <div className="flex justify-between items-start mb-4">
//                   <div className="flex items-center space-x-4">
//                     <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
//                       <Tag className="text-white" size={24} />
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-lg text-gray-800 dark:text-white">{reward.title}</h4>
//                       <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{reward.description}</p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => copyCouponCode(reward.title)}
//                     className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
//                   >
//                     {copiedCoupon === reward.title ? (
//                       <CheckCircle size={18} />
//                     ) : (
//                       <Copy size={18} />
//                     )}
//                     <span className="font-semibold">{copiedCoupon === reward.title ? 'Copied!' : 'Copy'}</span>
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div className="flex items-center space-x-2">
//                     <Zap size={18} className="text-green-500" />
//                     <span className="font-semibold text-gray-700 dark:text-gray-300">
//                       {reward.discountValue}{reward.discountType === 'SAR' ? ' SAR' : '%'} OFF
//                     </span>
//                   </div>
                  
//                   {reward.minBookingAmount && (
//                     <div className="flex items-center space-x-2">
//                       <Shield size={18} className="text-blue-500" />
//                       <span className="text-gray-600 dark:text-gray-400">
//                         Min: {reward.minBookingAmount} SAR
//                       </span>
//                     </div>
//                   )}
                  
//                   {reward.rewardType && (
//                     <div className="flex items-center space-x-2">
//                       <Sparkles size={18} className="text-yellow-500" />
//                       <span className="text-gray-600 dark:text-gray-400 capitalize">
//                         {reward.rewardType.toLowerCase()}
//                       </span>
//                     </div>
//                   )}
                  
//                   {reward.endDate && (
//                     <div className="flex items-center space-x-2">
//                       <Calendar size={18} className="text-red-500" />
//                       <span className="text-gray-600 dark:text-gray-400">
//                         Valid until {new Date(reward.endDate).toLocaleDateString()}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
            
//             {(!data.serviceProviderRewards || data.serviceProviderRewards.filter(reward => reward.isActive).length === 0) && (
//               <div className="text-center py-12">
//                 <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
//                   <Tag size={32} className="text-gray-400" />
//                 </div>
//                 <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No active offers available at the moment.</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Gallery modal
//   const GalleryModal = () => (
//     <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex flex-col shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700 flex-shrink-0">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
//               <ImageIcon className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Gallery</h3>
//           </div>
//           <button 
//             onClick={() => setGalleryOpen(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
        
//         <div className="flex-1 flex items-center justify-center p-4 relative min-h-0">
//           <div className="relative max-w-full max-h-full flex items-center justify-center">
//             <img 
//               src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.portfolio.gallery[currentImageIndex].image_url}`}
//               alt="Gallery"
//               className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
//             />
            
//             {data.portfolio.gallery.length > 1 && (
//               <>
//                 <button 
//                   onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : data.portfolio.gallery.length - 1)}
//                   className="absolute left-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-2xl hover:scale-110 transition-all duration-200 z-10 border border-white/20"
//                 >
//                   <ChevronLeft size={28} className="text-gray-800 dark:text-white" />
//                 </button>
//                 <button 
//                   onClick={() => setCurrentImageIndex(prev => prev < data.portfolio.gallery.length - 1 ? prev + 1 : 0)}
//                   className="absolute right-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-2xl hover:scale-110 transition-all duration-200 z-10 border border-white/20"
//                 >
//                   <ChevronRight size={28} className="text-gray-800 dark:text-white" />
//                 </button>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="flex justify-center items-center p-6 border-t dark:border-gray-700 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50">
//           <span className="text-lg font-semibold text-gray-800 dark:text-white bg-white/80 dark:bg-gray-800/80 px-4 py-2 rounded-full border border-white/20">
//             {currentImageIndex + 1} of {data.portfolio.gallery.length}
//           </span>
//         </div>

//         {data.portfolio.gallery.length > 1 && (
//           <div className="p-6 border-t dark:border-gray-700 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50">
//             <div className="flex space-x-3 overflow-x-auto pb-2 justify-center">
//               {data.portfolio.gallery.map((image, index) => (
//                 <img
//                   key={index}
//                   src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`}
//                   alt={`Thumbnail ${index + 1}`}
//                   onClick={() => setCurrentImageIndex(index)}
//                   className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all duration-200 flex-shrink-0 ${
//                     currentImageIndex === index 
//                       ? 'border-purple-500 scale-110 shadow-lg' 
//                       : 'border-transparent hover:border-purple-300 opacity-70 hover:opacity-100'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );

//   // Awards modal
//   const AwardsModal = () => (
//     <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
//         <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
//               <Award className="text-white" size={24} />
//             </div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Awards & Certifications</h3>
//           </div>
//           <button 
//             onClick={() => setAwardsOpen(false)} 
//             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
//           >
//             <X size={24} className="text-gray-600 dark:text-gray-400" />
//           </button>
//         </div>
//         <div className="p-6 overflow-y-auto max-h-[60vh]">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {data.portfolio.awards.map((award, index) => (
//               <div key={index} className="flex items-start space-x-4 p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 shadow-lg">
//                 <div className="flex-shrink-0">
//                   <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
//                     <Award className="text-white" size={28} />
//                   </div>
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
//                     {award.title}
//                   </h4>
//                   <div className="flex items-center space-x-4">
//                     <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 capitalize border border-purple-200 dark:border-purple-700">
//                       {award.file_type}
//                     </span>
//                     <a 
//                       href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
//                     >
//                       <Download size={16} />
//                       <span>Download</span>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (isLoading) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
//           <h2 className={`text-xl font-semibold ${colors.text.primary}`}>Loading...</h2>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
//         <div className="text-center">
//           <h2 className={`text-2xl font-bold ${colors.text.primary} mb-2`}>Service Provider Not Found</h2>
//           <p className={colors.text.secondary}>The business you're looking for is not available.</p>
//         </div>
//       </div>
//     );
//   }

//   const subtotal = calculateSubtotal();
//   const discount = calculateDiscount();

//   return (
//     <div className={`min-h-screen mt-16 bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} py-8 px-4 sm:px-6 lg:px-8`}>
//       {/* Header Section */}
//       <div className="max-w-7xl mx-auto">
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden mb-8 border border-white/20">
//           <div className="p-8">
//             <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
//               {/* Profile Image */}
//               <div className="flex-shrink-0">
//                 <div className="relative">
//                   <img 
//                     src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.basicInfo.profile_picture}`}
//                     alt={data.basicInfo.business_name}
//                     className="w-32 h-32 rounded-2xl object-cover border-4 border-purple-200 dark:border-gray-600 shadow-2xl"
//                   />
//                   {data.basicInfo.is_verified && (
//                     <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-1 shadow-2xl border-2 border-white dark:border-gray-800">
//                       <Check size={16} className="text-white" />
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               {/* Business Info */}
//               <div className="flex-1">
//                 <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
//                   <div>
//                     <h1 className={`text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2`}>
//                       {data.basicInfo.business_name}
//                     </h1>
//                     <p className={`text-xl ${colors.text.secondary} mb-4`}>
//                       {data.basicInfo.tagline}
//                     </p>
//                   </div>
//                   <div className="flex flex-wrap gap-3">
//                     {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
//                       <button
//                         onClick={() => setShowRewards(true)}
//                         className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                       >
//                         <Tag size={18} />
//                         <span>View Offers</span>
//                       </button>
//                     )}
//                   </div>
//                 </div>
                
//                 {/* Contact & Location */}
//                 <div className="flex flex-wrap gap-6 mt-6">
//                   <div className="flex items-center space-x-3">
//                     <MapPin size={20} className="text-purple-500" />
//                     <span className={`${colors.text.secondary} font-medium`}>
//                       {data.basicInfo.city}, {data.basicInfo.country}
//                     </span>
//                   </div>
//                   {data.basicInfo.email && (
//                     <div className="flex items-center space-x-3">
//                       <Mail size={20} className="text-purple-500" />
//                       <span className={`${colors.text.secondary} font-medium`}>
//                         {data.basicInfo.email}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Portfolio Actions */}
//                 <div className="flex flex-wrap gap-4 mt-6">
//                   {data.portfolio.gallery.length > 0 && (
//                     <button
//                       onClick={() => setGalleryOpen(true)}
//                       className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                     >
//                       <ImageIcon size={20} />
//                       <span>View Gallery ({data.portfolio.gallery.length})</span>
//                     </button>
//                   )}
//                   {data.portfolio.awards.length > 0 && (
//                     <button
//                       onClick={() => setAwardsOpen(true)}
//                       className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
//                     >
//                       <Award size={20} />
//                       <span>Awards ({data.portfolio.awards.length})</span>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//           {/* Services Selection */}
//           <div className="xl:col-span-2 space-y-8">
//             {/* Service Tabs */}
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20">
//               <div className="border-b dark:border-gray-700">
//                 <div className="flex">
//                   <button
//                     onClick={() => setActiveTab('standard')}
//                     className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
//                       activeTab === 'standard'
//                         ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
//                         : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     Standard Services
//                   </button>
//                   <button
//                     onClick={() => setActiveTab('custom')}
//                     className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
//                       activeTab === 'custom'
//                         ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
//                         : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     Custom Services
//                   </button>
//                 </div>
//               </div>

//               <div className="p-6 max-h-[600px] overflow-y-auto">
//                 {getAllServices()
//                   .filter(service => 
//                     (activeTab === 'standard' && service.type === 'standard') ||
//                     (activeTab === 'custom' && service.type === 'custom')
//                   )
//                   .map((service) => (
//                     <div key={service.id} className="mb-6 last:mb-0">
//                       <button
//                         onClick={() => setOpenAccordion(openAccordion === service.id ? null : service.id)}
//                         className="flex justify-between items-center w-full p-6 bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-700 dark:to-purple-900/20 rounded-2xl hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/30 dark:hover:to-pink-900/20 transition-all duration-200 shadow-sm hover:shadow-md border border-white/20"
//                       >
//                         <div className="text-left">
//                           <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-2">
//                             {service.name}
//                           </h3>
//                           <p className="text-lg font-semibold text-purple-600 dark:text-pink-400">
//                             Starting from {service.amount} SAR
//                           </p>
//                         </div>
//                         <div className="flex items-center space-x-3">
//                           <span className="text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-600/50 px-2 py-1 rounded-full">
//                             {service.subcategories.length} options
//                           </span>
//                           {openAccordion === service.id ? 
//                             <ChevronUp size={24} className="text-purple-600 dark:text-pink-400" /> : 
//                             <ChevronDown size={24} className="text-purple-600 dark:text-pink-400" />
//                           }
//                         </div>
//                       </button>
                      
//                       {openAccordion === service.id && (
//                         <div className="mt-4 space-y-3">
//                           {service.subcategories.map((subcategory) => (
//                             <div
//                               key={subcategory.id}
//                               onClick={() => toggleService(subcategory.id, subcategory.amount)}
//                               className={`flex justify-between items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 transform hover:scale-[1.02] ${
//                                 selectedServices.has(subcategory.id)
//                                   ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 shadow-md'
//                                   : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700'
//                               }`}
//                             >
//                               <div className="flex items-center space-x-4">
//                                 <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
//                                   selectedServices.has(subcategory.id)
//                                     ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500'
//                                     : 'border-gray-300 dark:border-gray-500'
//                                 }`}>
//                                   {selectedServices.has(subcategory.id) && (
//                                     <Check size={16} className="text-white" />
//                                   )}
//                                 </div>
//                                 <div>
//                                   <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
//                                     {subcategory.name}
//                                   </h4>
//                                 </div>
//                               </div>
//                               <span className="font-bold text-xl text-purple-600 dark:text-pink-400">
//                                 {subcategory.amount} SAR
//                               </span>
//                             </div>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   ))}
                
//                 {getAllServices().filter(service => 
//                   (activeTab === 'standard' && service.type === 'standard') ||
//                   (activeTab === 'custom' && service.type === 'custom')
//                 ).length === 0 && (
//                   <div className="text-center py-12">
//                     <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
//                       <Info size={32} className="text-gray-400" />
//                     </div>
//                     <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
//                       No {activeTab} services available at the moment.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Home Service Option */}
//             {data.basicInfo.home_services && (
//               <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
//                 <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Home Service Option</h2>
//                 <div className="space-y-4">
//                   <div className="flex items-center justify-between p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
//                     <div className="flex items-center space-x-4">
//                       <div className="flex-shrink-0">
//                         <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
//                           <Home className="text-white" size={28} />
//                         </div>
//                       </div>
//                       <div>
//                         <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
//                           Require Home Service?
//                         </h3>
//                         <p className="text-gray-600 dark:text-gray-400 mt-1">
//                           Professional service at your location - 75 SAR
//                         </p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => setShowHomeServiceInfo(true)}
//                       className="p-3 text-gray-400 hover:text-purple-600 dark:hover:text-pink-400 transition-colors duration-200 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-xl"
//                       title="Learn more about home service"
//                     >
//                       <Info size={20} />
//                     </button>
//                   </div>

//                   <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl border border-gray-200 dark:border-gray-600">
//                     <div>
//                       <h4 className="font-medium text-gray-800 dark:text-white">
//                         Home Service
//                       </h4>
//                       <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                         Fixed fee: 75 SAR
//                       </p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={requiresHomeService}
//                         onChange={(e) => setRequiresHomeService(e.target.checked)}
//                         className="sr-only peer"
//                       />
//                       <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-pink-600"></div>
//                     </label>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* UPDATED: Availability Calendar */}
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
//               <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Select Date & Time</h2>
              
//               {/* Date Selection */}
//               <div className="mb-8">
//                 <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                   📅 Select Date
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="date"
//                     value={selectedDate}
//                     onChange={(e) => handleDateChange(e.target.value)}
//                     min={getMinDate()}
//                     max={getMaxDate()}
//                     className="w-full px-4 py-3 text-lg border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
//                   />
//                   <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
//                 </div>
                
//                 {/* Date Information */}
//                 <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
//                   <p>• Available dates start from 3 days in advance</p>
//                   <p>• Only dates with available time slots are selectable</p>
//                   {selectedDate && !isDateAvailable(selectedDate) && (
//                     <p className="text-red-500 font-medium bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">
//                       ⚠️ No available time slots for this date. Please choose another date.
//                     </p>
//                   )}
//                   {selectedDate && isDateAvailable(selectedDate) && (
//                     <p className="text-green-500 font-medium bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg border border-green-200 dark:border-green-800">
//                       ✅ This date is available! Now select a time slot below.
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {/* UPDATED: Time Selection */}
//               {selectedDate && isDateAvailable(selectedDate) && (
//                 <div>
//                   <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                     🕒 Select Time Slot
//                   </label>
//                   {availableTimes.length > 0 ? (
//                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
//                       {availableTimes.map((timeSlot) => (
//                         <button
//                           key={timeSlot.slotId}
//                           onClick={() => setSelectedTime(timeSlot.time24)}
//                           className={`p-4 text-center rounded-xl border-2 transition-all duration-200 transform hover:scale-105 font-medium ${
//                             selectedTime === timeSlot.time24
//                               ? 'border-purple-500 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
//                               : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-sm hover:shadow-md'
//                           }`}
//                         >
//                           <div className="font-semibold">{timeSlot.timeAMPM}</div>
//                           <div className="flex items-center justify-center gap-1 text-xs mt-1 opacity-80">
//                             <Users size={12} />
//                             <span>{timeSlot.available_slots}/{timeSlot.max_customers}</span>
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   ) : (
//                     <div className="text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
//                       <Clock size={48} className="text-gray-400 mx-auto mb-4" />
//                       <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
//                         No available time slots for this date.
//                       </p>
//                       <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
//                         All slots might be booked or blocked by the provider.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Booking Summary */}
//           <div className="space-y-8">
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sticky top-8 border border-white/20">
//               <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Booking Summary</h2>
              
//               {/* Coupon Section */}
//               <div className="mb-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Apply Coupon</h3>
//                   {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
//                     <button
//                       onClick={() => setShowRewards(true)}
//                       className="text-sm text-purple-600 dark:text-pink-400 hover:underline font-medium"
//                     >
//                       View all offers
//                     </button>
//                   )}
//                 </div>
                
//                 {appliedCoupon ? (
//                   <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
//                     <div className="flex justify-between items-center">
//                       <div className="flex items-center space-x-3">
//                         <CheckCircle className="text-green-500" size={20} />
//                         <div>
//                           <p className="font-semibold text-green-800 dark:text-green-200">{appliedCoupon.title}</p>
//                           <p className="text-sm text-green-600 dark:text-green-400">
//                             {appliedCoupon.discountValue}{appliedCoupon.discountType === 'SAR' ? ' SAR' : '%'} off
//                           </p>
//                         </div>
//                       </div>
//                       <button
//                         onClick={removeCoupon}
//                         className="text-red-500 hover:text-red-700 transition-colors duration-200 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
//                       >
//                         <X size={20} />
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="flex space-x-2">
//                     <input
//                       type="text"
//                       value={couponInput}
//                       onChange={(e) => setCouponInput(e.target.value)}
//                       placeholder="Enter coupon code"
//                       className="flex-1 px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
//                     />
//                     <button
//                       onClick={applyCoupon}
//                       disabled={!couponInput.trim() || isApplyingCoupon}
//                       className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:shadow-none"
//                     >
//                       {isApplyingCoupon ? '...' : 'Apply'}
//                     </button>
//                   </div>
//                 )}
//               </div>
              
//               {/* Selected Services */}
//               <div className="space-y-4 mb-6">
//                 <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Selected Services:</h3>
//                 {Array.from(selectedServices).map(serviceId => {
//                   const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
//                   return service ? (
//                     <div key={service.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
//                       <span className="text-gray-600 dark:text-gray-400 font-medium">{service.name}</span>
//                       <span className="font-bold text-purple-600 dark:text-pink-400">
//                         {service.amount} SAR
//                       </span>
//                     </div>
//                   ) : null;
//                 })}
//                 {selectedServices.size === 0 && (
//                   <div className="text-center py-6 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
//                     <p className="text-gray-500 dark:text-gray-400 font-medium">No services selected</p>
//                   </div>
//                 )}
//               </div>

//               {/* Home Service Fee */}
//               {requiresHomeService && (
//                 <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
//                   <div className="flex justify-between items-center">
//                     <div className="flex items-center space-x-2">
//                       <Home size={18} className="text-purple-600 dark:text-pink-400" />
//                       <span className="font-medium text-gray-700 dark:text-gray-300">Home Service Fee</span>
//                     </div>
//                     <span className="font-bold text-purple-600 dark:text-pink-400">75 SAR</span>
//                   </div>
//                 </div>
//               )}

//               {/* Date & Time */}
//               {(selectedDate || selectedTime) && (
//                 <div className="space-y-3 mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
//                   <div className="flex items-center space-x-3">
//                     <Calendar size={20} className="text-purple-500" />
//                     <span className="text-gray-700 dark:text-gray-300 font-medium">
//                       {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', {
//                         weekday: 'long',
//                         year: 'numeric',
//                         month: 'long',
//                         day: 'numeric'
//                       })}
//                     </span>
//                   </div>
//                   {selectedTime && (
//                     <div className="flex items-center space-x-3">
//                       <Clock size={20} className="text-purple-500" />
//                       <span className="text-gray-700 dark:text-gray-300 font-medium">
//                         {formatTimeToAMPM(selectedTime)}
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Price Breakdown */}
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between text-lg">
//                   <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
//                   <span className="font-semibold text-gray-800 dark:text-white">{subtotal} SAR</span>
//                 </div>
                
//                 {appliedCoupon && discount > 0 && (
//                   <div className="flex justify-between text-lg">
//                     <span className="text-green-600 dark:text-green-400">Discount:</span>
//                     <span className="font-semibold text-green-600 dark:text-green-400">-{discount} SAR</span>
//                   </div>
//                 )}
                
//                 <div className="border-t dark:border-gray-600 pt-3">
//                   <div className="flex justify-between items-center text-2xl font-bold">
//                     <span className="text-gray-800 dark:text-white">Total Amount:</span>
//                     <span className="text-purple-600 dark:text-pink-400">{totalAmount} SAR</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Book Button */}
//               <button
//                 onClick={handleBooking}
//                 disabled={isBooking || selectedServices.size === 0 || !selectedDate || !selectedTime || !isDateAvailable(selectedDate)}
//                 className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-2xl hover:shadow-3xl text-lg"
//               >
//                 {isBooking ? (
//                   <div className="flex items-center justify-center space-x-3">
//                     <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
//                     <span>Processing Booking...</span>
//                   </div>
//                 ) : (
//                   <span>Book Appointment</span>
//                 )}
//               </button>

//               {/* Requirements */}
//               <div className="mt-4 text-center">
//                 <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
//                   {selectedServices.size === 0 && (
//                     <p>📍 Select at least one service</p>
//                   )}
//                   {selectedServices.size > 0 && !selectedDate && (
//                     <p>📅 Choose a date</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && !isDateAvailable(selectedDate) && (
//                     <p>❌ Date not available</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && !selectedTime && (
//                     <p>🕒 Pick a time slot</p>
//                   )}
//                   {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && selectedTime && (
//                     <p className="text-green-600 dark:text-green-400 font-semibold">✅ Ready to book!</p>
//                   )}
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Modals */}
//       {showHomeServiceInfo && <HomeServiceInfoModal />}
//       {showRewards && <RewardsModal />}
//       {isGalleryOpen && <GalleryModal />}
//       {isAwardsOpen && <AwardsModal />}
//     </div>
//   );
// };

// export default BookingPage;




import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Mail, 
  MessageCircle,
  Calendar,
  Clock,
  X,
  Award,
  Image as ImageIcon,
  Check,
  Star,
  Download,
  Home,
  Info,
  ChevronLeft,
  ChevronRight,
  Tag,
  Copy,
  CheckCircle,
  Zap,
  Shield,
  Sparkles,
  Phone,
  User,
  CreditCard,
  Users
} from 'lucide-react';
import colors from '../utilities/theme';
import servicesList from '../serviceprovider/servicesList.json';
import { AppContext } from '../context/AppContext';
import RatingSummary from './review/RatingSummary';
import ReviewList from './review/ReviewList';

const BookingPage = () => {
  const { userData } = useContext(AppContext);
  const { business_name } = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Booking state
  const [selectedServices, setSelectedServices] = useState(new Set());
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [availableTimes, setAvailableTimes] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [isBooking, setIsBooking] = useState(false);
  const [requiresHomeService, setRequiresHomeService] = useState(false);
  const [homeServiceFee, setHomeServiceFee] = useState(75);
  const [showHomeServiceInfo, setShowHomeServiceInfo] = useState(false);
  
  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(null);
  
  // UI State
  const [openAccordion, setOpenAccordion] = useState(null);
  const [isGalleryOpen, setGalleryOpen] = useState(false);
  const [isAwardsOpen, setAwardsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('standard');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showRewards, setShowRewards] = useState(false);

  useEffect(() => {
    const getServiceProviderBookingData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/${business_name}`);
        console.log("API Response:", response.data);

        if (response.data.success) {
          setData(response.data.data);
          console.log("Time slots data:", response.data.data.timeSlots);
          console.log("Date exceptions:", response.data.data.dateExceptions);
        } else {
          toast.error("Could not fetch provider data.");
        }
      } catch (error) {
        console.error("API Error:", error);
        toast.error("Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    };

    getServiceProviderBookingData();
  }, [business_name]);

  // Get all available services (standard + custom) with proper amounts
  const getAllServices = () => {
    if (!data) return [];
    
    const standardServices = data.standardServices?.services?.map(service => {
      const serviceFromList = servicesList.find(s => s.id === service.id);
      const subcategoryIds = data.standardServices?.subcategories?.map(sub => sub.subcategory_id) || [];
      
      const subcategories = (serviceFromList?.sub || []).map(sub => {
        const isOffered = subcategoryIds.includes(sub.id);
        const amount = isOffered ? (service.amount || 0) : 0;
        
        return {
          id: sub.id,
          name: sub.name,
          amount: amount,
          isOffered: isOffered
        };
      }).filter(sub => sub.isOffered);

      return {
        ...service,
        type: 'standard',
        subcategories: subcategories
      };
    }).filter(service => service.subcategories.length > 0) || [];

    const customServices = data.customServices?.map(service => ({
      ...service,
      type: 'custom',
      subcategories: service.subcategories.map(sub => ({
        ...sub,
        isOffered: true
      }))
    })) || [];

    return [...standardServices, ...customServices];
  };

  // Calculate total amount with coupon discount
  useEffect(() => {
    let total = 0;
    selectedServices.forEach(serviceId => {
      const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
      if (service) {
        total += service.amount || 0;
      }
    });
    
    if (requiresHomeService) {
      total += homeServiceFee;
    }
    
    // Apply coupon discount if applicable
    if (appliedCoupon && total >= (appliedCoupon.minBookingAmount || 0)) {
      if (appliedCoupon.discountType === 'SAR') {
        total -= appliedCoupon.discountValue;
      } else if (appliedCoupon.discountType === 'PERCENTAGE') {
        total -= (total * appliedCoupon.discountValue) / 100;
      }
      total = Math.max(total, 0);
    }
    
    setTotalAmount(total);
  }, [selectedServices, requiresHomeService, homeServiceFee, appliedCoupon]);

  // UPDATED: Get minimum available date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // UPDATED: Get maximum available date (7 days from today)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 7);
    return maxDate.toISOString().split('T')[0];
  };

  // NEW: Check if a time slot has passed for the current day
  const isTimeSlotPassed = (dateString, time24) => {
    const today = new Date();
    const selectedDate = new Date(dateString);
    
    // If the selected date is today, check if the time has passed
    if (selectedDate.toDateString() === today.toDateString()) {
      const [hours, minutes] = time24.split(':').map(Number);
      const slotTime = new Date();
      slotTime.setHours(hours, minutes, 0, 0);
      
      return slotTime < today;
    }
    
    return false;
  };

  // FIXED: Comprehensive date availability checking with proper day name matching
  const isDateAvailable = (dateString) => {
    if (!dateString || !data?.timeSlots) return false;
    
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check if date is in the past
    if (selectedDate < today) {
      return false;
    }
    
    // Check if date is within allowed range (today to 7 days from today)
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 7);
    
    if (selectedDate > maxDate) {
      return false;
    }
    
    // Check for date exceptions (blocked dates)
    if (data.dateExceptions && data.dateExceptions.length > 0) {
      const isException = data.dateExceptions.some(exception => {
        const exceptionDate = new Date(exception.date);
        return exceptionDate.toDateString() === selectedDate.toDateString();
      });
      if (isException) {
        return false;
      }
    }
    
    // FIXED: Get day name in proper format (e.g., "Monday")
    const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
    
    console.log(`Checking availability for ${dateString} (${dayName})`);
    
    // FIXED: Check if there are any active and available time slots for this day (case-sensitive)
    const availableSlots = data.timeSlots.filter(slot => 
      slot.day === dayName && 
      slot.is_active && 
      !slot.is_blocked && 
      slot.available_slots > 0 &&
      // Exclude passed time slots for today
      !isTimeSlotPassed(dateString, slot.start_time)
    );
    
    console.log(`Found ${availableSlots.length} available slots for ${dayName}`);
    console.log("Available slots details:", availableSlots);
    
    return availableSlots.length > 0;
  };

  // UPDATED: Get available dates for the next 7 days
  const getAvailableDates = () => {
    const availableDates = [];
    const today = new Date();
    
    for (let i = 0; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateString = date.toISOString().split('T')[0];
      
      if (isDateAvailable(dateString)) {
        availableDates.push(dateString);
      }
    }
    
    return availableDates;
  };

  // Convert 24-hour format to AM/PM format
  const formatTimeToAMPM = (time24) => {
    const [hours, minutes] = time24.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
  };

  // FIXED: Generate time slots with proper day name matching
  const generateTimeSlots = () => {
    if (!selectedDate || !data?.timeSlots) return [];
    
    const selectedDay = new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' });
    
    console.log(`Generating time slots for ${selectedDate} (${selectedDay})`);
    
    // FIXED: Filter available time slots for the selected day (case-sensitive)
    const availableSlots = data.timeSlots.filter(slot => 
      slot.day === selectedDay && 
      slot.is_active && 
      !slot.is_blocked && 
      slot.available_slots > 0 &&
      // Exclude passed time slots for today
      !isTimeSlotPassed(selectedDate, slot.start_time)
    );
    
   // console.log("Available slots:", availableSlots);
    
    // Convert to the required format for the UI
    const slots = availableSlots.map(slot => ({
      time24: slot.start_time,
      timeAMPM: formatTimeToAMPM(slot.start_time),
      slotId: slot.id,
      available_slots: slot.available_slots,
      max_customers: slot.max_customers,
      end_time: slot.end_time,
      // Add flag for passed time slots
      isPassed: isTimeSlotPassed(selectedDate, slot.start_time)
    }));
    
    console.log("Generated time slots:", slots);
    return slots;
  };

  // Update available times when date changes
  useEffect(() => {
    if (selectedDate && isDateAvailable(selectedDate)) {
      const times = generateTimeSlots();
      setAvailableTimes(times);
      setSelectedTime('');
      
      if (times.length === 0) {
        toast.warning('No time slots available for the selected date.');
      }
    } else {
      setAvailableTimes([]);
      setSelectedTime('');
    }
  }, [selectedDate, data]);

  // Handle date change
  const handleDateChange = (dateString) => {
    setSelectedDate(dateString);
    if (dateString && !isDateAvailable(dateString)) {
      toast.error('Selected date is not available. Please choose another date.');
    }
  };

  // Toggle service selection
  const toggleService = (serviceId, amount) => {
    const newSelectedServices = new Set(selectedServices);
    if (newSelectedServices.has(serviceId)) {
      newSelectedServices.delete(serviceId);
    } else {
      newSelectedServices.add(serviceId);
    }
    setSelectedServices(newSelectedServices);
  };

  // Coupon functions
  const copyCouponCode = (couponCode) => {
    navigator.clipboard.writeText(couponCode);
    setCopiedCoupon(couponCode);
    toast.success(`Copied: ${couponCode}`);
    setTimeout(() => setCopiedCoupon(null), 2000);
  };

  const applyCoupon = () => {
    setIsApplyingCoupon(true);
    
    const coupon = data.serviceProviderRewards?.find(
      reward => reward.title.toUpperCase() === couponInput.toUpperCase().trim() && reward.isActive
    );

    setTimeout(() => {
      if (coupon) {
        const currentTotal = calculateSubtotal();
        if (coupon.minBookingAmount && currentTotal < coupon.minBookingAmount) {
          toast.error(`Minimum booking amount ${coupon.minBookingAmount} SAR required`);
        } else {
          setAppliedCoupon(coupon);
          toast.success(`Coupon applied! ${coupon.discountValue}${coupon.discountType === 'SAR' ? ' SAR' : '%'} off`);
        }
      } else {
        toast.error('Invalid or expired coupon code');
      }
      setIsApplyingCoupon(false);
      setCouponInput('');
    }, 1000);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.info('Coupon removed');
  };

  const calculateSubtotal = () => {
    let subtotal = 0;
    selectedServices.forEach(serviceId => {
      const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
      if (service) {
        subtotal += service.amount || 0;
      }
    });
    if (requiresHomeService) {
      subtotal += homeServiceFee;
    }
    return subtotal;
  };

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    
    const subtotal = calculateSubtotal();
    if (subtotal < (appliedCoupon.minBookingAmount || 0)) return 0;
    
    if (appliedCoupon.discountType === 'SAR') {
      return appliedCoupon.discountValue;
    } else if (appliedCoupon.discountType === 'PERCENTAGE') {
      return (subtotal * appliedCoupon.discountValue) / 100;
    }
    return 0;
  };

  // UPDATED: Enhanced slot availability check
  const checkSlotAvailability = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/${data.service_provider.id}/check-availability`,
        {
          date: selectedDate,
          time: selectedTime,
          serviceProviderId: data.service_provider.id
        }
      );
      
      console.log("Slot availability check:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error checking slot availability:", error);
      return { 
        available: false, 
        reason: 'Error checking availability. Please try again.' 
      };
    }
  };

  // Handle booking submission
  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || selectedServices.size === 0) {
      toast.error('Please select services, date, and time');
      return;
    }

    if (!isDateAvailable(selectedDate)) {
      toast.error('Selected date is not available. Please choose another date.');
      return;
    }

    // Enhanced slot availability check
    const availabilityCheck = await checkSlotAvailability();
    if (!availabilityCheck.available) {
      toast.error(`Slot not available: ${availabilityCheck.reason}`);
      return;
    }

    const bookingDetails = {
      bookingServices: Array.from(selectedServices).map(serviceId => {
        const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
        return service;
      }),
      date: selectedDate,
      time: selectedTime,
      requiresHomeService: requiresHomeService,
      homeServiceFee: requiresHomeService ? homeServiceFee : 0,
      totalAmount: totalAmount,
      appliedCoupon: appliedCoupon,
      discount: calculateDiscount(),
      provider: data.basicInfo.business_name,
      currency: 'SAR',
      clientId: userData ? userData.id : null,
      serviceProviderId: data.basicInfo.id,
      serviceProviderPageId: data.service_provider.id,
      slotId: availableTimes.find(slot => slot.time24 === selectedTime)?.slotId
    };
    
    console.log("Submitting Booking Details:", bookingDetails);
    
    try {
      setIsBooking(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/booking/booking-details`, 
        bookingDetails
      );
      
      if(response.data.success){
        toast.success('Booking confirmed successfully!');
        console.log('Booking Details Submitted:', response.data.data);
        navigate(`/user-dashboard?tab=bookings&clientId=${userData.id}`);
      } else {
        toast.error(response.data.message || 'Failed to submit booking details.');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit booking. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  // Home Service Info Modal
  const HomeServiceInfoModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-md w-full shadow-2xl border border-white/20">
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Home className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Home Service Information</h3>
          </div>
          <button 
            onClick={() => setShowHomeServiceInfo(false)} 
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
          >
            <X size={20} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <div className="p-6">
          <div className="space-y-4 text-sm">
            <div className="flex items-center space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <CreditCard className="text-purple-600 dark:text-purple-400" size={18} />
              <span className="font-medium text-gray-700 dark:text-gray-300">
                Fixed service charge: <strong className="text-purple-600 dark:text-purple-400">75 SAR</strong>
              </span>
            </div>
            <div className="flex items-center space-x-3 p-3">
              <User className="text-purple-600 dark:text-purple-400" size={18} />
              <span className="text-gray-600 dark:text-gray-400">Professional service at your location</span>
            </div>
            <div className="flex items-center space-x-3 p-3">
              <Shield className="text-purple-600 dark:text-purple-400" size={18} />
              <span className="text-gray-600 dark:text-gray-400">All equipment provided</span>
            </div>
            <div className="flex items-center space-x-3 p-3">
              <Clock className="text-purple-600 dark:text-purple-400" size={18} />
              <span className="text-gray-600 dark:text-gray-400">Flexible timing based on availability</span>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
              💡 The home service fee is fixed at 75 SAR regardless of your location.
            </p>
          </div>
        </div>
        <div className="flex justify-end p-6 border-t dark:border-gray-700">
          <button
            onClick={() => setShowHomeServiceInfo(false)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
          >
            Understand
          </button>
        </div>
      </div>
    </div>
  );

  // Rewards/Coupons Modal
  const RewardsModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
              <Tag className="text-white" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Available Offers & Coupons</h3>
          </div>
          <button 
            onClick={() => setShowRewards(false)} 
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
          >
            <X size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-4">
            {data.serviceProviderRewards?.filter(reward => reward.isActive).map((reward, index) => (
              <div key={reward.id} className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl border-2 border-purple-200 dark:border-purple-800 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                      <Tag className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-800 dark:text-white">{reward.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{reward.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => copyCouponCode(reward.title)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    {copiedCoupon === reward.title ? (
                      <CheckCircle size={18} />
                    ) : (
                      <Copy size={18} />
                    )}
                    <span className="font-semibold">{copiedCoupon === reward.title ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Zap size={18} className="text-green-500" />
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                      {reward.discountValue}{reward.discountType === 'SAR' ? ' SAR' : '%'} OFF
                    </span>
                  </div>
                  
                  {reward.minBookingAmount && (
                    <div className="flex items-center space-x-2">
                      <Shield size={18} className="text-blue-500" />
                      <span className="text-gray-600 dark:text-gray-400">
                        Min: {reward.minBookingAmount} SAR
                      </span>
                    </div>
                  )}
                  
                  {reward.rewardType && (
                    <div className="flex items-center space-x-2">
                      <Sparkles size={18} className="text-yellow-500" />
                      <span className="text-gray-600 dark:text-gray-400 capitalize">
                        {reward.rewardType.toLowerCase()}
                      </span>
                    </div>
                  )}
                  
                  {reward.endDate && (
                    <div className="flex items-center space-x-2">
                      <Calendar size={18} className="text-red-500" />
                      <span className="text-gray-600 dark:text-gray-400">
                        Valid until {new Date(reward.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {(!data.serviceProviderRewards || data.serviceProviderRewards.filter(reward => reward.isActive).length === 0) && (
              <div className="text-center py-12">
                <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Tag size={32} className="text-gray-400" />
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No active offers available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Gallery modal

  const GalleryModal = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-3 py-6 bg-black/70 backdrop-blur-md">
    <div className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden flex flex-col border border-white/10">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
            <ImageIcon className="text-white" size={22} />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Gallery</h3>
        </div>

        <button
          onClick={() => setGalleryOpen(false)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          <X size={22} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Image Section */}
      <div className="flex-1 relative flex items-center justify-center bg-gray-50 dark:bg-gray-800">
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.portfolio.gallery[currentImageIndex].image_url}`}
          className="max-h-[60vh] max-w-full rounded-xl object-contain transition-all duration-300"
        />

        {/* Left Arrow */}
        {data.portfolio.gallery.length > 1 && (
          <button
            onClick={() =>
              setCurrentImageIndex((prev) =>
                prev > 0 ? prev - 1 : data.portfolio.gallery.length - 1
              )
            }
            className="absolute left-3 md:left-6 p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-lg rounded-full hover:scale-110 transition-all"
          >
            <ChevronLeft className="text-gray-700 dark:text-gray-300" size={26} />
          </button>
        )}

        {/* Right Arrow */}
        {data.portfolio.gallery.length > 1 && (
          <button
            onClick={() =>
              setCurrentImageIndex((prev) =>
                prev < data.portfolio.gallery.length - 1 ? prev + 1 : 0
              )
            }
            className="absolute right-3 md:right-6 p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-lg rounded-full hover:scale-110 transition-all"
          >
            <ChevronRight className="text-gray-700 dark:text-gray-300" size={26} />
          </button>
        )}
      </div>

      {/* Counter */}
      <div className="px-5 py-3 text-center border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
        <span className="px-4 py-2 text-sm font-semibold bg-white dark:bg-gray-900 rounded-full text-gray-700 dark:text-gray-200 shadow-sm">
          {currentImageIndex + 1} / {data.portfolio.gallery.length}
        </span>
      </div>

      {/* Thumbnails */}
      {data.portfolio.gallery.length > 1 && (
        <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
          <div className="flex overflow-x-auto gap-3 p-2">
            {data.portfolio.gallery.map((image, i) => (
              <img
                key={i}
                src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${image.image_url}`}
                onClick={() => setCurrentImageIndex(i)}
                className={`w-20 h-20 rounded-xl object-cover cursor-pointer border-2 transition-all duration-300 shrink-0 ${
                  currentImageIndex === i
                    ? "border-purple-500 scale-105 shadow-lg"
                    : "border-transparent hover:border-purple-300 opacity-70 hover:opacity-100"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);


  // Awards modal
  // const AwardsModal = () => (
  //   <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
  //     <div className="bg-white dark:bg-gray-800 rounded-3xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-white/20">
  //       <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
  //         <div className="flex items-center space-x-3">
  //           <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
  //             <Award className="text-white" size={24} />
  //           </div>
  //           <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Awards & Certifications</h3>
  //         </div>
  //         <button 
  //           onClick={() => setAwardsOpen(false)} 
  //           className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors duration-200"
  //         >
  //           <X size={24} className="text-gray-600 dark:text-gray-400" />
  //         </button>
  //       </div>
  //       <div className="p-6 overflow-y-auto max-h-[60vh]">
  //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  //           {data.portfolio.awards.map((award, index) => (
  //             <div key={index} className="flex items-start space-x-4 p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 shadow-lg">
  //               <div className="flex-shrink-0">
  //                 <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
  //                   <Award className="text-white" size={28} />
  //                 </div>
  //               </div>
  //               <div className="flex-1 min-w-0">
  //                 <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
  //                   {award.title}
  //                 </h4>
  //                 <div className="flex items-center space-x-4">
  //                   <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 capitalize border border-purple-200 dark:border-purple-700">
  //                     {award.file_type}
  //                   </span>
  //                   <a 
  //                     href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
  //                     target="_blank"
  //                     rel="noopener noreferrer"
  //                     className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
  //                   >
  //                     <Download size={16} />
  //                     <span>Download</span>
  //                   </a>
  //                 </div>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );

  const AwardsModal = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-black/70 backdrop-blur-md">
    <div className="w-full max-w-4xl max-h-[85vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-white/10 flex flex-col animate-fadeIn">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-md">
            <Award size={22} className="text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Awards & Certifications
          </h3>
        </div>

        <button
          onClick={() => setAwardsOpen(false)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          <X size={22} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

        {data.portfolio.awards.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.portfolio.awards.map((award, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-purple-400 dark:hover:border-purple-600 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 shadow-lg">
                    <Award size={26} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
                      {award.title}
                    </h4>

                    {/* Type + Download */}
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-800 capitalize">
                        {award.file_type}
                      </span>

                      <a
                        href={`${import.meta.env.VITE_BACKEND_URL}/uploads/${award.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm shadow-md hover:from-purple-700 hover:to-pink-700 transition-all"
                      >
                        <Download size={16} />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14">
            <Award size={42} className="text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
              No awards or certifications available.
            </p>
          </div>
        )}

      </div>
    </div>
  </div>
);


  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <h2 className={`text-xl font-semibold ${colors.text.primary}`}>Loading...</h2>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
        <div className="text-center">
          <h2 className={`text-2xl font-bold ${colors.text.primary} mb-2`}>Service Provider Not Found</h2>
          <p className={colors.text.secondary}>The business you're looking for is not available.</p>
        </div>
      </div>
    );
  }

  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const availableDates = getAvailableDates();

  return (
    <div className={`min-h-screen mt-16 bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} py-8 px-4 sm:px-6 lg:px-8`}>
      {/* Header Section */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden mb-8 border border-white/20">
          <div className="p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
              {/* Profile Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img 
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${data.basicInfo.profile_picture}`}
                    alt={data.basicInfo.business_name}
                    className="w-32 h-32 rounded-2xl object-cover border-4 border-purple-200 dark:border-gray-600 shadow-2xl"
                  />
                  {data.basicInfo.is_verified && (
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-1 shadow-2xl border-2 border-white dark:border-gray-800">
                      <Check size={16} className="text-white" />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Business Info */}
              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h1 className={`text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2`}>
                      {data.basicInfo.business_name}
                    </h1>
                    <p className={`text-xl ${colors.text.secondary} mb-4`}>
                      {data.basicInfo.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
                      <button
                        onClick={() => setShowRewards(true)}
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                      >
                        <Tag size={18} />
                        <span>View Offers</span>
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Contact & Location */}
                <div className="flex flex-wrap gap-6 mt-6">
                  <div className="flex items-center space-x-3">
                    <MapPin size={20} className="text-purple-500" />
                    <span className={`${colors.text.secondary} font-medium`}>
                      {data.basicInfo.city}, {data.basicInfo.country}
                    </span>
                  </div>
                  {data.basicInfo.email && (
                    <div className="flex items-center space-x-3">
                      <Mail size={20} className="text-purple-500" />
                      <span className={`${colors.text.secondary} font-medium`}>
                        {data.basicInfo.email}
                      </span>
                    </div>
                  )}
                </div>

                {/* Portfolio Actions */}
                <div className="flex flex-wrap gap-4 mt-6">
                  {data.portfolio.gallery.length > 0 && (
                    <button
                      onClick={() => setGalleryOpen(true)}
                      className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                    >
                      <ImageIcon size={20} />
                      <span>View Gallery ({data.portfolio.gallery.length})</span>
                    </button>
                  )}
                  {data.portfolio.awards.length > 0 && (
                    <button
                      onClick={() => setAwardsOpen(true)}
                      className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
                    >
                      <Award size={20} />
                      <span>Awards ({data.portfolio.awards.length})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Services Selection */}
          <div className="xl:col-span-2 space-y-8">
            {/* Service Tabs */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20">
              <div className="border-b dark:border-gray-700">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('standard')}
                    className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
                      activeTab === 'standard'
                        ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    Standard Services
                  </button>
                  <button
                    onClick={() => setActiveTab('custom')}
                    className={`flex-1 py-6 text-center font-semibold text-lg transition-all duration-200 ${
                      activeTab === 'custom'
                        ? 'text-purple-600 dark:text-pink-400 border-b-2 border-purple-600 dark:border-pink-400 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    Custom Services
                  </button>
                </div>
              </div>

              <div className="p-6 max-h-[600px] overflow-y-auto">
                {getAllServices()
                  .filter(service => 
                    (activeTab === 'standard' && service.type === 'standard') ||
                    (activeTab === 'custom' && service.type === 'custom')
                  )
                  .map((service) => (
                    <div key={service.id} className="mb-6 last:mb-0">
                      <button
                        onClick={() => setOpenAccordion(openAccordion === service.id ? null : service.id)}
                        className="flex justify-between items-center w-full p-6 bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-700 dark:to-purple-900/20 rounded-2xl hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/30 dark:hover:to-pink-900/20 transition-all duration-200 shadow-sm hover:shadow-md border border-white/20"
                      >
                        <div className="text-left">
                          <h3 className="font-bold text-xl text-gray-800 dark:text-white mb-2">
                            {service.name}
                          </h3>
                          <p className="text-lg font-semibold text-purple-600 dark:text-pink-400">
                            Starting from {service.amount} SAR
                          </p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-600/50 px-2 py-1 rounded-full">
                            {service.subcategories.length} options
                          </span>
                          {openAccordion === service.id ? 
                            <ChevronUp size={24} className="text-purple-600 dark:text-pink-400" /> : 
                            <ChevronDown size={24} className="text-purple-600 dark:text-pink-400" />
                          }
                        </div>
                      </button>
                      
                      {openAccordion === service.id && (
                        <div className="mt-4 space-y-3">
                          {service.subcategories.map((subcategory) => (
                            <div
                              key={subcategory.id}
                              onClick={() => toggleService(subcategory.id, subcategory.amount)}
                              className={`flex justify-between items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-200 transform hover:scale-[1.02] ${
                                selectedServices.has(subcategory.id)
                                  ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 shadow-md'
                                  : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700'
                              }`}
                            >
                              <div className="flex items-center space-x-4">
                                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                  selectedServices.has(subcategory.id)
                                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500'
                                    : 'border-gray-300 dark:border-gray-500'
                                }`}>
                                  {selectedServices.has(subcategory.id) && (
                                    <Check size={16} className="text-white" />
                                  )}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-lg text-gray-800 dark:text-white">
                                    {subcategory.name}
                                  </h4>
                                </div>
                              </div>
                              <span className="font-bold text-xl text-purple-600 dark:text-pink-400">
                                {subcategory.amount} SAR
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                
                {getAllServices().filter(service => 
                  (activeTab === 'standard' && service.type === 'standard') ||
                  (activeTab === 'custom' && service.type === 'custom')
                ).length === 0 && (
                  <div className="text-center py-12">
                    <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Info size={32} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                      No {activeTab} services available at the moment.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Home Service Option */}
            {data.basicInfo.home_services && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
                <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Home Service Option</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
                          <Home className="text-white" size={28} />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                          Require Home Service?
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                          Professional service at your location - 75 SAR
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowHomeServiceInfo(true)}
                      className="p-3 text-gray-400 hover:text-purple-600 dark:hover:text-pink-400 transition-colors duration-200 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-xl"
                      title="Learn more about home service"
                    >
                      <Info size={20} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl border border-gray-200 dark:border-gray-600">
                    <div>
                      <h4 className="font-medium text-gray-800 dark:text-white">
                        Home Service
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Fixed fee: 75 SAR
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requiresHomeService}
                        onChange={(e) => setRequiresHomeService(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-pink-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* FIXED: Availability Calendar */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Select Date & Time</h2>
              
              {/* Date Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  📅 Select Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    min={getMinDate()}
                    max={getMaxDate()}
                    className="w-full px-4 py-3 text-lg border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
                  />
                  <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
                </div>
                
                {/* UPDATED: Date Information */}
                <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>• Available dates: {availableDates.length} dates in the next 7 days</p>
                  <p>• Booking window: Today to 7 days in advance</p>
                  <p>• Passed time slots for today are automatically hidden</p>
                  {selectedDate && !isDateAvailable(selectedDate) && (
                    <p className="text-red-500 font-medium bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">
                      ⚠️ No available time slots for this date. Please choose another date.
                    </p>
                  )}
                  {selectedDate && isDateAvailable(selectedDate) && (
                    <p className="text-green-500 font-medium bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg border border-green-200 dark:border-green-800">
                      ✅ This date is available! Now select a time slot below.
                    </p>
                  )}
                </div>
              </div>

              {/* FIXED: Time Selection */}
              {selectedDate && isDateAvailable(selectedDate) && (
                <div>
                  <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    🕒 Select Time Slot
                  </label>
                  {availableTimes.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                      {availableTimes.map((timeSlot) => (
                        <button
                          key={timeSlot.slotId}
                          onClick={() => setSelectedTime(timeSlot.time24)}
                          className={`p-4 text-center rounded-xl border-2 transition-all duration-200 transform hover:scale-105 font-medium ${
                            selectedTime === timeSlot.time24
                              ? 'border-purple-500 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                              : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-sm hover:shadow-md'
                          }`}
                        >
                          <div className="font-semibold">{timeSlot.timeAMPM}</div>
                          <div className="flex items-center justify-center gap-1 text-xs mt-1 opacity-80">
                            <Users size={12} />
                            <span>{timeSlot.available_slots}/{timeSlot.max_customers}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
                      <Clock size={48} className="text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                        No available time slots for this date.
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                        {selectedDate === new Date().toISOString().split('T')[0] 
                          ? 'All available time slots for today have passed or are booked.'
                          : 'All slots might be booked or blocked by the provider.'
                        }
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Booking Summary */}
          <div className="space-y-8">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sticky top-8 border border-white/20">
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Booking Summary</h2>
              
              {/* Coupon Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Apply Coupon</h3>
                  {data.serviceProviderRewards?.filter(reward => reward.isActive).length > 0 && (
                    <button
                      onClick={() => setShowRewards(true)}
                      className="text-sm text-purple-600 dark:text-pink-400 hover:underline font-medium"
                    >
                      View all offers
                    </button>
                  )}
                </div>
                
                {appliedCoupon ? (
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-green-500" size={20} />
                        <div>
                          <p className="font-semibold text-green-800 dark:text-green-200">{appliedCoupon.title}</p>
                          <p className="text-sm text-green-600 dark:text-green-400">
                            {appliedCoupon.discountValue}{appliedCoupon.discountType === 'SAR' ? ' SAR' : '%'} off
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-red-500 hover:text-red-700 transition-colors duration-200 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter coupon code"
                      className="flex-1 px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-purple-500 dark:focus:border-pink-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm"
                    />
                    <button
                      onClick={applyCoupon}
                      disabled={!couponInput.trim() || isApplyingCoupon}
                      className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:shadow-none"
                    >
                      {isApplyingCoupon ? '...' : 'Apply'}
                    </button>
                  </div>
                )}
              </div>
              
              {/* Selected Services */}
              <div className="space-y-4 mb-6">
                <h3 className="font-semibold text-lg text-gray-700 dark:text-gray-300">Selected Services:</h3>
                {Array.from(selectedServices).map(serviceId => {
                  const service = getAllServices().flatMap(s => s.subcategories || []).find(sub => sub.id === serviceId);
                  return service ? (
                    <div key={service.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                      <span className="text-gray-600 dark:text-gray-400 font-medium">{service.name}</span>
                      <span className="font-bold text-purple-600 dark:text-pink-400">
                        {service.amount} SAR
                      </span>
                    </div>
                  ) : null;
                })}
                {selectedServices.size === 0 && (
                  <div className="text-center py-6 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                    <p className="text-gray-500 dark:text-gray-400 font-medium">No services selected</p>
                  </div>
                )}
              </div>

              {/* Home Service Fee */}
              {requiresHomeService && (
                <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <Home size={18} className="text-purple-600 dark:text-pink-400" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">Home Service Fee</span>
                    </div>
                    <span className="font-bold text-purple-600 dark:text-pink-400">75 SAR</span>
                  </div>
                </div>
              )}

              {/* Date & Time */}
              {(selectedDate || selectedTime) && (
                <div className="space-y-3 mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
                  <div className="flex items-center space-x-3">
                    <Calendar size={20} className="text-purple-500" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  {selectedTime && (
                    <div className="flex items-center space-x-3">
                      <Clock size={20} className="text-purple-500" />
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {formatTimeToAMPM(selectedTime)}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{subtotal} SAR</span>
                </div>
                
                {appliedCoupon && discount > 0 && (
                  <div className="flex justify-between text-lg">
                    <span className="text-green-600 dark:text-green-400">Discount:</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">-{discount} SAR</span>
                  </div>
                )}
                
                <div className="border-t dark:border-gray-600 pt-3">
                  <div className="flex justify-between items-center text-2xl font-bold">
                    <span className="text-gray-800 dark:text-white">Total Amount:</span>
                    <span className="text-purple-600 dark:text-pink-400">{totalAmount} SAR</span>
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBooking}
                disabled={isBooking || selectedServices.size === 0 || !selectedDate || !selectedTime || !isDateAvailable(selectedDate)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-2xl hover:shadow-3xl text-lg"
              >
                {isBooking ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Processing Booking...</span>
                  </div>
                ) : (
                  <span>Book Appointment</span>
                )}
              </button>

              {/* Requirements */}
              <div className="mt-4 text-center">
                <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                  {selectedServices.size === 0 && (
                    <p>📍 Select at least one service</p>
                  )}
                  {selectedServices.size > 0 && !selectedDate && (
                    <p>📅 Choose a date</p>
                  )}
                  {selectedServices.size > 0 && selectedDate && !isDateAvailable(selectedDate) && (
                    <p>❌ Date not available</p>
                  )}
                  {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && !selectedTime && (
                    <p>🕒 Pick a time slot</p>
                  )}
                  {selectedServices.size > 0 && selectedDate && isDateAvailable(selectedDate) && selectedTime && (
                    <p className="text-green-600 dark:text-green-400 font-semibold">✅ Ready to book!</p>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Modals */}
      {showHomeServiceInfo && <HomeServiceInfoModal />}
      {showRewards && <RewardsModal />}
      {isGalleryOpen && <GalleryModal />}
      {isAwardsOpen && <AwardsModal />}

      {/* ==========================
    ⭐ CUSTOMER REVIEWS SECTION
    ========================== */}
<div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mt-10 border border-white/20">
  
  {/* Section Title */}
  <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-3">
    <Star className="text-yellow-400" size={28} />
    Customer Reviews
  </h2>

  {/* Rating Summary */}
  <RatingSummary serviceProviderPageId={data.service_provider.id} />

  {/* Divider */}
  <div className="my-8 border-t border-gray-200 dark:border-gray-700"></div>

  {/* Reviews */}
  <ReviewList 
    serviceProviderPageId={data.service_provider.id}
    currentUser={userData}
  />

</div>
    </div>
  );
};

export default BookingPage;
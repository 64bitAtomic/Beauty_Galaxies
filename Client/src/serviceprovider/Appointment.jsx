// import { use, useContext, useEffect } from 'react';
// import { useState } from 'react'
// import { toast } from 'react-toastify';
// import { AppContext } from '../context/AppContext';
// import axios from 'axios';

// const Appointment = () => {
//   const { ServiceProviderData } = useContext(AppContext);
//   const [appointments, setAppointments] = useState([])
//   const handleAppointment = async () => {
//     try {
//       const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/${ServiceProviderData.id}`);
//       if(response.data.success){
//         setAppointments(response.data.data);
//         console.log("Appointments data:", response.data.data);
//       }else{
//         toast.error("Failed to fetch appointments");
//       }
//      } catch (error) {
//       console.log(error) ;
//       toast.error("Something went wrong")
//     }
//   }
//   useEffect(() => {
//     handleAppointment();
//   }, [])
//   return (
//     <div>
//       <h1>hello Appointment</h1>
//       <p>{JSON.stringify(appointments)}</p>
//     </div>
//   )
// }

// export default Appointment

// import { useContext, useEffect, useState } from 'react';
// import { toast } from 'react-toastify';
// import { AppContext } from '../context/AppContext';
// import axios from 'axios';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Calendar, 
//   Clock, 
//   MapPin, 
//   User, 
//   Phone, 
//   Mail, 
//   Home, 
//   CreditCard,
//   X,
//   CalendarClock,
//   AlertCircle,
//   Eye,
//   EyeOff,
//   Lock,
//   CheckCircle,
//   Info,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';
// import dayjs from 'dayjs';

// // Theme colors from your configuration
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

// // Reschedule Form Component
// const RescheduleForm = ({ appointment, isOpen, onClose, onReschedule }) => {
//   const [formData, setFormData] = useState({
//     bookingDate: '',
//     time: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [availableTimeSlots, setAvailableTimeSlots] = useState([]);

//   // Generate time slots from 8:00 AM to 8:00 PM
//   const generateTimeSlots = () => {
//     const slots = [];
//     for (let hour = 8; hour <= 20; hour++) {
//       for (let minute = 0; minute < 60; minute += 30) {
//         const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
//         slots.push(timeString);
//       }
//     }
//     return slots;
//   };

//   // Check if a date is valid for booking (not in past and within next 3 months)
//   const isValidDate = (date) => {
//     const selectedDate = dayjs(date);
//     const today = dayjs().startOf('day');
//     const threeMonthsLater = today.add(3, 'month');
    
//     return selectedDate.isAfter(today) && selectedDate.isBefore(threeMonthsLater);
//   };

//   useEffect(() => {
//     if (isOpen && appointment) {
//       // Set initial form data from appointment
//       setFormData({
//         bookingDate: dayjs(appointment.bookingDate).format('YYYY-MM-DD'),
//         time: appointment.time
//       });
//       setAvailableTimeSlots(generateTimeSlots());
//     }
//   }, [isOpen, appointment]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // Validate form data
//       if (!formData.bookingDate || !formData.time) {
//         toast.error('Please select both date and time');
//         return;
//       }

//       if (!isValidDate(formData.bookingDate)) {
//         toast.error('Please select a valid date (within next 3 months)');
//         return;
//       }

//       // Call the reschedule API
//       const response = await axios.put(
//         `${import.meta.env.VITE_BACKEND_URL}/api/booking/${appointment.id}/reschedule`,
//         {
//           bookingDate: formData.bookingDate,
//           time: formData.time
//         }
//       );

//       if (response.data.success) {
//         toast.success('Appointment rescheduled successfully!');
//         onReschedule(appointment.id, {
//           bookingDate: formData.bookingDate,
//           time: formData.time
//         });
//         onClose();
//       } else {
//         toast.error(response.data.message || 'Failed to reschedule appointment');
//       }
//     } catch (error) {
//       console.error('Reschedule error:', error);
//       toast.error(error.response?.data?.message || 'Failed to reschedule appointment');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDateChange = (date) => {
//     setFormData(prev => ({
//       ...prev,
//       bookingDate: date
//     }));
//   };

//   const handleTimeChange = (time) => {
//     setFormData(prev => ({
//       ...prev,
//       time
//     }));
//   };

//   const getMinDate = () => {
//     return dayjs().add(1, 'day').format('YYYY-MM-DD');
//   };

//   const getMaxDate = () => {
//     return dayjs().add(3, 'month').format('YYYY-MM-DD');
//   };

//   if (!isOpen) return null;

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 20 }}
//         className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-md mx-auto shadow-2xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="p-6 border-b border-gray-200 dark:border-gray-700">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
//                 <CalendarClock className="w-5 h-5 text-white" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">
//                   Reschedule Appointment
//                 </h2>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">
//                   Select new date and time
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={onClose}
//               className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* Current Appointment Info */}
//         <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
//           <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Current Schedule</h3>
//           <div className="flex items-center gap-4 text-sm">
//             <div className="flex items-center gap-2">
//               <Calendar className="w-4 h-4 text-purple-600 dark:text-pink-400" />
//               <span className="text-gray-700 dark:text-gray-300">
//                 {dayjs(appointment.bookingDate).format('MMM D, YYYY')}
//               </span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Clock className="w-4 h-4 text-purple-600 dark:text-pink-400" />
//               <span className="text-gray-700 dark:text-gray-300">{appointment.time}</span>
//             </div>
//           </div>
//         </div>

//         {/* Reschedule Form */}
//         <form onSubmit={handleSubmit} className="p-6">
//           {/* Date Selection */}
//           <div className="mb-6">
//             <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
//               Select New Date
//             </label>
//             <div className="relative">
//               <input
//                 type="date"
//                 value={formData.bookingDate}
//                 onChange={(e) => handleDateChange(e.target.value)}
//                 min={getMinDate()}
//                 max={getMaxDate()}
//                 className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 transition-all duration-200"
//                 required
//               />
//               <Calendar className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
//             </div>
//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
//               Available dates: {getMinDate()} to {getMaxDate()}
//             </p>
//           </div>

//           {/* Time Selection */}
//           <div className="mb-6">
//             <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
//               Select New Time
//             </label>
//             <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
//               {availableTimeSlots.map((timeSlot) => (
//                 <button
//                   key={timeSlot}
//                   type="button"
//                   onClick={() => handleTimeChange(timeSlot)}
//                   className={`p-3 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
//                     formData.time === timeSlot
//                       ? 'border-purple-500 bg-purple-500 text-white shadow-lg scale-105'
//                       : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:border-purple-300 dark:hover:border-purple-600 hover:scale-105'
//                   }`}
//                 >
//                   {timeSlot}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Selected Date & Time Preview */}
//           {formData.bookingDate && formData.time && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800"
//             >
//               <div className="flex items-center gap-3">
//                 <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
//                 <div>
//                   <p className="font-semibold text-green-800 dark:text-green-300 text-sm">
//                     New Appointment Time
//                   </p>
//                   <p className="text-green-700 dark:text-green-400 text-sm">
//                     {dayjs(formData.bookingDate).format('dddd, MMMM D, YYYY')} at {formData.time}
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* Action Buttons */}
//           <div className="flex gap-3 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               disabled={loading}
//               className="flex-1 py-3 px-6 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 disabled:opacity-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading || !formData.bookingDate || !formData.time}
//               className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
//             >
//               {loading ? (
//                 <>
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   Rescheduling...
//                 </>
//               ) : (
//                 <>
//                   <CalendarClock className="w-4 h-4" />
//                   Confirm Reschedule
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </motion.div>
//     </motion.div>
//   );
// };

// // Main Appointment Component
// const Appointment = () => {
//   const { ServiceProviderData } = useContext(AppContext);
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [rescheduleAppointment, setRescheduleAppointment] = useState(null);
//   const [expandedContacts, setExpandedContacts] = useState(new Set());

//   console.log("ServiceProviderData:", ServiceProviderData);  

//   const handleAppointment = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/${ServiceProviderData.id}`
//       );
//       if (response.data.success) {
//         console.log("Appointments data:", response.data.data);
//         setAppointments(response.data.data);
//       } else {
//         toast.error("Failed to fetch appointments");
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReschedule = (appointment) => {
//     setRescheduleAppointment(appointment);
//   };

//   const handleRescheduleSuccess = (appointmentId, newData) => {
//     setAppointments(prev => prev.map(apt => 
//       apt.id === appointmentId 
//         ? { 
//             ...apt, 
//             bookingDate: newData.bookingDate,
//             time: newData.time,
//             updatedAt: new Date().toISOString()
//           }
//         : apt
//     ));
//     setRescheduleAppointment(null);
//   };

//   const handleCancel = async (appointmentId) => {
//     try {
//       if (window.confirm("Are you sure you want to cancel this appointment?")) {
//         try {
//           const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/cancel-booking`, { bookingId: appointmentId });
//           if (response.data.success) {
//             toast.success("Appointment cancelled successfully");
//             setAppointments(prev => prev.map(apt =>
//               apt.id === appointmentId
//                 ? { ...apt, status: 'CANCELLED' }
//                 : apt
//             ));
//           }
//           else {
//             toast.error(response.data.message || "Failed to cancel appointment");
//           }
//         } catch (error) {
//           console.error("Cancellation error:", error);
//           toast.error("Failed to cancel appointment");
//         }
//       }
//     } catch (error) {
//       console.error("Cancellation error:", error);
//       toast.error("Failed to cancel appointment");
//     }
//   };

//   const handleComplete = async (appointmentId) => {
//     try {
//       if (window.confirm("Are you sure you want to cancel this appointment?")) {
//         try {
//           const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/complete-booking`, { bookingId: appointmentId });
//           if (response.data.success) {
//             toast.success("Appointment cancelled successfully");
//             setAppointments(prev => prev.map(apt =>
//               apt.id === appointmentId
//                 ? { ...apt, status: 'COMPLETED' }
//                 : apt
//             ));
//           }
//           else {
//             toast.error(response.data.message || "Failed to cancel appointment");
//           }
//         } catch (error) {
//           console.error("Cancellation error:", error);
//           toast.error("Failed to cancel appointment");
//         }
//       }
//     } catch (error) {
//       console.error("Cancellation error:", error);
//       toast.error("Failed to cancel appointment");
//     }
//   };

//   const toggleContactVisibility = (appointmentId) => {
//     setExpandedContacts(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(appointmentId)) {
//         newSet.delete(appointmentId);
//       } else {
//         newSet.add(appointmentId);
//       }
//       return newSet;
//     });
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'PAID':
//         return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border border-green-200 dark:border-green-800';
//       case 'PENDING':
//         return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800';
//       case 'CANCELLED':
//         return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border border-red-200 dark:border-red-800';
//       case 'COMPLETED':
//         return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800';
//       default:
//         return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600';
//     }
//   };

//   const formatCurrency = (amount, currency) => {
//     return new Intl.NumberFormat('en-SA', {
//       style: 'currency',
//       currency: currency || 'SAR',
//     }).format(amount);
//   };

//   useEffect(() => {
//     handleAppointment();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 py-8">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="text-center">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//               className="rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto"
//             />
//             <p className="mt-4 text-purple-600 dark:text-pink-400 text-lg">Loading appointments...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 py-8">
//       <div className="max-w-7xl mx-auto px-4">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className={`text-3xl md:text-5xl font-bold ${colors.text.primary} mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent`}>
//             Your Appointments
//           </h1>
//           <p className={`text-lg md:text-xl ${colors.text.secondary} max-w-2xl mx-auto px-4`}>
//             Manage your schedule and access client contact information after payment completion
//           </p>
//         </motion.div>

//         {/* Information Banner */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-pink-200 dark:border-gray-700 shadow-lg mx-2 md:mx-0"
//         >
//           <div className="flex flex-col md:flex-row items-start gap-4">
//             <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
//               <Info className="w-5 h-5 md:w-6 md:h-6 text-white" />
//             </div>
//             <div className="flex-1">
//               <h3 className={`text-base md:text-lg font-semibold ${colors.text.primary} mb-2`}>
//                 Client Contact Information
//               </h3>
//               <p className={`${colors.text.secondary} mb-2 text-sm md:text-base`}>
//                 Client contact details are automatically revealed once the payment is completed. 
//                 You can reschedule appointments by clicking the "Reschedule" button.
//               </p>
//               <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-xs md:text-sm">
//                 <div className="flex items-center gap-2">
//                   <Lock className="w-3 h-3 md:w-4 md:h-4 text-yellow-500" />
//                   <span className={colors.text.secondary}>Hidden during pending payment</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
//                   <span className={colors.text.secondary}>Visible after payment completion</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Appointments Grid */}
//         <div className="grid gap-6 md:gap-8 md:grid-cols-2 xl:grid-cols-3 px-2 md:px-0">
//           <AnimatePresence>
//             {appointments.map((appointment, index) => (
//               <motion.div
//                 key={appointment.id}
//                 initial={{ opacity: 0, scale: 0.9, y: 20 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.9, y: -20 }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -5, scale: 1.02 }}
//                 className={`bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} rounded-3xl shadow-2xl overflow-hidden border-2 border-pink-200 dark:border-gray-700 backdrop-blur-sm`}
//               >
//                 {/* Header with Status */}
//                 <div className="p-4 md:p-6 border-b border-pink-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50">
//                   <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-4">
//                     <div className="flex-1">
//                       <h3 className={`text-lg md:text-xl font-bold ${colors.text.primary} mb-2 line-clamp-1`}>
//                         {appointment.provider}
//                       </h3>
//                       <div className={`flex flex-col sm:flex-row sm:items-center gap-2 ${colors.text.secondary}`}>
//                         <div className="flex items-center gap-1">
//                           <Calendar className="w-3 h-3 md:w-4 md:h-4" />
//                           <span className="text-xs md:text-sm font-medium">
//                             {dayjs(appointment.bookingDate).format('MMM D, YYYY')}
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-1">
//                           <Clock className="w-3 h-3 md:w-4 md:h-4" />
//                           <span className="text-xs md:text-sm font-medium">{appointment.time}</span>
//                         </div>
//                       </div>
//                     </div>
//                     <span className={`px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold ${getStatusColor(appointment.status)} shadow-sm self-start`}>
//                       {appointment.status}
//                     </span>
//                   </div>

//                   {/* Client Info */}
//                   <div className="flex items-center gap-3 md:gap-4">
//                     <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
//                       <User className="w-4 h-4 md:w-6 md:h-6 text-white" />
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="font-bold text-gray-800 dark:text-gray-200 text-base md:text-lg truncate">
//                         {appointment.client.name}
//                       </p>
//                       <p className={`text-xs md:text-sm ${colors.text.secondary} flex flex-wrap items-center gap-1 md:gap-2`}>
//                         <span>{appointment.bookingServices.length} services</span>
//                         {appointment.requiresHomeService && (
//                           <span className="flex items-center gap-1">
//                             <Home className="w-3 h-3" />
//                             Home Service
//                           </span>
//                         )}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Services List */}
//                 <div className="p-4 md:p-6">
//                   <h4 className={`font-bold ${colors.text.primary} mb-3 md:mb-4 text-base md:text-lg flex items-center gap-2`}>
//                     <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-purple-500 rounded-full"></div>
//                     Services Booked
//                   </h4>
//                   <div className="space-y-2 md:space-y-3">
//                     {appointment.bookingServices.map((service) => (
//                       <motion.div
//                         key={service.id}
//                         whileHover={{ x: 4 }}
//                         className="flex justify-between items-center py-2 px-3 rounded-lg bg-white/50 dark:bg-gray-800/50 border border-pink-100 dark:border-gray-600"
//                       >
//                         <span className="text-gray-700 dark:text-gray-300 text-xs md:text-sm font-medium truncate flex-1 mr-2">
//                           {service.namw}
//                         </span>
//                         <span className={`font-bold ${colors.text.primary} text-xs md:text-sm whitespace-nowrap`}>
//                           {formatCurrency(service.amount, appointment.currency)}
//                         </span>
//                       </motion.div>
//                     ))}
//                   </div>

//                   {/* Total Amount */}
//                   <motion.div 
//                     whileHover={{ scale: 1.02 }}
//                     className="flex justify-between items-center mt-4 md:mt-6 pt-3 md:pt-4 border-t-2 border-pink-200 dark:border-gray-600"
//                   >
//                     <span className="font-bold text-gray-800 dark:text-gray-200 text-base md:text-lg">
//                       Total Amount
//                     </span>
//                     <span className={`text-lg md:text-xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent`}>
//                       {formatCurrency(appointment.totalAmount, appointment.currency)}
//                     </span>
//                   </motion.div>
//                 </div>

//                 {/* Contact Information Section */}
//                 <div className="border-t border-pink-300 dark:border-gray-600">
//                   {appointment.status === 'PAID' ? (
//                     <motion.div
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       className="bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800"
//                     >
//                       <button
//                         onClick={() => toggleContactVisibility(appointment.id)}
//                         className="w-full p-3 md:p-4 flex items-center justify-between hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
//                       >
//                         <div className="flex items-center gap-2 md:gap-3">
//                           <div className="w-8 h-8 md:w-10 md:h-10 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
//                             <CheckCircle className="w-3 h-3 md:w-5 md:h-5 text-green-600 dark:text-green-400" />
//                           </div>
//                           <div className="text-left">
//                             <h4 className={`font-bold ${colors.text.primary} text-sm md:text-base`}>
//                               Client Contact
//                             </h4>
//                             <p className="text-xs md:text-sm text-green-600 dark:text-green-400">
//                               Payment completed • Tap to {expandedContacts.has(appointment.id) ? 'hide' : 'view'}
//                             </p>
//                           </div>
//                         </div>
//                         {expandedContacts.has(appointment.id) ? (
//                           <EyeOff className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
//                         ) : (
//                           <Eye className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
//                         )}
//                       </button>

//                       <AnimatePresence>
//                         {expandedContacts.has(appointment.id) && (
//                           <motion.div
//                             initial={{ height: 0, opacity: 0 }}
//                             animate={{ height: 'auto', opacity: 1 }}
//                             exit={{ height: 0, opacity: 0 }}
//                             transition={{ duration: 0.3 }}
//                             className="overflow-hidden"
//                           >
//                             <div className="p-3 md:p-4 space-y-2 md:space-y-3 bg-white/50 dark:bg-gray-800/50">
//                               <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
//                                 <Mail className="w-3 h-3 md:w-4 md:h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                                 <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300 break-all">
//                                   {appointment.client.email}
//                                 </span>
//                               </div>
//                               <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
//                                 <Phone className="w-3 h-3 md:w-4 md:h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                                 <span className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
//                                   {appointment.client.phone}
//                                 </span>
//                               </div>
//                               <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
//                                 <MapPin className="w-3 h-3 md:w-4 md:h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                                 <div className="text-xs md:text-sm text-gray-700 dark:text-gray-300">
//                                   <div>{appointment.client.address1}</div>
//                                   {appointment.client.address2 && (
//                                     <div>{appointment.client.address2}</div>
//                                   )}
//                                 </div>
//                               </div>
//                             </div>
//                           </motion.div>
//                         )}
//                       </AnimatePresence>
//                     </motion.div>
//                   ) : (
//                     <div className="p-3 md:p-4 bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800">
//                       <div className="flex items-center gap-2 md:gap-3">
//                         <div className="w-8 h-8 md:w-10 md:h-10 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center">
//                           <Lock className="w-3 h-3 md:w-5 md:h-5 text-yellow-600 dark:text-yellow-400" />
//                         </div>
//                         <div>
//                           <h4 className={`font-bold ${colors.text.primary} text-sm md:text-base`}>
//                             Contact Information Locked
//                           </h4>
//                           <p className="text-xs md:text-sm text-yellow-600 dark:text-yellow-400">
//                             Will be available after client completes payment
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Action Buttons */}
//                   <div className="p-4 md:p-6">
//                     <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
//                       <motion.button
//                         whileHover={{ scale: 1.05, y: -2 }}
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() => handleReschedule(appointment)}
//                         className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm md:text-base"
//                       >
//                         <CalendarClock className="w-3 h-3 md:w-5 md:h-5" />
//                         Reschedule
//                       </motion.button>
//                       <motion.button
//                         whileHover={{ scale: 1.05, y: -2 }}
//                         whileTap={{ scale: 0.95 }}
//                         onClick={() => handleCancel(appointment.id)}
//                         className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-bold hover:from-gray-600 hover:to-gray-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm md:text-base"
//                       >
//                         <X className="w-3 h-3 md:w-5 md:h-5" />
//                         Cancel
//                       </motion.button>

//                       <button onClick={()=> handleComplete(appointment.id)}> Completed </button>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* Empty State */}
//         {appointments.length === 0 && !loading && (
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-center py-12 md:py-16 px-4"
//           >
//             <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center shadow-2xl">
//               <Calendar className="w-12 h-12 md:w-16 md:h-16 text-purple-600 dark:text-pink-400" />
//             </div>
//             <h3 className={`text-2xl md:text-3xl font-bold ${colors.text.primary} mb-4`}>
//               No Appointments Scheduled
//             </h3>
//             <p className={`text-lg md:text-xl ${colors.text.secondary} max-w-md mx-auto mb-8`}>
//               When you have appointments, they will appear here along with client contact information after payment.
//             </p>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleAppointment}
//               className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 md:px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-200 text-sm md:text-base"
//             >
//               Refresh Appointments
//             </motion.button>
//           </motion.div>
//         )}
//       </div>

//       {/* Reschedule Form Modal */}
//       <RescheduleForm
//         appointment={rescheduleAppointment}
//         isOpen={!!rescheduleAppointment}
//         onClose={() => setRescheduleAppointment(null)}
//         onReschedule={handleRescheduleSuccess}
//       />
//     </div>
//   );
// };

// export default Appointment;


// src/components/Appointment.jsx
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  X,
  CalendarClock,
  Eye,
  EyeOff,
  Lock,
  CheckCircle,
  Info,
} from "lucide-react";
import dayjs from "dayjs";

/* -------------------------
   configuration & helpers
   ------------------------- */

// Time slots generator (30-min increments 08:00 - 20:00)
const generateTimeSlots = (() => {
  const slots = [];
  for (let hour = 8; hour <= 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour.toString().padStart(2, "0")}:${minute
        .toString()
        .padStart(2, "0")}`;
      slots.push(timeString);
    }
  }
  return () => slots; // stable reference
})();

const getMinDate = () => dayjs().add(1, "day").format("YYYY-MM-DD");
const getMaxDate = () => dayjs().add(3, "month").format("YYYY-MM-DD");
const isValidDate = (val) => {
  if (!val) return false;
  const selectedDate = dayjs(val);
  const today = dayjs().startOf("day");
  const threeMonths = today.add(3, "month");
  return selectedDate.isAfter(today) && selectedDate.isBefore(threeMonths);
};

const formatCurrency = (amount, currency = "SAR") =>
  new Intl.NumberFormat("en-SA", { style: "currency", currency }).format(amount);

/* -------------------------
   Colors config
   ------------------------- */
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
};

/* -------------------------
   ServiceItem (memoized)
   ------------------------- */
// Helper to safely get service name
const getServiceName = (service) =>
  service?.name ??
  service?.serviceName ??
  service?.namw ?? // in case your backend is still sending this typo
  service?.service?.name ??
  service?.service?.serviceName ??
  "Service";

const ServiceItem = React.memo(function ServiceItem({ service, currency }) {
  const label = getServiceName(service);

  return (
    <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
      <span className="text-gray-800 dark:text-gray-200 text-xs md:text-sm font-medium truncate flex-1 mr-2">
        {label}
      </span>
      <span className="font-semibold text-purple-700 dark:text-pink-200 text-xs md:text-sm whitespace-nowrap">
        {new Intl.NumberFormat("en-SA", {
          style: "currency",
          currency: currency || "SAR",
        }).format(service.amount)}
      </span>
    </div>
  );
});

/* -------------------------
   RescheduleForm (memoized)
   ------------------------- */
const RescheduleForm = React.memo(function RescheduleForm({
  appointment,
  isOpen,
  onClose,
  onReschedule,
}) {
  const times = useMemo(() => generateTimeSlots(), []);
  const [formData, setFormData] = useState({ bookingDate: "", time: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && appointment) {
      setFormData({
        bookingDate: dayjs(appointment.bookingDate).format("YYYY-MM-DD"),
        time: appointment.time || "",
      });
    } else if (!isOpen) {
      setFormData({ bookingDate: "", time: "" });
    }
  }, [isOpen, appointment]);

  const handleDateChange = useCallback((val) => {
    setFormData((s) => ({ ...s, bookingDate: val }));
  }, []);

  const handleTimeChange = useCallback((val) => {
    setFormData((s) => ({ ...s, time: val }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!formData.bookingDate || !formData.time) {
        toast.error("Please select both date and time");
        return;
      }
      if (!isValidDate(formData.bookingDate)) {
        toast.error("Please select a valid date (within next 3 months)");
        return;
      }

      setLoading(true);
      try {
        const response = await axios.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/booking/${appointment.id}/reschedule`,
          { bookingDate: formData.bookingDate, time: formData.time }
        );
        if (response.data?.success) {
          toast.success("Appointment rescheduled successfully!");
          onReschedule(appointment.id, {
            bookingDate: formData.bookingDate,
            time: formData.time,
          });
          onClose();
        } else {
          toast.error(response.data?.message || "Failed to reschedule appointment");
        }
      } catch (err) {
        console.error("Reschedule error:", err);
        toast.error(err?.response?.data?.message || "Failed to reschedule appointment");
      } finally {
        setLoading(false);
      }
    },
    [formData.bookingDate, formData.time, appointment, onClose, onReschedule]
  );

  return (
    <AnimatePresence>
      {isOpen && appointment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 10, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md mx-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Reschedule appointment"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <CalendarClock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                      Reschedule Appointment
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Select new date and time
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  aria-label="Close reschedule"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current info */}
            <div className="p-5 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Current Schedule
              </h3>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-600 dark:text-pink-400" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {dayjs(appointment.bookingDate).format("MMM D, YYYY")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-600 dark:text-pink-400" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {appointment.time}
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-5">
              {/* Date */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Select New Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={formData.bookingDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    min={getMinDate()}
                    max={getMaxDate()}
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 transition-all duration-150"
                    required
                  />
                  <Calendar className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Available dates: {getMinDate()} to {getMaxDate()}
                </p>
              </div>

              {/* Time */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Select New Time
                </label>
                <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                  {times.map((timeSlot) => {
                    const active = formData.time === timeSlot;
                    return (
                      <button
                        key={timeSlot}
                        type="button"
                        onClick={() => handleTimeChange(timeSlot)}
                        className={`p-3 rounded-lg border-2 text-sm font-medium transition-all duration-150 ${
                          active
                            ? "border-purple-500 bg-purple-500 text-white shadow-sm scale-105"
                            : "border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:border-purple-300 dark:hover:border-purple-600 hover:scale-105"
                        }`}
                      >
                        {timeSlot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preview */}
              {formData.bookingDate && formData.time && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.18 }}
                  className="mb-5 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-800 dark:text-green-300 text-sm">
                        New Appointment Time
                      </p>
                      <p className="text-green-700 dark:text-green-400 text-sm">
                        {dayjs(formData.bookingDate).format("dddd, MMMM D, YYYY")} at{" "}
                        {formData.time}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="flex-1 py-3 px-5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-150 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !formData.bookingDate || !formData.time}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-5 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 flex items-center justify-center gap-2 shadow"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Rescheduling...
                    </>
                  ) : (
                    <>
                      <CalendarClock className="w-4 h-4" />
                      Confirm Reschedule
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

/* -------------------------
   AppointmentCard (NEW professional design)
   ------------------------- */


// const AppointmentCard = React.memo(function AppointmentCard({
//   appointment,
//   onRescheduleClick,
//   onCancel,
//   onComplete,
//   expanded,
//   toggleExpanded,
// }) {
//   const isCompleted = appointment.status === "COMPLETED";
//   const isPaidOrCompleted =
//     appointment.status === "PAID" || appointment.status === "COMPLETED";

//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, scale: 0.985, y: 8 }}
//       animate={{ opacity: 1, scale: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.98, y: -10 }}
//       whileHover={{ y: -4, scale: 1.01 }}
//       transition={{ duration: 0.18 }}
//       className="relative rounded-2xl bg-white/90 dark:bg-gray-900/90 shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
//     >
//       {/* Top accent bar */}
//       <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500" />

//       {/* Header */}
//       <div className="p-4 md:p-5 border-b border-gray-100 dark:border-gray-800">
//         <div className="flex flex-col gap-3">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <h3
//                 className={`text-lg md:text-xl font-semibold ${colors.text.primary} truncate`}
//               >
//                 {appointment.provider}
//               </h3>
//               <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
//                 Service Provider
//               </p>
//             </div>

//             <span
//               className={`px-3 py-1 rounded-full text-xs font-bold self-start ${getStatusColor(
//                 appointment.status
//               )}`}
//             >
//               {appointment.status}
//             </span>
//           </div>

//           <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
//             <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
//               <Calendar className="w-3 h-3" />
//               <span className="font-medium">
//                 {dayjs(appointment.bookingDate).format("MMM D, YYYY")}
//               </span>
//             </div>
//             <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
//               <Clock className="w-3 h-3" />
//               <span className="font-medium">{appointment.time}</span>
//             </div>
//             {appointment.requiresHomeService && (
//               <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 border border-purple-100 dark:border-purple-700 text-purple-700 dark:text-purple-200">
//                 <Home className="w-3 h-3" />
//                 <span className="font-medium text-xs">Home Service</span>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Client Row */}
//         <div className="flex items-center gap-3 mt-4">
//           <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md">
//             <User className="w-5 h-5 text-white" />
//           </div>
//           <div className="min-w-0">
//             <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">
//               {appointment.client.name}
//             </p>
//             <p className="text-xs text-gray-500 dark:text-gray-400">
//               {appointment.bookingServices.length} service
//               {appointment.bookingServices.length !== 1 && "s"} booked
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Body: services & total */}
//       <div className="p-4 md:p-5">
//         <div className="flex items-center justify-between mb-3">
//           <h4
//             className={`font-semibold ${colors.text.primary} text-sm md:text-base flex items-center gap-2`}
//           >
//             <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-500" />
//             Services
//           </h4>
//           <span className="text-xs text-gray-500 dark:text-gray-400">
//             {appointment.bookingServices.length} item
//             {appointment.bookingServices.length !== 1 && "s"}
//           </span>
//         </div>

//         <div className="space-y-2 md:space-y-3">
//           {appointment.bookingServices.map((svc) => (
//             <ServiceItem
//               key={svc.id}
//               service={svc}
//               currency={appointment.currency}
//             />
//           ))}
//         </div>

//         <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
//           <div className="flex flex-col">
//             <span className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
//               Total Amount
//             </span>
//             <span className="font-semibold text-gray-900 dark:text-gray-100 text-base md:text-lg">
//               {formatCurrency(appointment.totalAmount, appointment.currency)}
//             </span>
//           </div>
//           <div className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500">
//             <span className="text-xs font-semibold text-white">
//               {isCompleted ? "Completed" : "Paid Summary"}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Contact / lock */}
//       <div className="border-t border-gray-100 dark:border-gray-800">
//         {isPaidOrCompleted ? (
//           <div>
//             <button
//               onClick={() => toggleExpanded(appointment.id)}
//               className="w-full p-3 md:p-4 flex items-center justify-between hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
//               aria-expanded={expanded}
//             >
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 md:w-9 md:h-9 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
//                   <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600 dark:text-green-400" />
//                 </div>
//                 <div className="text-left">
//                   <h4
//                     className={`font-semibold ${colors.text.primary} text-sm md:text-base`}
//                   >
//                     Client Contact
//                   </h4>
//                   <p className="text-xs md:text-sm text-green-600 dark:text-green-400">
//                     {isCompleted ? "Appointment completed" : "Payment completed"} • Tap
//                     to {expanded ? "hide" : "view"}
//                   </p>
//                 </div>
//               </div>
//               {expanded ? (
//                 <EyeOff className="w-5 h-5 text-green-600" />
//               ) : (
//                 <Eye className="w-5 h-5 text-green-600" />
//               )}
//             </button>

//             <AnimatePresence>
//               {expanded && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   transition={{ duration: 0.22 }}
//                   className="overflow-hidden px-3 md:px-4 pb-3 md:pb-4 bg-gray-50/70 dark:bg-gray-900/60 space-y-2"
//                 >
//                   <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
//                     <Mail className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                     <span className="text-xs md:text-sm text-gray-800 dark:text-gray-200 break-all">
//                       {appointment.client.email}
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
//                     <Phone className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                     <span className="text-xs md:text-sm text-gray-800 dark:text-gray-200">
//                       {appointment.client.phone}
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
//                     <MapPin className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
//                     <div className="text-xs md:text-sm text-gray-800 dark:text-gray-200">
//                       <div>{appointment.client.address1}</div>
//                       {appointment.client.address2 && (
//                         <div>{appointment.client.address2}</div>
//                       )}
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         ) : (
//           <div className="p-3 md:p-4 bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800">
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 md:w-9 md:h-9 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center">
//                 <Lock className="w-4 h-4 md:w-5 md:h-5 text-yellow-600 dark:text-yellow-400" />
//               </div>
//               <div>
//                 <h4
//                   className={`font-semibold ${colors.text.primary} text-sm md:text-base`}
//                 >
//                   Contact Information Locked
//                 </h4>
//                 <p className="text-xs md:text-sm text-yellow-600 dark:text-yellow-400">
//                   Will be available after client completes payment
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Actions */}
//         <div className="p-4 md:p-5">
//           <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
//             <button
//               onClick={() => onRescheduleClick(appointment)}
//               disabled={isCompleted}
//               className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-150 flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <CalendarClock className="w-4 h-4 md:w-5 md:h-5" />
//               Reschedule
//             </button>

//             <button
//               onClick={() => onCancel(appointment.id)}
//               disabled={isCompleted}
//               className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transition-all duration-150 flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <X className="w-4 h-4 md:w-5 md:h-5" />
//               Cancel
//             </button>

//             <button
//               onClick={() => onComplete(appointment.id)}
//               disabled={isCompleted}
//               className="flex flex-1 bg-green-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:bg-green-600 transition-all duration-150 items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
//               {isCompleted ? "Completed" : "Mark Completed"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// });


const AppointmentCard = React.memo(function AppointmentCard({
  appointment,
  onRescheduleClick,
  onCancel,
  onComplete,
  expanded,
  toggleExpanded,
}) {
  const isCompleted = appointment.status === "COMPLETED";
  const isPaid = appointment.status === "PAID";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.985, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -10 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.18 }}
      className="relative rounded-2xl bg-white/90 dark:bg-gray-900/90 shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500" />

      {/* Header */}
      <div className="p-4 md:p-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`text-lg md:text-xl font-semibold ${colors.text.primary} truncate`}
              >
                {appointment.provider}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Service Provider
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-bold self-start ${getStatusColor(
                appointment.status
              )}`}
            >
              {appointment.status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
              <Calendar className="w-3 h-3" />
              <span className="font-medium">
                {dayjs(appointment.bookingDate).format("MMM D, YYYY")}
              </span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
              <Clock className="w-3 h-3" />
              <span className="font-medium">{appointment.time}</span>
            </div>
            {appointment.requiresHomeService && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 dark:bg-purple-900/30 border border-purple-100 dark:border-purple-700 text-purple-700 dark:text-purple-200">
                <Home className="w-3 h-3" />
                <span className="font-medium text-xs">Home Service</span>
              </div>
            )}
          </div>
        </div>

        {/* Client Row */}
        <div className="flex items-center gap-3 mt-4">
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">
              {appointment.client.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {appointment.bookingServices.length} service
              {appointment.bookingServices.length !== 1 && "s"} booked
            </p>
          </div>
        </div>
      </div>

      {/* Body: services & total */}
      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between mb-3">
          <h4
            className={`font-semibold ${colors.text.primary} text-sm md:text-base flex items-center gap-2`}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-500" />
            Services
          </h4>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {appointment.bookingServices.length} item
            {appointment.bookingServices.length !== 1 && "s"}
          </span>
        </div>

        <div className="space-y-2 md:space-y-3">
          {appointment.bookingServices.map((svc) => (
            <ServiceItem
              key={svc.id}
              service={svc}
              currency={appointment.currency}
            />
          ))}
        </div>

        <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Total Amount
            </span>
            <span className="font-semibold text-gray-900 dark:text-gray-100 text-base md:text-lg">
              {formatCurrency(appointment.totalAmount, appointment.currency)}
            </span>
          </div>
          <div className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500">
            <span className="text-xs font-semibold text-white">
              {isCompleted ? "Completed" : "Paid Summary"}
            </span>
          </div>
        </div>
      </div>

      {/* Contact / lock section */}
      <div className="border-t border-gray-100 dark:border-gray-800">
        {isPaid ? (
          // ONLY PAID: show contact + toggle + details
          <div>
            <button
              onClick={() => toggleExpanded(appointment.id)}
              className="w-full p-3 md:p-4 flex items-center justify-between hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
              aria-expanded={expanded}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 md:w-9 md:h-9 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="text-left">
                  <h4
                    className={`font-semibold ${colors.text.primary} text-sm md:text-base`}
                  >
                    Client Contact
                  </h4>
                  <p className="text-xs md:text-sm text-green-600 dark:text-green-400">
                    Payment completed • Tap to {expanded ? "hide" : "view"}
                  </p>
                </div>
              </div>
              {expanded ? (
                <EyeOff className="w-5 h-5 text-green-600" />
              ) : (
                <Eye className="w-5 h-5 text-green-600" />
              )}
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden px-3 md:px-4 pb-3 md:pb-4 bg-gray-50/70 dark:bg-gray-900/60 space-y-2"
                >
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
                    <Mail className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-800 dark:text-gray-200 break-all">
                      {appointment.client.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
                    <Phone className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-800 dark:text-gray-200">
                      {appointment.client.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
                    <MapPin className="w-4 h-4 text-purple-600 dark:text-pink-400 flex-shrink-0" />
                    <div className="text-xs md:text-sm text-gray-800 dark:text-gray-200">
                      <div>{appointment.client.address1}</div>
                      {appointment.client.address2 && (
                        <div>{appointment.client.address2}</div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          // COMPLETED / PENDING / CANCELLED: show only lock/info (NO client details)
          <div className="p-3 md:p-4 bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-9 md:h-9 bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center">
                <Lock className="w-4 h-4 md:w-5 md:h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h4
                  className={`font-semibold ${colors.text.primary} text-sm md:text-base`}
                >
                  {isCompleted
                    ? "Contact Details Hidden"
                    : "Contact Information Locked"}
                </h4>
                <p className="text-xs md:text-sm text-yellow-600 dark:text-yellow-400">
                  {isCompleted
                    ? "Client details are not visible after appointment completion."
                    : "Will be available after client completes payment."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="p-4 md:p-5">
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
            <button
              onClick={() => onRescheduleClick(appointment)}
              disabled={isCompleted}
              className="w-full sm:flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-150 flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CalendarClock className="w-4 h-4 md:w-5 md:h-5" />
              Reschedule
            </button>

            <button
              onClick={() => onCancel(appointment.id)}
              disabled={isCompleted}
              className="w-full sm:flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:from-gray-600 hover:to-gray-700 transition-all duration-150 flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <X className="w-4 h-4 md:w-5 md:h-5" />
              Cancel
            </button>

            <button
              onClick={() => onComplete(appointment.id)}
              disabled={isCompleted}
              className="w-full sm:flex-1 bg-green-500 text-white py-2 md:py-3 px-4 md:px-6 rounded-xl font-semibold hover:bg-green-600 transition-all duration-150 flex items-center justify-center gap-2 text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
              {isCompleted ? "Completed" : "Mark Completed"}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

/* -------------------------
   Utility: status color
   ------------------------- */
function getStatusColor(status) {
  switch (status) {
    case "PAID":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border border-green-200 dark:border-green-800";
    case "PENDING":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-800";
    case "CANCELLED":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border border-red-200 dark:border-red-800";
    case "COMPLETED":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600";
  }
}

/* -------------------------
   Main Appointment component
   ------------------------- */
const Appointment = () => {
  const { ServiceProviderData } = useContext(AppContext) || {};
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rescheduleAppointment, setRescheduleAppointment] = useState(null);
  const [expandedContacts, setExpandedContacts] = useState(() => new Set());

  // fetch appointments (abortable)
  useEffect(() => {
    if (!ServiceProviderData?.id) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/${ServiceProviderData.id}`,
          { signal: controller.signal }
        );
        if (response?.data?.success) {
          setAppointments(response.data.data || []);
        } else {
          toast.error(response?.data?.message || "Failed to fetch appointments");
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.error("fetch appointments:", err);
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ServiceProviderData?.id]);

  const handleRescheduleClick = useCallback(
    (appointment) => setRescheduleAppointment(appointment),
    []
  );

  const handleRescheduleSuccess = useCallback((appointmentId, newData) => {
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId
          ? { ...apt, ...newData, updatedAt: new Date().toISOString() }
          : apt
      )
    );
    setRescheduleAppointment(null);
  }, []);

  const handleCancel = useCallback(async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/cancel-booking`,
        { bookingId: appointmentId }
      );
      if (response?.data?.success) {
        toast.success("Appointment cancelled successfully");
        setAppointments((prev) =>
          prev.map((apt) =>
            apt.id === appointmentId ? { ...apt, status: "CANCELLED" } : apt
          )
        );
      } else {
        toast.error(response?.data?.message || "Failed to cancel appointment");
      }
    } catch (err) {
      console.error("Cancellation error:", err);
      toast.error("Failed to cancel appointment");
    }
  }, []);

  const handleComplete = useCallback(async (appointmentId) => {
    if (!window.confirm("Mark appointment as completed?")) return;
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/complete-booking`,
        { bookingId: appointmentId }
      );
      if (response?.data?.success) {
        toast.success("Appointment marked completed");
        setAppointments((prev) =>
          prev.map((apt) =>
            apt.id === appointmentId ? { ...apt, status: "COMPLETED" } : apt
          )
        );
      } else {
        toast.error(response?.data?.message || "Failed to complete appointment");
      }
    } catch (err) {
      console.error("Complete booking error:", err);
      toast.error("Failed to complete appointment");
    }
  }, []);

  const toggleContactVisibility = useCallback((id) => {
    setExpandedContacts((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  }, []);

  const refreshAppointments = useCallback(async () => {
    if (!ServiceProviderData?.id) return;
    setLoading(true);
    try {
      const resp = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/booking/service-provider/${ServiceProviderData.id}`
      );
      if (resp?.data?.success) setAppointments(resp.data.data || []);
      else toast.error(resp?.data?.message || "Failed to refresh appointments");
    } catch (err) {
      console.error("refresh error:", err);
      toast.error("Failed to refresh appointments");
    } finally {
      setLoading(false);
    }
  }, [ServiceProviderData?.id]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto"
          />
          <p className="mt-4 text-purple-600 dark:text-pink-400 text-lg">
            Loading appointments...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1
            className={`text-3xl md:text-5xl font-bold ${colors.text.primary} mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent`}
          >
            Your Appointments
          </h1>
          <p
            className={`text-lg md:text-xl ${colors.text.secondary} max-w-2xl mx-auto px-4`}
          >
            Manage your schedule and access client contact information after payment
            completion
          </p>
        </motion.div>

        {/* Info Banner */}
        <div className="mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-pink-200 dark:border-gray-700 shadow-lg mx-2 md:mx-0">
          <div className="flex flex-col md:flex-row items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Info className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3
                className={`text-base md:text-lg font-semibold ${colors.text.primary} mb-2`}
              >
                Client Contact Information
              </h3>
              <p
                className={`${colors.text.secondary} mb-2 text-sm md:text-base`}
              >
                Client contact details are automatically revealed once the payment is
                completed. You can reschedule appointments by clicking the
                &quot;Reschedule&quot; button.
              </p>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-xs md:text-sm">
                <div className="flex items-center gap-2">
                  <Lock className="w-3 h-3 md:w-4 md:h-4 text-yellow-500" />
                  <span className={colors.text.secondary}>
                    Hidden during pending payment
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-500" />
                  <span className={colors.text.secondary}>
                    Visible after payment completion
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:gap-8 md:grid-cols-2 xl:grid-cols-3 px-2 md:px-0">
          <AnimatePresence>
            {appointments.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                onRescheduleClick={handleRescheduleClick}
                onCancel={handleCancel}
                onComplete={handleComplete}
                expanded={expandedContacts.has(apt.id)}
                toggleExpanded={toggleContactVisibility}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {appointments.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 md:py-16 px-4"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center shadow-2xl">
              <Calendar className="w-12 h-12 md:w-16 md:h-16 text-purple-600 dark:text-pink-400" />
            </div>
            <h3
              className={`text-2xl md:text-3xl font-bold ${colors.text.primary} mb-4`}
            >
              No Appointments Scheduled
            </h3>
            <p
              className={`text-lg md:text-xl ${colors.text.secondary} max-w-md mx-auto mb-8`}
            >
              When you have appointments, they will appear here along with client
              contact information after payment.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={refreshAppointments}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 md:px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-150 text-sm md:text-base"
            >
              Refresh Appointments
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Reschedule Modal */}
      <RescheduleForm
        appointment={rescheduleAppointment}
        isOpen={!!rescheduleAppointment}
        onClose={() => setRescheduleAppointment(null)}
        onReschedule={handleRescheduleSuccess}
      />
    </div>
  );
};

export default Appointment;

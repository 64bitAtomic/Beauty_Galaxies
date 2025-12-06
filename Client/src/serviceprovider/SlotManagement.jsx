// // components/SlotManagement.jsx
// import { useState, useEffect, useContext } from "react";
// import { motion } from "framer-motion";
// import { 
//   FiCalendar, 
//   FiClock, 
//   FiUser, 
//   FiLock, 
//   FiUnlock, 
//   FiSave,
//   FiX,
//   FiPlus
// } from "react-icons/fi";
// import { AppContext } from "../context/AppContext";

// const SlotManagement = ({ isLocked }) => {
//     const {ServiceProviderData} = useContext(AppContext);
//     const serviceProviderId = ServiceProviderData?.id;
//   const [availability, setAvailability] = useState([]);
//   const [dateExceptions, setDateExceptions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedDate, setSelectedDate] = useState("");
//   const [newException, setNewException] = useState({
//     date: "",
//     start_time: "",
//     end_time: "",
//     is_blocked: false,
//     reason: ""
//   });

//   // Load availability data
//   useEffect(() => {
//     fetchAvailability();
//     fetchDateExceptions();
//   }, [serviceProviderId]);

//   console.log("Service Provider ID:", ServiceProviderData?.id);
//   const fetchAvailability = async () => {
//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}`
//       );
//       const data = await response.json();
//       console.log("Fetched availability data:", data);
//       if (data.success) {
//         setAvailability(data.data);
//       }
//     } catch (error) {
//       console.error("Error fetching availability:", error);
//     }
//   };

//   const fetchDateExceptions = async () => {
//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}/exceptions`
//       );
//       const data = await response.json();
//       if (data.success) {
//         setDateExceptions(data.data);
//       }
//     } catch (error) {
//       console.error("Error fetching exceptions:", error);
//     }
//   };

//   // Toggle slot active/inactive
//   const toggleSlot = async (slotId, currentStatus) => {
//     if (isLocked) return;
    
//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${slotId}`,
//         {
//           method: "PATCH",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ is_active: !currentStatus })
//         } 
//       );
//       console.log("Toggle Slot Response:", response);
      
//       if (response.ok) {
//         fetchAvailability(); // Refresh data
//       }
//     } catch (error) {
//       console.error("Error toggling slot:", error);
//     }
//   };

//   // Update max customers for a slot
//   const updateMaxCustomers = async (slotId, maxCustomers) => {
//     if (isLocked) return;
    
//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${slotId}`,
//         {
//           method: "PATCH",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ max_customers: parseInt(maxCustomers) })
//         }
//       );
//       console.log("Update Max Customers Response:", response);
//       if (response.ok) {
//         fetchAvailability();
//       }
//     } catch (error) {
//       console.error("Error updating max customers:", error);
//     }
//   };

//   // Add date exception
//   const addDateException = async () => {
//     if (!newException.date || !newException.start_time || !newException.end_time) {
//       alert("Please fill all required fields");
//       return;
//     }

//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}/exceptions`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(newException)
//         }
//       );
      
//       if (response.ok) {
//         setNewException({
//           date: "",
//           start_time: "",
//           end_time: "",
//           is_blocked: false,
//           reason: ""
//         });
//         fetchDateExceptions();
//       }
//     } catch (error) {
//       console.error("Error adding exception:", error);
//     }
//   };

//   // Remove date exception
//   const removeDateException = async (exceptionId) => {
//     try {
//       const response = await fetch(
//         `${import.meta.env.VITE_BACKEND_URL}/api/availability/exceptions/${exceptionId}`,
//         { method: "DELETE" }
//       );
      
//       if (response.ok) {
//         fetchDateExceptions();
//       }
//     } catch (error) {
//       console.error("Error removing exception:", error);
//     }
//   };

//   // Generate time slots for a day
//   const generateTimeSlots = (startTime, endTime) => {
//     const slots = [];
//     const [startHour, startMinute] = startTime.split(':').map(Number);
//     const [endHour, endMinute] = endTime.split(':').map(Number);
    
//     let currentHour = startHour;
    
//     while (currentHour < endHour) {
//       const slotStart = `${currentHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
//       const slotEnd = `${(currentHour + 1).toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
      
//       slots.push({
//         start_time: slotStart,
//         end_time: slotEnd,
//         is_active: true,
//         max_customers: 1,
//         booked_slots: 0
//       });
      
//       currentHour += 1;
//     }
    
//     return slots;
//   };

//   return (
//     <div className="space-y-8 p-6">
//       {/* Weekly Availability */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
//         <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-3">
//           <FiCalendar className="text-purple-500" />
//           Weekly Availability Slots
//         </h2>
        
//         <div className="space-y-6">
//           {availability.map((day) => (
//             <motion.div
//               key={day.id}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="border border-gray-200 dark:border-gray-700 rounded-xl p-4"
//             >
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
//                   {day.day_of_week}
//                 </h3>
//                 <div className="text-sm text-gray-500 dark:text-gray-400">
//                   {day.start_time} - {day.end_time}
//                 </div>
//               </div>
              
//               {/* Time Slots Grid */}
//               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
//                 {generateTimeSlots(day.start_time, day.end_time).map((slot, index) => (
//                   <div
//                     key={index}
//                     className={`p-3 rounded-lg border-2 transition-all ${
//                       slot.is_active
//                         ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
//                         : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 opacity-50"
//                     }`}
//                   >
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="font-medium text-sm text-gray-700 dark:text-gray-300">
//                         {slot.start_time} - {slot.end_time}
//                       </span>
//                       <button
//                         onClick={() => toggleSlot(day.id, slot.is_active)}
//                         disabled={isLocked}
//                         className={`p-1 rounded ${
//                           slot.is_active
//                             ? "text-green-600 hover:bg-green-100 dark:hover:bg-green-800"
//                             : "text-red-600 hover:bg-red-100 dark:hover:bg-red-800"
//                         }`}
//                       >
//                         {slot.is_active ? <FiUnlock size={14} /> : <FiLock size={14} />}
//                       </button>
//                     </div>
                    
//                     <div className="flex items-center gap-2 text-xs">
//                       <FiUser size={12} className="text-gray-400" />
//                       <select
//                         value={slot.max_customers}
//                         onChange={(e) => updateMaxCustomers(day.id, e.target.value)}
//                         disabled={isLocked || !slot.is_active}
//                         className="text-xs border rounded px-1 py-0.5 bg-white dark:bg-gray-700"
//                       >
//                         {[1, 2, 3, 4, 5].map(num => (
//                           <option key={num} value={num}>{num}</option>
//                         ))}
//                       </select>
//                       <span className="text-gray-500">
//                         ({slot.booked_slots} booked)
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Date-specific Exceptions */}
//       <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
//         <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-3">
//           <FiClock className="text-purple-500" />
//           Date-specific Availability
//         </h2>
        
//         {/* Add New Exception */}
//         <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
//           <h3 className="font-semibold mb-4 text-gray-800 dark:text-white">
//             Add Special Date
//           </h3>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <input
//               type="date"
//               value={newException.date}
//               onChange={(e) => setNewException({...newException, date: e.target.value})}
//               className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               placeholder="Date"
//             />
            
//             <input
//               type="time"
//               value={newException.start_time}
//               onChange={(e) => setNewException({...newException, start_time: e.target.value})}
//               className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//             />
            
//             <input
//               type="time"
//               value={newException.end_time}
//               onChange={(e) => setNewException({...newException, end_time: e.target.value})}
//               className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//             />
            
//             <div className="flex gap-2">
//               <select
//                 value={newException.is_blocked}
//                 onChange={(e) => setNewException({...newException, is_blocked: e.target.value === 'true'})}
//                 className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               >
//                 <option value="false">Available</option>
//                 <option value="true">Blocked</option>
//               </select>
              
//               <button
//                 onClick={addDateException}
//                 disabled={isLocked}
//                 className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
//               >
//                 <FiPlus size={16} />
//                 Add
//               </button>
//             </div>
//           </div>
          
//           <input
//             type="text"
//             value={newException.reason}
//             onChange={(e) => setNewException({...newException, reason: e.target.value})}
//             className="w-full mt-3 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//             placeholder="Reason (optional)"
//           />
//         </div>

//         {/* Existing Exceptions List */}
//         <div className="space-y-3">
//           {dateExceptions.map((exception) => (
//             <div
//               key={exception.id}
//               className={`flex justify-between items-center p-3 rounded-lg border ${
//                 exception.is_blocked
//                   ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
//                   : "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
//               }`}
//             >
//               <div className="flex items-center gap-4">
//                 <div className="text-sm">
//                   <div className="font-medium text-gray-800 dark:text-white">
//                     {new Date(exception.date).toLocaleDateString()}
//                   </div>
//                   <div className="text-gray-600 dark:text-gray-400">
//                     {exception.start_time} - {exception.end_time}
//                   </div>
//                   {exception.reason && (
//                     <div className="text-xs text-gray-500">
//                       {exception.reason}
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               <div className="flex items-center gap-2">
//                 <span className={`px-2 py-1 rounded text-xs font-medium ${
//                   exception.is_blocked
//                     ? "bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100"
//                     : "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100"
//                 }`}>
//                   {exception.is_blocked ? "Blocked" : "Available"}
//                 </span>
                
//                 <button
//                   onClick={() => removeDateException(exception.id)}
//                   disabled={isLocked}
//                   className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-800 rounded"
//                 >
//                   <FiX size={16} />
//                 </button>
//               </div>
//             </div>
//           ))}
          
//           {dateExceptions.length === 0 && (
//             <div className="text-center py-8 text-gray-500 dark:text-gray-400">
//               No special dates configured
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SlotManagement;

// components/SlotManagement.jsx
import { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { 
  FiCalendar, 
  FiClock, 
  FiUser, 
  FiLock, 
  FiUnlock, 
  FiSave,
  FiX,
  FiPlus,
  FiTrash2
} from "react-icons/fi";
import { AppContext } from "../context/AppContext";

const SlotManagement = ({ isLocked }) => {
  const { ServiceProviderData } = useContext(AppContext);
  const serviceProviderId = ServiceProviderData?.id;
  const [availability, setAvailability] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [dateExceptions, setDateExceptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newException, setNewException] = useState({
    date: "",
    start_time: "",
    end_time: "",
    is_blocked: false,
    reason: ""
  });
  console.log("Service Provider ID:", ServiceProviderData?.id);
  // Load data
  useEffect(() => {
    if (serviceProviderId) {
      fetchAvailability();
      fetchTimeSlots();
      fetchDateExceptions();
    }
  }, [serviceProviderId]);

  const fetchAvailability = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}`
      );
      const data = await response.json();
      console.log("Fetched availability:", data);
      if (data.success) {
        setAvailability(data.data);
      }
    } catch (error) {
      console.error("Error fetching availability:", error);
    }
  };

  const fetchTimeSlots = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}/slots`
      );
      const data = await response.json();
      console.log("Fetched time slots:", data);
      if (data.success) {
        setTimeSlots(data.data);
      }
    } catch (error) {
      console.error("Error fetching time slots:", error);
    }
  };

  const fetchDateExceptions = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}/exceptions`
      );
      const data = await response.json();
      if (data.success) {
        setDateExceptions(data.data);
      }
    } catch (error) {
      console.error("Error fetching exceptions:", error);
    }
  };

  // Generate and save time slots for a day
  const generateTimeSlots = async (dayId, dayOfWeek, startTime, endTime) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/${serviceProviderId}/generate-slots`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            day_of_week: dayOfWeek,
            start_time: startTime,
            end_time: endTime
          })
        }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error generating slots:", error);
    }
  };

  // Toggle individual time slot
  const toggleTimeSlot = async (slotId, currentStatus) => {
    if (isLocked) return;
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/slots/${slotId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            is_active: !currentStatus 
          })
        }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error toggling time slot:", error);
    }
  };

  // Block time slot
  const blockTimeSlot = async (slotId) => {
    if (isLocked) return;
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/slots/${slotId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            is_blocked: true 
          })
        }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error blocking time slot:", error);
    }
  };

  // Unblock time slot
  const unblockTimeSlot = async (slotId) => {
    if (isLocked) return;
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/slots/${slotId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            is_blocked: false 
          })
        }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error unblocking time slot:", error);
    }
  };

  // Update max customers for time slot
  const updateSlotMaxCustomers = async (slotId, maxCustomers) => {
    if (isLocked) return;
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/slots/${slotId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            max_customers: parseInt(maxCustomers) 
          })
        }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error updating max customers:", error);
    }
  };

  // Delete time slot
  const deleteTimeSlot = async (slotId) => {
    if (isLocked) return;
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/availability/slots/${slotId}`,
        { method: "DELETE" }
      );
      
      if (response.ok) {
        fetchTimeSlots();
      }
    } catch (error) {
      console.error("Error deleting time slot:", error);
    }
  };

  // Group slots by day
  const groupSlotsByDay = () => {
    const grouped = {};
    timeSlots.forEach(slot => {
      const day = slot.day_of_week;
      if (!grouped[day]) {
        grouped[day] = [];
      }
      grouped[day].push(slot);
    });
    return grouped;
  };

  const groupedSlots = groupSlotsByDay();

  return (
    <div className="space-y-8 p-6">
      {/* Weekly Availability */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-3">
          <FiCalendar className="text-purple-500" />
          Weekly Availability Slots
        </h2>
        
        <div className="space-y-6">
          {availability.map((day) => (
            <motion.div
              key={day.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-4"
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {day.day_of_week}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {day.start_time} - {day.end_time}
                  </p>
                </div>
                <button
                  onClick={() => generateTimeSlots(day.id, day.day_of_week, day.start_time, day.end_time)}
                  disabled={isLocked}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                >
                  <FiPlus size={16} />
                  Generate Slots
                </button>
              </div>
              
              {/* Time Slots Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {groupedSlots[day.day_of_week]?.map((slot) => (
                  <div
                    key={slot.id}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      slot.is_blocked
                        ? "border-red-300 bg-red-100 dark:border-red-700 dark:bg-red-900/30"
                        : slot.is_active
                        ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                        : "border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-gray-700/50 opacity-60"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm text-gray-700 dark:text-gray-300">
                        {slot.start_time} - {slot.end_time}
                      </span>
                      <div className="flex gap-1">
                        {slot.is_blocked ? (
                          <button
                            onClick={() => unblockTimeSlot(slot.id)}
                            disabled={isLocked}
                            className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-800 rounded"
                            title="Unblock slot"
                          >
                            <FiLock size={14} />
                          </button>
                        ) : (
                          <button
                            onClick={() => blockTimeSlot(slot.id)}
                            disabled={isLocked}
                            className="p-1 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                            title="Block slot"
                          >
                            <FiLock size={14} />
                          </button>
                        )}
                        <button
                          onClick={() => toggleTimeSlot(slot.id, slot.is_active)}
                          disabled={isLocked}
                          className={`p-1 rounded ${
                            slot.is_active
                              ? "text-green-600 hover:bg-green-100 dark:hover:bg-green-800"
                              : "text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                          }`}
                          title={slot.is_active ? "Deactivate" : "Activate"}
                        >
                          {slot.is_active ? <FiUnlock size={14} /> : <FiLock size={14} />}
                        </button>
                        <button
                          onClick={() => deleteTimeSlot(slot.id)}
                          disabled={isLocked}
                          className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-800 rounded"
                          title="Delete slot"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs">
                      <FiUser size={12} className="text-gray-400" />
                      <select
                        value={slot.max_customers}
                        onChange={(e) => updateSlotMaxCustomers(slot.id, e.target.value)}
                        disabled={isLocked || !slot.is_active || slot.is_blocked}
                        className="text-xs border rounded px-1 py-0.5 bg-white dark:bg-gray-700"
                      >
                        {[1, 2, 3, 4, 5].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                      <span className="text-gray-500">
                        ({slot.booked_count} booked)
                      </span>
                    </div>

                    {slot.is_blocked && (
                      <div className="mt-2 text-xs text-red-600 dark:text-red-400 font-medium">
                        BLOCKED
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {(!groupedSlots[day.day_of_week] || groupedSlots[day.day_of_week].length === 0) && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No time slots generated for {day.day_of_week}. Click "Generate Slots" to create slots.
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Rest of your date exceptions code remains same */}
      {/* ... */}
    </div>
  );
};

export default SlotManagement;
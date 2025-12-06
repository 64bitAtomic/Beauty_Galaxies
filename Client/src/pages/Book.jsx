import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  
  FaPaintBrush, 
  FaSpa, 
  FaStar, 
  FaMapMarkerAlt, 
  FaClock, 
  FaUser, 
  FaCalendarAlt,
  FaCheck,
  FaHeart,
  FaSearch,
  FaFilter
} from 'react-icons/fa';
import colors from "../utilities/theme"

// Dummy database
const servicesDatabase = [
  {
    id: '1',
    categoryId: 'beauty',
    title: 'Hair Cut & Styling',
    description: 'Professional hair cutting and styling service',
    basePrice: 25.00,
    durationMin: 60,
    active: true,
    icon: FaUser
  },
  {
    id: '2',
    categoryId: 'beauty',
    title: 'Manicure',
    description: 'Complete nail care and manicure service',
    basePrice: 18.00,
    durationMin: 45,
    active: true,
    icon: FaPaintBrush
  },
  {
    id: '3',
    categoryId: 'beauty',
    title: 'Pedicure',
    description: 'Relaxing foot care and pedicure treatment',
    basePrice: 22.00,
    durationMin: 50,
    active: true,
    icon: FaPaintBrush
  },
  {
    id: '4',
    categoryId: 'wellness',
    title: 'Spa Treatment',
    description: 'Full body relaxation and rejuvenation spa',
    basePrice: 80.00,
    durationMin: 90,
    active: true,
    icon: FaSpa
  },
  {
    id: '5',
    categoryId: 'beauty',
    title: 'Facial Treatment',
    description: 'Deep cleansing and hydrating facial',
    basePrice: 45.00,
    durationMin: 75,
    active: true,
    icon: FaSpa
  }
];

const serviceProvidersDatabase = [
  {
    id: '1',
    userId: 'user1',
    city: 'Mumbai',
    area: 'Bandra West',
    hourlyRate: 30.00,
    bio: 'Experienced beauty specialist with 8+ years in the industry',
    ratingAvg: 4.8,
    ratingCount: 156,
    kycStatus: 'verified',
    name: 'Priya Sharma',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '2',
    userId: 'user2',
    city: 'Delhi',
    area: 'Connaught Place',
    hourlyRate: 35.00,
    bio: 'Certified hair stylist and beauty expert',
    ratingAvg: 4.9,
    ratingCount: 203,
    kycStatus: 'verified',
    name: 'Anjali Patel',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '3',
    userId: 'user3',
    city: 'Bangalore',
    area: 'Koramangala',
    hourlyRate: 28.00,
    bio: 'Spa and wellness therapist with holistic approach',
    ratingAvg: 4.7,
    ratingCount: 89,
    kycStatus: 'verified',
    name: 'Meera Singh',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face'
  }
];

const providerServicesDatabase = [
  // Priya Sharma services
  { id: '1', servicesProvider: '1', serviceId: '1', customPrice: 30.00, active: true },
  { id: '2', servicesProvider: '1', serviceId: '2', customPrice: 20.00, active: true },
  { id: '3', servicesProvider: '1', serviceId: '3', customPrice: 25.00, active: true },
  
  // Anjali Patel services
  { id: '4', servicesProvider: '2', serviceId: '1', customPrice: 35.00, active: true },
  { id: '5', servicesProvider: '2', serviceId: '5', customPrice: 50.00, active: true },
  
  // Meera Singh services
  { id: '6', servicesProvider: '3', serviceId: '4', customPrice: 75.00, active: true },
  { id: '7', servicesProvider: '3', serviceId: '5', customPrice: 40.00, active: true },
];

const availableSlots = [
  '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

const Book = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCity, setFilterCity] = useState('all');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);

  // Get unique cities for filter
  const cities = [...new Set(serviceProvidersDatabase.map(p => p.city))];

  // Filter providers based on search and city
  const filteredProviders = serviceProvidersDatabase.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.area.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = filterCity === 'all' || provider.city === filterCity;
    return matchesSearch && matchesCity;
  });

  // Get services for a specific provider
  const getProviderServices = (providerId) => {
    return providerServicesDatabase
      .filter(ps => ps.servicesProvider === providerId && ps.active)
      .map(ps => {
        const service = servicesDatabase.find(s => s.id === ps.serviceId);
        return {
          ...service,
          customPrice: ps.customPrice,
          providerServiceId: ps.id
        };
      });
  };

  const toggleFavorite = (providerId) => {
    setFavorites(prev => 
      prev.includes(providerId) 
        ? prev.filter(id => id !== providerId)
        : [...prev, providerId]
    );
  };

  const handleBooking = () => {
    if (selectedProvider && selectedService && selectedDate && selectedTime) {
      setShowBookingModal(true);
    }
  };

  const confirmBooking = () => {
    // Here you would typically send the booking data to your backend
    alert(`Booking confirmed with ${selectedProvider.name} for ${selectedService.title} on ${selectedDate} at ${selectedTime}`);
    setShowBookingModal(false);
    setCurrentStep(1);
    setSelectedProvider(null);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  // Generate next 7 days for date selection
  const getNextSevenDays = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}>
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white dark:bg-gray-900 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className={`text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent ${colors.text.primary}`}>
            Beauty Services Booking
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Find and book your perfect beauty treatment</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filter */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search providers or areas..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <FaFilter className="absolute left-3 top-3 text-gray-400" />
            <select
              className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
            >
              <option value="all">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Progress Steps */}
        {currentStep > 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center space-x-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    currentStep >= step ? 'bg-gradient-to-r from-pink-500 to-purple-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}>
                    {currentStep > step ? <FaCheck /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`w-20 h-2 mx-2 rounded ${
                      currentStep > step ? 'bg-gradient-to-r from-pink-500 to-purple-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              <span>Provider</span>
              <span>Service</span>
              <span>Date</span>
              <span>Time</span>
            </div>
          </motion.div>
        )}

        {/* Service Providers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProviders.map((provider, index) => {
            const providerServices = getProviderServices(provider.id);
            
            return (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  selectedProvider?.id === provider.id ? 'ring-2 ring-pink-500' : ''
                }`}
              >
                {/* Provider Header */}
                <div className="relative">
                  <div className="h-32 bg-gradient-to-br from-pink-400 to-purple-600"></div>
                  <div className="absolute -bottom-12 left-6">
                    <img
                      src={provider.image}
                      alt={provider.name}
                      className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-lg object-cover"
                    />
                  </div>
                  <button
                    onClick={() => toggleFavorite(provider.id)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all"
                  >
                    <FaHeart className={`w-5 h-5 ${
                      favorites.includes(provider.id) ? 'text-red-500 fill-current' : 'text-white'
                    }`} />
                  </button>
                </div>

                {/* Provider Info */}
                <div className="pt-16 px-6 pb-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">{provider.name}</h3>
                  <div className="flex items-center mt-2 text-gray-600 dark:text-gray-300">
                    <FaMapMarkerAlt className="w-4 h-4 mr-2" />
                    <span className="text-sm">{provider.area}, {provider.city}</span>
                  </div>
                  
                  <div className="flex items-center mt-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(provider.ratingAvg) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm font-medium text-gray-800 dark:text-white">{provider.ratingAvg}</span>
                      <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">({provider.ratingCount})</span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-3 line-clamp-2">{provider.bio}</p>
                  
                  <div className="flex items-center mt-3 text-pink-600 dark:text-pink-400">
                    <span className="font-semibold">${provider.hourlyRate}/hr</span>
                    {provider.kycStatus === 'verified' && (
                      <div className="ml-3 px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                        <FaCheck className="w-3 h-3 inline mr-1" />
                        Verified
                      </div>
                    )}
                  </div>

                  {/* Services */}
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Services Available:</h4>
                    <div className="space-y-2">
                      {providerServices.map((service) => {
                        const IconComponent = service.icon;
                        return (
                          <motion.div
                            key={service.id}
                            whileHover={{ scale: 1.02 }}
                            className={`p-3 border rounded-lg cursor-pointer transition-all ${
                              selectedService?.id === service.id 
                                ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30' 
                                : 'border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-500'
                            }`}
                            onClick={() => {
                              setSelectedService(service);
                              setSelectedProvider(provider);
                              setCurrentStep(2);
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <IconComponent className="w-5 h-5 text-pink-500 dark:text-pink-400 mr-3" />
                                <div>
                                  <p className="font-medium text-gray-800 dark:text-white">{service.title}</p>
                                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    <FaClock className="w-3 h-3 mr-1" />
                                    <span>{service.durationMin} min</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-pink-600 dark:text-pink-400">${service.customPrice}</p>
                                {service.customPrice !== service.basePrice && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400 line-through">${service.basePrice}</p>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Date and Time Selection */}
        {selectedService && selectedProvider && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Select Date & Time</h3>
            
            {/* Date Selection */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Choose Date</h4>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
                {getNextSevenDays().map((date) => (
                  <motion.button
                    key={date}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      selectedDate === date
                        ? 'border-pink-500 bg-pink-500 text-white'
                        : 'border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-500 text-gray-700 dark:text-gray-300'
                    }`}
                    onClick={() => {
                      setSelectedDate(date);
                      setCurrentStep(3);
                    }}
                  >
                    <div className="text-sm font-medium">{formatDate(date)}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Choose Time</h4>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {availableSlots.map((time) => (
                    <motion.button
                      key={time}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        selectedTime === time
                          ? 'border-pink-500 bg-pink-500 text-white'
                          : 'border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-500 text-gray-700 dark:text-gray-300'
                      }`}
                      onClick={() => {
                        setSelectedTime(time);
                        setCurrentStep(4);
                      }}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Book Button */}
            {selectedDate && selectedTime && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center"
              >
                <button
                  onClick={handleBooking}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all"
                >
                  Book Appointment
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Booking Confirmation Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheck className="w-8 h-8 text-green-500 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Confirm Booking</h3>
                
                <div className="text-left space-y-3 mb-6 text-gray-700 dark:text-gray-300">
                  <p><span className="font-semibold">Provider:</span> {selectedProvider?.name}</p>
                  <p><span className="font-semibold">Service:</span> {selectedService?.title}</p>
                  <p><span className="font-semibold">Date:</span> {formatDate(selectedDate)}</p>
                  <p><span className="font-semibold">Time:</span> {selectedTime}</p>
                  <p><span className="font-semibold">Duration:</span> {selectedService?.durationMin} minutes</p>
                  <p><span className="font-semibold">Price:</span> ${selectedService?.customPrice}</p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmBooking}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Book;
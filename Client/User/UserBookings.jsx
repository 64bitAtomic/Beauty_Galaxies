import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  Search, 
  Filter,
  ChevronDown,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Loader,
  CreditCard,
  X,
  Info,
  Sparkles,
  Shield,
  Clock4,
  Menu,
  TrendingUp,
  FileText
} from 'lucide-react';
import { toast } from 'react-toastify';

// Modern color theme with elegant gradients and glassmorphism
const colors = {
  primary: {
    gradient: "bg-gradient-to-br from-violet-600 to-fuchsia-600",
    light: "bg-violet-50",
    dark: "bg-violet-500/10",
    glass: "bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 backdrop-blur-lg"
  },
  secondary: {
    gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
    light: "bg-cyan-50",
    dark: "bg-cyan-500/10",
    glass: "bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-lg"
  },
  background: {
    light: "bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50/30",
    dark: "bg-gradient-to-br from-slate-900 via-gray-900 to-indigo-950/30"
  },
  card: {
    light: "bg-white/80 backdrop-blur-lg border border-white/50",
    dark: "bg-slate-800/80 backdrop-blur-lg border border-slate-700/50"
  },
  status: {
    confirmed: {
      light: "bg-emerald-500/15 text-emerald-700 border-emerald-200",
      dark: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      gradient: "from-emerald-500 to-teal-500"
    },
    pending: {
      light: "bg-amber-500/15 text-amber-700 border-amber-200",
      dark: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      gradient: "from-amber-500 to-orange-500"
    },
    cancelled: {
      light: "bg-rose-500/15 text-rose-700 border-rose-200",
      dark: "bg-rose-500/20 text-rose-300 border-rose-500/30",
      gradient: "from-rose-500 to-pink-500"
    },
    completed: {
      light: "bg-blue-500/15 text-blue-700 border-blue-200",
      dark: "bg-blue-500/20 text-blue-300 border-blue-500/30",
      gradient: "from-blue-500 to-cyan-500"
    },
    paid: {
      light: "bg-green-500/15 text-green-700 border-green-200",
      dark: "bg-green-500/20 text-green-300 border-green-500/30",
      gradient: "from-green-500 to-emerald-500"
    }
  }
};

const UserBookings = ({ clientId }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [expandedBooking, setExpandedBooking] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [paymentInfoBooking, setPaymentInfoBooking] = useState(null);

  // Transform API data to match component structure
  const transformBookingData = (apiData) => {
    if (!apiData || !Array.isArray(apiData)) {
      return [];
    }

    return apiData.map((booking, index) => {
      const serviceNames = booking.bookingServices?.map(service => service.namw).filter(Boolean) || [];
      const primaryService = serviceNames[0] || 'Beauty Service';

      let avatarUrl = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
      if (booking.serviceProvider?.profile_picture) {
        avatarUrl = `http://localhost:5000/uploads/${booking.serviceProvider.profile_picture}`;
      }

      const serviceCount = booking.bookingServices?.length || 1;
      const durationHours = Math.max(1, Math.ceil(serviceCount * 0.5));
      const duration = `${durationHours} hour${durationHours > 1 ? 's' : ''}`;

      const status = booking.status?.toLowerCase() || 'pending';

      return {
        id: booking.id || index,
        service: primaryService,
        allServices: serviceNames,
        date: booking.bookingDate,
        time: booking.time,
        duration: duration,
        price: booking.totalAmount,
        currency: booking.currency,
        discount: booking.discount,
        status: status,
        requiresHomeService: booking.requiresHomeService,
        bookingServices: booking.bookingServices || [],
        createdAt: booking.bookingDate,
        location: booking.location || "Salon Location",
        rating: booking.rating || null,
        serviceProvider: {
          name: booking.provider || 'Service Provider',
          profilePhoto: avatarUrl
        }
      };
    });
  };

  // Fetch bookings from backend
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const idToUse = clientId || 1;
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/booking/client/${idToUse}`);
        console.log(response.data.data);
        
        if (response.data.success) {
          const transformedBookings = transformBookingData(response.data.data);
          setBookings(transformedBookings);
        } else {
          throw new Error('API returned success: false');
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load bookings');
        
        // Fallback to mock data
        const mockBookings = [
          {
            id: 1,
            service: "Classic Cut & Style",
            allServices: ["Classic Cut", "Bridal Hair", "Deep Cleanse"],
            date: "2025-10-27T00:00:00.000Z",
            time: "03:00",
            duration: "2 hours",
            price: 699.864,
            currency: "SAR",
            discount: 174.966,
            status: "pending",
            requiresHomeService: true,
            createdAt: "2025-10-27T00:00:00.000Z",
            location: "Riyadh, Saudi Arabia",
            rating: 4.5,
            serviceProvider: {
              name: "Sarah Johnson",
              profilePhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
            }
          },
          {
            id: 2,
            service: "Luxury Spa Package",
            allServices: ["Spa Treatment", "Massage", "Facial"],
            date: "2025-10-25T00:00:00.000Z",
            time: "14:00",
            duration: "1.5 hours",
            price: 450.00,
            currency: "SAR",
            discount: 0,
            status: "completed",
            requiresHomeService: false,
            createdAt: "2025-10-20T00:00:00.000Z",
            location: "Jeddah, Saudi Arabia",
            rating: 5,
            serviceProvider: {
              name: "Mike Wilson",
              profilePhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
            }
          },
          {
            id: 3,
            service: "Premium Hair Care",
            allServices: ["Hair Treatment", "Styling"],
            date: "2025-10-30T00:00:00.000Z",
            time: "11:00",
            duration: "1 hour",
            price: 299.00,
            currency: "SAR",
            discount: 50.00,
            status: "confirmed",
            requiresHomeService: true,
            createdAt: "2025-10-22T00:00:00.000Z",
            location: "Dubai, UAE",
            rating: 4.8,
            serviceProvider: {
              name: "Emma Davis",
              profilePhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
            }
          }
        ];
        
        setBookings(mockBookings);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [clientId]);

  // Handle payment
  const handlePayment = async (bookingId) => {
    console.log('💳 Processing payment for booking:', bookingId);
    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/payment/process/client-booking`, { bookingId });
      if(response.data.success) {
        toast.success('Payment processed successfully');
        window.location.reload();
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
    }
    alert(`Payment processing for booking #${bookingId}`);
  };

  // Handle cancel booking
  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      alert(`Booking #${bookingId} cancelled`);
    }
  };

  // Filter and sort bookings
  const filteredAndSortedBookings = useMemo(() => {
    let filtered = bookings.filter(booking => {
      const matchesSearch = booking.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           booking.allServices?.some(service => 
                             service.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      
      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'price':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [bookings, searchTerm, statusFilter, sortBy]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />;
      case 'pending':
        return <Clock4 className="w-3 h-3 sm:w-4 sm:h-4" />;
      case 'cancelled':
        return <XCircle className="w-3 h-3 sm:w-4 sm:h-4" />;
      case 'completed':
        return <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />;
      case 'paid':
        return <Shield className="w-3 h-3 sm:w-4 sm:h-4" />;
      default:
        return <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />;
    }
  };

  const getStatusColor = (status) => {
    return colors.status[status] || colors.status.pending;
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatTime = (timeString) => {
    try {
      return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      return timeString;
    }
  };

  // Payment Info Modal Component
  const PaymentInfoModal = ({ booking, onClose }) => {
    if (!booking) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full mx-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 p-2 rounded-lg">
                <Info className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Payment Information
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-500/10 dark:to-fuchsia-500/10 rounded-xl p-4 border border-violet-200/50 dark:border-violet-500/20">
              <div className="flex items-center space-x-3 mb-3">
                <Shield className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                <span className="font-semibold text-violet-700 dark:text-violet-300">
                  Payment Confirmation
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Your payment will be confirmed once the transaction is processed successfully. 
                The service provider will verify the payment before confirming your booking.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/10 rounded-xl p-4 border border-amber-200/50 dark:border-amber-500/20">
              <div className="flex items-center space-x-3 mb-2">
                <Clock4 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span className="font-semibold text-amber-700 dark:text-amber-300 text-sm">
                  Processing Time
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Payments are typically confirmed within 2-5 minutes. You'll receive a notification once confirmed.
              </p>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
              <span>Booking ID:</span>
              <span className="font-mono font-bold">#{booking.id}</span>
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                handlePayment(booking.id);
              }}
              className="flex-1 px-4 py-2.5 bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold hover:from-violet-600 hover:to-fuchsia-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Pay Now
            </button>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // Stats cards data
  const stats = [
    { 
      label: 'Total Bookings', 
      value: bookings.length, 
      icon: FileText, 
      color: 'from-violet-500 to-fuchsia-500',
      change: '+12%'
    },
    { 
      label: 'Pending', 
      value: bookings.filter(b => b.status === 'pending').length, 
      icon: Clock4, 
      color: 'from-amber-500 to-orange-500',
      change: '+5%'
    },
    { 
      label: 'Confirmed', 
      value: bookings.filter(b => b.status === 'confirmed').length, 
      icon: CheckCircle, 
      color: 'from-emerald-500 to-teal-500',
      change: '+8%'
    },
    { 
      label: 'Completed', 
      value: bookings.filter(b => b.status === 'completed').length, 
      icon: Shield, 
      color: 'from-blue-500 to-cyan-500',
      change: '+15%'
    }
  ];

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-4 sm:space-y-6">
      {[1, 2, 3].map((item) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl sm:rounded-3xl border border-white/50 dark:border-slate-700/50 p-6 sm:p-8 animate-pulse"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4 sm:mb-6">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded-xl sm:rounded-2xl"></div>
                  <div>
                    <div className="h-4 sm:h-5 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded w-32 sm:w-48 mb-2 sm:mb-3"></div>
                    <div className="h-3 sm:h-4 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded w-24 sm:w-32"></div>
                  </div>
                </div>
                <div className="h-6 sm:h-8 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded-full w-16 sm:w-24"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="h-3 sm:h-4 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-600 dark:to-slate-700 rounded w-full"></div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50/30 dark:from-slate-900 dark:via-gray-900 dark:to-indigo-950/30 flex items-center justify-center p-4">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="relative"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-xl">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
          </motion.div>
          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg font-medium">Loading your bookings...</p>
          <p className="text-gray-500 dark:text-gray-500 text-xs sm:text-sm mt-1 sm:mt-2">Preparing your experience</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 sm:mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 p-3 rounded-2xl shadow-2xl shadow-violet-500/25">
                <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-br from-gray-900 to-violet-600 dark:from-white dark:to-violet-400 bg-clip-text text-transparent">
                  My Bookings
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mt-1">
                  Manage your appointments and services
                </p>
              </div>
            </div>
            
            {/* Desktop Stats Summary */}
            <div className="hidden sm:flex items-center space-x-6">
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{bookings.length}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Total Bookings</div>
              </div>
              <div className="h-8 w-px bg-gray-300 dark:bg-gray-600"></div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {bookings.filter(b => b.status === 'completed').length}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Completed</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards - Modern Analytics Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 dark:from-slate-800/50 dark:to-slate-800/20 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50"></div>
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-xl shadow-lg`}>
                      <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="flex items-center space-x-1 bg-emerald-50 dark:bg-emerald-500/20 px-2 py-1 rounded-full">
                      <TrendingUp className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 dark:from-slate-800/50 dark:to-slate-800/20 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search services, locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent text-gray-800 dark:text-white placeholder-gray-500 focus:outline-none text-base"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Status Filter */}
              <div className="relative flex-1">
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 dark:from-slate-800/50 dark:to-slate-800/20 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50"></div>
                <div className="relative flex items-center">
                  <Filter className="absolute left-4 text-gray-400 w-4 h-4" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-transparent text-gray-800 dark:text-white focus:outline-none appearance-none text-sm font-medium"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="paid">Paid</option>
                  </select>
                  <ChevronDown className="absolute right-4 text-gray-400 w-4 h-4" />
                </div>
              </div>

              {/* Sort By */}
              <div className="relative flex-1">
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 dark:from-slate-800/50 dark:to-slate-800/20 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50"></div>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-gray-400 text-sm font-medium">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full pl-16 pr-4 py-4 bg-transparent text-gray-800 dark:text-white focus:outline-none appearance-none text-sm font-medium"
                  >
                    <option value="date">Date</option>
                    <option value="price">Price</option>
                    <option value="rating">Rating</option>
                  </select>
                  <ChevronDown className="absolute right-4 text-gray-400 w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bookings List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-rose-50 border border-rose-200 text-rose-700 px-6 py-4 rounded-2xl text-center backdrop-blur-sm text-sm"
            >
              {error}
            </motion.div>
          )}

          {filteredAndSortedBookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50"
            >
              <div className="relative inline-block mb-6">
                <Calendar className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 blur-2xl opacity-10"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-3">
                No bookings found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-sm max-w-sm mx-auto">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters.' 
                  : "Ready to book your next amazing experience?"}
              </p>
            </motion.div>
          ) : (
            filteredAndSortedBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -2 }}
                className="group relative overflow-hidden"
              >
                {/* Background Glass Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-white/40 dark:from-slate-800/60 dark:to-slate-800/40 backdrop-blur-lg rounded-2xl border border-white/50 dark:border-slate-700/50 group-hover:border-violet-200/50 dark:group-hover:border-violet-500/30 transition-all duration-500"></div>
                
                <div className="relative p-6 sm:p-8">
                  {/* Main Booking Card */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Left Section - Booking Info */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="relative">
                            {/* Service Provider Profile Photo */}
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white/50 dark:border-slate-600/50">
                              <img 
                                src={booking.serviceProvider?.profilePhoto} 
                                alt={booking.serviceProvider?.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
                                }}
                              />
                            </div>
                            {booking.rating && (
                              <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1 shadow-lg">
                                <Star className="w-3 h-3 fill-current" />
                                <span className="font-bold">{booking.rating}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-2">
                              <div>
                                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1">
                                  {booking.service}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  by {booking.serviceProvider?.name}
                                </p>
                              </div>
                              <div className={`px-3 py-1.5 rounded-full text-sm font-semibold border backdrop-blur-sm ${getStatusColor(booking.status).light} dark:${getStatusColor(booking.status).dark} flex items-center space-x-2 w-fit mt-2 sm:mt-0`}>
                                {getStatusIcon(booking.status)}
                                <span className="capitalize">{booking.status}</span>
                              </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600 dark:text-gray-400">
                              <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(booking.date)}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4" />
                                <span>{formatTime(booking.time)} • {booking.duration}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4" />
                                <span>{booking.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Services Tags */}
                      {booking.allServices && booking.allServices.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {booking.allServices.slice(0, 3).map((service, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-600 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-slate-600/50"
                            >
                              {service}
                            </span>
                          ))}
                          {booking.allServices.length > 3 && (
                            <span className="px-3 py-1.5 bg-gradient-to-br from-violet-50 to-fuchsia-50 dark:from-violet-500/20 dark:to-fuchsia-500/20 rounded-full text-xs font-medium text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-500/30">
                              +{booking.allServices.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Section - Price & Actions */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-end lg:items-start justify-between lg:justify-start gap-4 lg:gap-6">
                      {/* Price */}
                      <div className="text-right lg:text-left">
                        <div className="font-bold text-2xl text-gray-900 dark:text-white">
                          {booking.currency} {booking.price.toFixed(2)}
                        </div>
                        {booking.discount > 0 && (
                          <div className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                            Save {booking.currency} {booking.discount.toFixed(2)}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-3">
                        {/* Payment Info Button */}
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => setPaymentInfoBooking(booking)}
                            className="flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-xl transition-all duration-300 text-sm font-semibold border border-gray-200/50 dark:border-slate-600/50 hover:border-violet-300/50 dark:hover:border-violet-400/50 hover:text-violet-600 dark:hover:text-violet-400"
                            title="Payment Information"
                          >
                            <Info className="w-4 h-4" />
                          </button>
                        )}

                        {/* Details Toggle */}
                        <button
                          onClick={() => setExpandedBooking(expandedBooking === booking.id ? null : booking.id)}
                          className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-xl transition-all duration-300 text-sm font-semibold border border-gray-200/50 dark:border-slate-600/50 hover:border-violet-300/50 dark:hover:border-violet-400/50 hover:text-violet-600 dark:hover:text-violet-400"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Details</span>
                          <ChevronDown 
                            className={`w-4 h-4 transition-transform duration-300 ${
                              expandedBooking === booking.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {/* Primary Action */}
                        {booking.status === 'pending' && (
                          <button 
                            onClick={() => handlePayment(booking.id)}
                            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white rounded-xl hover:from-violet-600 hover:to-fuchsia-600 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105"
                          >
                            <CreditCard className="w-4 h-4" />
                            <span>Pay Now</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedBooking === booking.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="mt-6 pt-6 border-t border-gray-200/50 dark:border-slate-700/50"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          {/* Booking Details */}
                          <div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-3 text-lg">
                              <div className="bg-gradient-to-br from-violet-500 to-fuchsia-500 p-2 rounded-lg">
                                <FileText className="w-5 h-5 text-white" />
                              </div>
                              <span>Booking Details</span>
                            </h4>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between items-center py-2">
                                <span className="text-gray-600 dark:text-gray-400 font-medium">Booking ID:</span>
                                <span className="font-mono font-bold text-gray-900 dark:text-white">#{booking.id}</span>
                              </div>
                              <div className="flex justify-between items-center py-2">
                                <span className="text-gray-600 dark:text-gray-400 font-medium">Booked on:</span>
                                <span className="text-gray-900 dark:text-white font-medium">{formatDate(booking.createdAt)}</span>
                              </div>
                              <div className="flex justify-between items-center py-2">
                                <span className="text-gray-600 dark:text-gray-400 font-medium">Duration:</span>
                                <span className="text-gray-900 dark:text-white font-medium">{booking.duration}</span>
                              </div>
                              {booking.requiresHomeService && (
                                <div className="flex justify-between items-center py-2">
                                  <span className="text-gray-600 dark:text-gray-400 font-medium">Service Type:</span>
                                  <span className="text-emerald-600 font-bold">🏠 Home Service</span>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Service Provider Info */}
                          <div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">
                              Service Provider
                            </h4>
                            <div className="flex items-center space-x-4 p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-600 rounded-xl border border-gray-200/50 dark:border-slate-600/50">
                              <div className="w-12 h-12 rounded-xl overflow-hidden">
                                <img 
                                  src={booking.serviceProvider?.profilePhoto} 
                                  alt={booking.serviceProvider?.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80';
                                  }}
                                />
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 dark:text-white">
                                  {booking.serviceProvider?.name}
                                </p>
                                <p className="text-violet-600 dark:text-violet-400 text-sm font-medium">
                                  Professional Service Provider
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-6 pt-6 border-t border-gray-200/50 dark:border-slate-700/50">
                          {/* Payment Info Button */}
                          {booking.status === 'pending' && (
                            <button
                              onClick={() => setPaymentInfoBooking(booking)}
                              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 flex-1 sm:flex-none justify-center"
                            >
                              <Info className="w-4 h-4" />
                              <span>Payment Info</span>
                            </button>
                          )}

                          {/* Payment Button */}
                          {booking.status === 'pending' && (
                            <button 
                              onClick={() => handlePayment(booking.id)}
                              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white rounded-xl hover:from-violet-600 hover:to-fuchsia-600 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 flex-1 sm:flex-none justify-center"
                            >
                              <CreditCard className="w-4 h-4" />
                              <span>Make Payment</span>
                            </button>
                          )}
                          
                          {/* Cancel Button */}
                          {(booking.status === 'pending' || booking.status === 'confirmed') && (
                            <button 
                              onClick={() => handleCancelBooking(booking.id)}
                              className="flex items-center space-x-2 px-6 py-3 bg-white/80 dark:bg-slate-700/80 text-gray-700 dark:text-gray-300 rounded-xl border border-gray-300/50 dark:border-slate-600/50 hover:bg-white dark:hover:bg-slate-600 hover:border-rose-300/50 dark:hover:border-rose-500/30 hover:text-rose-600 dark:hover:text-rose-400 transition-all duration-300 text-sm font-bold backdrop-blur-sm hover:scale-105 flex-1 sm:flex-none justify-center"
                            >
                              <X className="w-4 h-4" />
                              <span>Cancel Booking</span>
                            </button>
                          )}
                          
                          {/* View Receipt Button */}
                          {booking.status === 'completed' && (
                            <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 flex-1 sm:flex-none justify-center">
                              <FileText className="w-4 h-4" />
                              <span>View Receipt</span>
                            </button>
                          )}

                          {/* Rebook Button */}
                          {(booking.status === 'completed' || booking.status === 'cancelled') && (
                            <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-br from-gray-800 to-slate-900 dark:from-white dark:to-gray-300 text-white dark:text-gray-900 rounded-xl hover:scale-105 transition-all duration-300 text-sm font-bold shadow-lg hover:shadow-xl flex-1 sm:flex-none justify-center">
                              <Calendar className="w-4 h-4" />
                              <span>Book Again</span>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>

      {/* Payment Info Modal */}
      <AnimatePresence>
        {paymentInfoBooking && (
          <PaymentInfoModal 
            booking={paymentInfoBooking} 
            onClose={() => setPaymentInfoBooking(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserBookings;
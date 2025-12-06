import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Edit3, 
  ToggleLeft, 
  ToggleRight, 
  Trash2, 
  Calendar,
  Tag,
  Percent,
  DollarSign,
  X,
  Sparkles
} from "lucide-react";

const ServiceProviderRewards = () => {
  const { ServiceProviderData, ServiceProviderToken } = useContext(AppContext);
  const [offers, setOffers] = useState([]);
  const [editingOffer, setEditingOffer] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rewardType: "SEASONAL",
    discountType: "SAR",
    discountValue: "",
    minBookingAmount: "",
    startDate: "",
    endDate: "",
  });

  // ✅ Fetch offers only when token is available
  const fetchOffers = async () => {
    if (!ServiceProviderToken) return;
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/service-rewards/my-offers", {
        headers: { token: ServiceProviderToken },
      });
      setOffers(res.data.offers);
    } catch (err) {
      console.error("Error fetching offers:", err);
      toast.error("Failed to load offers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, [ServiceProviderToken]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Create or update offer
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ServiceProviderToken) return toast.error("Unauthorized: Please log in");

    setLoading(true);
    try {
      if (editingOffer) {
        await axios.put(
          `http://localhost:5000/api/service-rewards/${editingOffer.id}`,
          formData,
          { headers: { token: ServiceProviderToken } }
        );
        toast.success("Offer updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/service-rewards", formData, {
          headers: { token: ServiceProviderToken },
        });
        toast.success("Offer created successfully!");
      }
      resetForm();
      fetchOffers();
    } catch (err) {
      console.error("Error saving offer:", err);
      toast.error("Error saving offer");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      rewardType: "SEASONAL",
      discountType: "SAR",
      discountValue: "",
      minBookingAmount: "",
      startDate: "",
      endDate: "",
    });
    setEditingOffer(null);
    setIsFormOpen(false);
  };

  const handleEdit = (offer) => {
    setEditingOffer(offer);
    setFormData({
      title: offer.title,
      description: offer.description || "",
      rewardType: offer.rewardType,
      discountType: offer.discountType,
      discountValue: offer.discountValue,
      minBookingAmount: offer.minBookingAmount || "",
      startDate: offer.startDate ? offer.startDate.split("T")[0] : "",
      endDate: offer.endDate ? offer.endDate.split("T")[0] : "",
    });
    setIsFormOpen(true);
  };

  // ✅ Delete offer
  const deleteOffer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this offer?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/service-rewards/${id}`, {
        headers: { token: ServiceProviderToken },
      });
      toast.info("Offer deleted successfully");
      fetchOffers();
    } catch (err) {
      console.error("Error deleting offer:", err);
      toast.error("Failed to delete offer");
    }
  };

  // ✅ Toggle offer active/inactive
  const toggleOffer = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/service-rewards/toggle/${id}`,
        {},
        { headers: { token: ServiceProviderToken } }
      );
      fetchOffers();
    } catch (err) {
      console.error("Error toggling offer:", err);
      toast.error("Failed to toggle offer");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl">
              <Sparkles className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Reward Offers
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Create and manage special offers to attract more customers and boost your business
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Create Offer Card */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 sticky top-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
                  <Plus className="text-white" size={20} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Create Offer
                </h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
                Design attractive offers with discounts, seasonal promotions, or limited-time deals to engage your customers.
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsFormOpen(true)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Create New Offer
              </motion.button>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {offers.length}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Total Offers</div>
                  </div>
                  <div className="text-center p-3 bg-pink-50 dark:bg-pink-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">
                      {offers.filter(o => o.isActive).length}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Active</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Offers List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                My Offers <span className="text-purple-600 dark:text-pink-400">({offers.length})</span>
              </h3>
            </div>

            {loading && offers.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-white/50 dark:bg-gray-700/50 rounded-2xl p-6 animate-pulse"
                  >
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : offers.length === 0 ? (
              <motion.div
                variants={itemVariants}
                className="text-center py-16 bg-white/50 dark:bg-gray-700/50 rounded-2xl backdrop-blur-sm border border-white/20"
              >
                <div className="text-gray-400 dark:text-gray-500 mb-4">
                  <Tag size={64} className="mx-auto" />
                </div>
                <h4 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  No offers yet
                </h4>
                <p className="text-gray-500 dark:text-gray-500 mb-6">
                  Create your first offer to attract more customers
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsFormOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Create Your First Offer
                </motion.button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {offers.map((offer) => (
                  <motion.div
                    key={offer.id}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white/70 dark:bg-gray-700/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {/* Offer Header */}
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-bold text-lg text-gray-800 dark:text-white truncate flex-1 mr-2">
                        {offer.title}
                      </h4>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          offer.isActive
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                        }`}
                      >
                        {offer.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>

                    {/* Offer Description */}
                    {offer.description && (
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {offer.description}
                      </p>
                    )}

                    {/* Offer Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-500">Type</span>
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          {offer.rewardType}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-500">Discount</span>
                        <span className="font-bold text-purple-600 dark:text-pink-400">
                          {offer.discountValue}
                          {offer.discountType === "SAR" ? " SAR" : "%"}
                        </span>
                      </div>
                      {offer.rewardType === "LIMIT" && offer.minBookingAmount && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-500">Min Booking</span>
                          <span className="font-semibold text-gray-700 dark:text-gray-300">
                            {offer.minBookingAmount} SAR
                          </span>
                        </div>
                      )}
                      {(offer.startDate || offer.endDate) && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-500">Duration</span>
                          <span className="font-semibold text-gray-700 dark:text-gray-300 text-right">
                            {offer.startDate
                              ? `${new Date(offer.startDate).toLocaleDateString()} - ${new Date(
                                  offer.endDate
                                ).toLocaleDateString()}`
                              : "No date range"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(offer)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors duration-200"
                          title="Edit offer"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => toggleOffer(offer.id)}
                          className="p-2 text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/30 rounded-xl transition-colors duration-200"
                          title="Toggle status"
                        >
                          {offer.isActive ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                        </button>
                      </div>
                      <button
                        onClick={() => deleteOffer(offer.id)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-colors duration-200"
                        title="Delete offer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Offer Form Modal */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-2xl border border-white/20 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {editingOffer ? "Update Offer" : "Create New Offer"}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <X size={20} className="text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                        <Tag size={16} className="mr-2" />
                        Title
                      </label>
                      <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="Offer title..."
                        required
                      />
                    </div>

                    {/* Reward Type */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                        <ToggleLeft size={16} className="mr-2" />
                        Reward Type
                      </label>
                      <select
                        name="rewardType"
                        value={formData.rewardType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="SEASONAL">Seasonal</option>
                        <option value="LIMIT">Limited Time</option>
                      </select>
                    </div>

                    {/* Discount Type */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                        <Percent size={16} className="mr-2" />
                        Discount Type
                      </label>
                      <select
                        name="discountType"
                        value={formData.discountType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="SAR">SAR</option>
                        <option value="PERCENTAGE">Percentage</option>
                      </select>
                    </div>

                    {/* Discount Value */}
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                        <DollarSign size={16} className="mr-2" />
                        Discount Value
                      </label>
                      <input
                        type="number"
                        name="discountValue"
                        value={formData.discountValue}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                        placeholder="0"
                        required
                      />
                    </div>

                    {/* Conditional Fields */}
                    {formData.rewardType === "LIMIT" && (
                      <>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Minimum Booking Amount (SAR)
                          </label>
                          <input
                            type="number"
                            name="minBookingAmount"
                            value={formData.minBookingAmount}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                            placeholder="0"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                            <Calendar size={16} className="mr-2" />
                            Start Date
                          </label>
                          <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                            <Calendar size={16} className="mr-2" />
                            End Date
                          </label>
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </>
                    )}

                    {formData.rewardType === "SEASONAL" && (
                      <>
                        <div className="space-y-2">
                          <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                            <Calendar size={16} className="mr-2" />
                            Start Date
                          </label>
                          <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                            <Calendar size={16} className="mr-2" />
                            End Date
                          </label>
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Describe your offer..."
                    />
                  </div>

                  {/* Form Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 sticky bottom-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm pb-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Saving..." : editingOffer ? "Update Offer" : "Create Offer"}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ServiceProviderRewards;
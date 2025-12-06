// components/AdminReward.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  RefreshCw, 
  Calendar, 
  Tag, 
  Eye, 
  EyeOff, 
  Zap, 
  Gift, 
  Ticket, 
  Users,
  Trash2,
  Clock,
  Filter,
  Search,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import colors from "../../../utilities/theme";

export default function AdminReward() {
  const [form, setForm] = useState({
    code: "",
    description: "",
    kind: "OFFER",
    discountAmount: "",
    points: "",
    freeMonths: "",
    category: "",
    visibility: "PUBLIC",
    targetUserId: "",
    startDate: dayjs().format("YYYY-MM-DD"),
    endDate: dayjs().add(7, "day").format("YYYY-MM-DD"),
  });

  const [offers, setOffers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("active");
  const [visibilityFilter, setVisibilityFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormExpanded, setIsFormExpanded] = useState(false);

  useEffect(() => {
    fetchOffers();
    // eslint-disable-next-line
  }, [statusFilter, visibilityFilter]);

  async function fetchOffers() {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/offers", {
        params: { status: statusFilter, visibility: visibilityFilter },
      });
      setOffers(res.data.offers || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load offers.");
    } finally {
      setLoading(false);
    }
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function onCreate(e) {
    e.preventDefault();
    try {
      const payload = {
        code: form.code,
        description: form.description,
        kind: form.kind,
        discountAmount: form.discountAmount ? parseFloat(form.discountAmount) : undefined,
        points: form.points ? parseInt(form.points, 10) : undefined,
        freeMonths: form.freeMonths ? parseInt(form.freeMonths, 10) : undefined,
        category: form.category,
        visibility: form.visibility,
        targetUserId: form.visibility === "PRIVATE" ? (form.targetUserId ? parseInt(form.targetUserId, 10) : null) : null,
        startDate: form.startDate,
        endDate: form.endDate,
      };
      await axios.post("http://localhost:5000/api/admin/offers", payload);
      toast.success("Offer created successfully!");
      setForm({
        code: "",
        description: "",
        kind: "OFFER",
        discountAmount: "",
        points: "",
        freeMonths: "",
        category: "",
        visibility: "PUBLIC",
        targetUserId: "",
        startDate: dayjs().format("YYYY-MM-DD"),
        endDate: dayjs().add(7, "day").format("YYYY-MM-DD"),
      });
      setIsFormExpanded(false);
      fetchOffers();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Create failed");
    }
  }

  async function onExtend(id) {
    const newEnd = window.prompt("Enter new end date (YYYY-MM-DD):");
    if (!newEnd) return;
    try {
      await axios.patch(`http://localhost:5000/api/admin/offers/${id}/extend`, { endDate: newEnd });
      toast.success("Offer extended.");
      fetchOffers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to extend.");
    }
  }

  async function onDelete(id) {
    if (!window.confirm("Delete this offer?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/offers/${id}`);
      toast.success("Deleted.");
      fetchOffers();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed.");
    }
  }

  function pointsToSAR(points) {
    if (!points) return 0;
    return (Number(points) / 10).toFixed(2);
  }

  const filteredOffers = offers.filter(offer =>
    offer.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getKindIcon = (kind) => {
    switch (kind) {
      case "OFFER": return <Gift className="w-4 h-4" />;
      case "COUPON": return <Ticket className="w-4 h-4" />;
      case "REWARD": return <Zap className="w-4 h-4" />;
      default: return <Tag className="w-4 h-4" />;
    }
  };

  const getKindColor = (kind) => {
    switch (kind) {
      case "OFFER": return "from-purple-500 to-pink-500";
      case "COUPON": return "from-blue-500 to-cyan-500";
      case "REWARD": return "from-green-500 to-emerald-500";
      default: return "from-gray-500 to-gray-700";
    }
  };

  const inputVariants = {
    focus: { scale: 1.02, boxShadow: "0 0 0 3px rgba(168, 85, 247, 0.1)" },
    rest: { scale: 1, boxShadow: "none" },
  };

  const filterVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <div className={`min-h-screen ${colors.gradient.light} ${colors.gradient.dark} py-6 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className={`text-3xl sm:text-4xl font-bold ${colors.text.primary} mb-2`}>
            Rewards & Offers Manager
          </h1>
          <p className={`text-lg ${colors.text.secondary}`}>
            Create and manage promotional offers and rewards
          </p>
        </motion.div>

        {/* Create Offer Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`${colors.card.light} ${colors.card.dark} rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8 overflow-hidden`}
        >
          <div 
            className="p-6 cursor-pointer flex justify-between items-center"
            onClick={() => setIsFormExpanded(!isFormExpanded)}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <h2 className={`text-xl font-semibold ${colors.text.primary}`}>
                Create New Offer
              </h2>
            </div>
            {isFormExpanded ? <ChevronUp className={colors.icon} /> : <ChevronDown className={colors.icon} />}
          </div>

          <AnimatePresence>
            {isFormExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-gray-200 dark:border-gray-700"
              >
                <form onSubmit={onCreate} className="p-6 space-y-6">
                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div whileHover={{ scale: 1.01 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        Offer Code *
                      </label>
                      <motion.input
                        name="code"
                        value={form.code}
                        onChange={onChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="SUMMER25"
                        variants={inputVariants}
                        initial="rest"
                        whileFocus="focus"
                      />
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.01 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        Category
                      </label>
                      <motion.input
                        name="category"
                        value={form.category}
                        onChange={onChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Seasonal / Eid / Black Friday"
                        variants={inputVariants}
                        initial="rest"
                        whileFocus="focus"
                      />
                    </motion.div>
                  </div>

                  <motion.div whileHover={{ scale: 1.01 }}>
                    <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                      Description
                    </label>
                    <motion.textarea
                      name="description"
                      value={form.description}
                      onChange={onChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      placeholder="Describe the offer details..."
                      variants={inputVariants}
                      initial="rest"
                      whileFocus="focus"
                    />
                  </motion.div>

                  {/* Type and Visibility */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        <Tag className="w-4 h-4 inline mr-2" />
                        Offer Type
                      </label>
                      <select 
                        name="kind" 
                        value={form.kind} 
                        onChange={onChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                      >
                        <option value="OFFER">Seasonal Offer</option>
                        <option value="COUPON">Discount Coupon</option>
                        <option value="REWARD">Points Reward</option>
                      </select>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        <Eye className="w-4 h-4 inline mr-2" />
                        Visibility
                      </label>
                      <select 
                        name="visibility" 
                        value={form.visibility} 
                        onChange={onChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                      >
                        <option value="PUBLIC">Public</option>
                        <option value="PRIVATE">Private</option>
                      </select>
                    </motion.div>

                    {form.visibility === "PRIVATE" && (
                      <motion.div whileHover={{ scale: 1.02 }}>
                        <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                          <Users className="w-4 h-4 inline mr-2" />
                          Target User ID
                        </label>
                        <input
                          name="targetUserId"
                          value={form.targetUserId}
                          onChange={onChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          placeholder="User ID"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Dynamic Fields Based on Type */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                    <h3 className={`text-lg font-semibold mb-4 ${colors.text.primary}`}>
                      Offer Details
                    </h3>
                    
                    {form.kind === "OFFER" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div whileHover={{ scale: 1.02 }}>
                          <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                            Free Months
                          </label>
                          <input
                            name="freeMonths"
                            value={form.freeMonths}
                            onChange={onChange}
                            type="number"
                            min="0"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="0"
                          />
                        </motion.div>
                      </div>
                    )}

                    {form.kind === "COUPON" && (
                      <motion.div whileHover={{ scale: 1.02 }} className="max-w-xs">
                        <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                          Discount Amount (SAR)
                        </label>
                        <input
                          name="discountAmount"
                          value={form.discountAmount}
                          onChange={onChange}
                          type="number"
                          step="0.01"
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                          placeholder="0.00"
                        />
                      </motion.div>
                    )}

                    {form.kind === "REWARD" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div whileHover={{ scale: 1.02 }}>
                          <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                            Points
                          </label>
                          <input
                            name="points"
                            value={form.points}
                            onChange={onChange}
                            type="number"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="0"
                          />
                          <div className={`text-xs mt-2 ${colors.text.secondary}`}>
                            10 points = 1 SAR → {pointsToSAR(form.points || 0)} SAR
                          </div>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.02 }}>
                          <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                            Free Months
                          </label>
                          <input
                            name="freeMonths"
                            value={form.freeMonths}
                            onChange={onChange}
                            type="number"
                            min="0"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            placeholder="0"
                          />
                        </motion.div>
                      </div>
                    )}
                  </div>

                  {/* Date Range */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        <Calendar className="w-4 h-4 inline mr-2" />
                        Start Date
                      </label>
                      <input 
                        name="startDate" 
                        value={form.startDate} 
                        onChange={onChange} 
                        type="date"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer"
                      />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <label className={`block text-sm font-medium mb-2 ${colors.text.primary}`}>
                        <Calendar className="w-4 h-4 inline mr-2" />
                        End Date *
                      </label>
                      <input 
                        name="endDate" 
                        value={form.endDate} 
                        onChange={onChange} 
                        type="date" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer"
                      />
                    </motion.div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
                    >
                      <Plus className="w-5 h-5" />
                      <span>Create Offer</span>
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          variants={filterVariants}
          initial="hidden"
          animate="visible"
          className={`${colors.card.light} ${colors.card.dark} rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 mb-6`}
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full sm:w-auto">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search offers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-3">
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="all">All</option>
                </select>

                <select 
                  value={visibilityFilter} 
                  onChange={(e) => setVisibilityFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 focus:outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                >
                  <option value="ALL">All Visibility</option>
                  <option value="PUBLIC">Public</option>
                  <option value="PRIVATE">Private</option>
                </select>
              </div>
            </div>

            {/* Refresh Button */}
            <motion.button
              onClick={fetchOffers}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="px-6 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Offers List */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-2xl font-bold ${colors.text.primary}`}>
              Offers ({filteredOffers.length})
            </h3>
            <div className={`text-sm ${colors.text.secondary}`}>
              Showing {filteredOffers.length} of {offers.length} offers
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <RefreshCw className="w-8 h-8 animate-spin text-purple-600" />
            </div>
          ) : (
            <div className="grid gap-4">
              <AnimatePresence>
                {filteredOffers.map((offer) => (
                  <motion.div
                    key={offer.id}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`${colors.card.light} ${colors.card.dark} rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      {/* Left Section */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${getKindColor(offer.kind)}`}>
                              {getKindIcon(offer.kind)}
                            </div>
                            <div>
                              <h4 className={`text-xl font-bold ${colors.text.primary}`}>
                                {offer.code}
                              </h4>
                              <div className="flex items-center space-x-2 mt-1">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors.badge.bg} ${colors.badge.text}`}>
                                  {offer.kind}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  offer.visibility === 'PUBLIC' 
                                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                                    : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
                                }`}>
                                  {offer.visibility === 'PUBLIC' ? <Eye className="w-3 h-3 inline mr-1" /> : <EyeOff className="w-3 h-3 inline mr-1" />}
                                  {offer.visibility}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  offer.isActive 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                }`}>
                                  {offer.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <p className={`mb-4 ${colors.text.secondary} line-clamp-2`}>
                          {offer.description}
                        </p>

                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className={`flex items-center space-x-1 ${colors.text.secondary}`}>
                            <Tag className="w-4 h-4" />
                            <span>Category: {offer.category || "General"}</span>
                          </div>
                          
                          {offer.kind === "OFFER" && offer.freeMonths && (
                            <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                              <Gift className="w-4 h-4" />
                              <span>{offer.freeMonths} Free Months</span>
                            </div>
                          )}
                          
                          {offer.kind === "COUPON" && offer.discountAmount && (
                            <div className="flex items-center space-x-1 text-blue-600 dark:text-blue-400">
                              <Ticket className="w-4 h-4" />
                              <span>{offer.discountAmount} SAR Discount</span>
                            </div>
                          )}
                          
                          {offer.kind === "REWARD" && (
                            <>
                              {offer.points && (
                                <div className="flex items-center space-x-1 text-amber-600 dark:text-amber-400">
                                  <Zap className="w-4 h-4" />
                                  <span>{offer.points} Points ({pointsToSAR(offer.points)} SAR)</span>
                                </div>
                              )}
                              {offer.freeMonths && (
                                <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                                  <Gift className="w-4 h-4" />
                                  <span>{offer.freeMonths} Free Months</span>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      {/* Right Section */}
                      <div className="flex flex-col items-end space-y-3 min-w-[200px]">
                        {/* Dates */}
                        <div className="text-right">
                          <div className="flex items-center space-x-1 justify-end text-sm text-gray-500 dark:text-gray-400 mb-1">
                            <Calendar className="w-4 h-4" />
                            <span>Start: {offer.startDate ? new Date(offer.startDate).toLocaleDateString() : "-"}</span>
                          </div>
                          <div className="flex items-center space-x-1 justify-end text-sm text-gray-500 dark:text-gray-400">
                            <Calendar className="w-4 h-4" />
                            <span>End: {offer.endDate ? new Date(offer.endDate).toLocaleDateString() : "-"}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-2">
                          <motion.button
                            onClick={() => onExtend(offer.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 text-sm"
                          >
                            <Clock className="w-4 h-4" />
                            <span>Extend</span>
                          </motion.button>
                          <motion.button
                            onClick={() => onDelete(offer.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 text-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredOffers.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-center py-12 ${colors.card.light} ${colors.card.dark} rounded-2xl border border-gray-200 dark:border-gray-700`}
                >
                  <Tag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <h3 className={`text-xl font-semibold ${colors.text.primary} mb-2`}>
                    No offers found
                  </h3>
                  <p className={colors.text.secondary}>
                    {searchTerm ? "Try adjusting your search terms" : "Create your first offer to get started"}
                  </p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Gift, 
  Copy, 
  Calendar, 
  Tag, 
  Sparkles,
  Filter,
  RefreshCw,
  Crown,
  Ticket,
  Award,
  Zap,
  Clock,
  Users,
  User,
  Star,
  ChevronRight,
  Search,
  Shield,
  Rocket,
  TrendingUp,
  Zap as Lightning
} from "lucide-react";
import colors from "../utilities/theme";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

dayjs.extend(relativeTime);

export default function PremiumRewardsHub() {
  const { ServiceProviderData } = useContext(AppContext);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [selectedReward, setSelectedReward] = useState(null);

  const user = ServiceProviderData;
  const serviceProviderId = user?.id;

  useEffect(() => {
    fetchRewards();
    // eslint-disable-next-line
  }, []);

  async function fetchRewards() {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admin/offers", {
        params: { status: "active", visibility: "ALL" },
      });

      if (!res.data.offers) {
        setRewards([]);
        return;
      }

      //  console.log("TargetId",serviceProviderId);
      const filtered = res.data.offers.filter(
        (o) => o.visibility === "PUBLIC" || (o.visibility === "PRIVATE" && o.targetUserId === serviceProviderId)
      );

      console.log(filtered)

      setRewards(filtered);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load premium rewards.");
    } finally {
      setLoading(false);
    }
  }

  // function pointsToSAR(points) {
  //   if (!points) return 0;
  //   return (Number(points) / 10).toFixed(2);
  // }

  function pointsToSAR(points) {
  if (!points) return 0;
  return Number(points) / 10; // Return number instead of string
}

  const filteredRewards = rewards.filter(reward => {
    if (filter === "ALL") return true;
    if (filter === "PRIVATE") return reward.visibility === "PRIVATE";
    if (filter === "PUBLIC") return reward.visibility === "PUBLIC";
    return reward.kind === filter;
  }).filter(reward => 
    reward.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reward.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      } 
    },
    exit: { 
      opacity: 0, 
      y: -20,
      scale: 0.95,
      transition: { duration: 0.3 } 
    },
  };

  function copyCode(code) {
    navigator.clipboard.writeText(code);
    toast.success(
      <div className="flex items-center gap-3">
        <div className="p-2 bg-green-500 rounded-full">
          <Copy className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-semibold text-white">Code Copied!</p>
          <p className="text-green-100 text-sm">{code}</p>
        </div>
      </div>,
      {
        className: "bg-gradient-to-r from-green-600 to-emerald-600",
      }
    );
  }

  const getKindIcon = (kind) => {
    switch (kind) {
      case "REWARD": return <Award className="w-5 h-5" />;
      case "COUPON": return <Ticket className="w-5 h-5" />;
      case "OFFER": return <Zap className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const getKindGradient = (kind) => {
    switch (kind) {
      case "REWARD": return "from-purple-500 via-purple-600 to-pink-500";
      case "COUPON": return "from-blue-500 via-blue-600 to-cyan-500";
      case "OFFER": return "from-green-500 via-green-600 to-emerald-500";
      default: return "from-gray-500 via-gray-600 to-gray-700";
    }
  };

  const getKindGlow = (kind) => {
    switch (kind) {
      case "REWARD": return "shadow-lg shadow-purple-500/25";
      case "COUPON": return "shadow-lg shadow-blue-500/25";
      case "OFFER": return "shadow-lg shadow-green-500/25";
      default: return "shadow-lg shadow-gray-500/25";
    }
  };

  const getTimeStatus = (endDate) => {
    if (!endDate) return { text: "No expiry", color: "text-gray-500", icon: <Shield className="w-4 h-4" /> };
    
    const now = dayjs();
    const end = dayjs(endDate);
    const diffDays = end.diff(now, 'day');
    
    if (diffDays < 0) return { text: "Expired", color: "text-red-500", icon: <Clock className="w-4 h-4" /> };
    if (diffDays === 0) return { text: "Expires today", color: "text-orange-500", icon: <Clock className="w-4 h-4" /> };
    if (diffDays <= 3) return { text: `${diffDays}d left`, color: "text-orange-400", icon: <Clock className="w-4 h-4" /> };
    if (diffDays <= 7) return { text: `${diffDays}d left`, color: "text-yellow-500", icon: <Clock className="w-4 h-4" /> };
    
    return { text: `${diffDays}d left`, color: "text-green-500", icon: <Clock className="w-4 h-4" /> };
  };

  const getRewardValue = (reward) => {
    if (reward.kind === "OFFER" && reward.freeMonths) {
      return { value: `${reward.freeMonths} FREE`, unit: "Months", color: "text-green-600" };
    }
    if (reward.kind === "COUPON" && reward.discountAmount) {
      return { value: `${reward.discountAmount} SAR`, unit: "Discount", color: "text-blue-600" };
    }
    if (reward.kind === "REWARD" && reward.points) {
      return { value: `${reward.points}`, unit: "Points", color: "text-purple-600" };
    }
    return { value: "Special", unit: "Offer", color: "text-gray-600" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/10">
      {/* Enhanced Header with Stats */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-pink-600/10 to-purple-800/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 pt-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-50"
                ></motion.div>
                <div className="relative p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl shadow-2xl">
                  <Crown className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 bg-clip-text text-transparent mb-2">
                  Rewards Hub
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
              </div>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover exclusive rewards, limited-time offers, and premium benefits tailored for you
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {[
              { label: "Available", value: filteredRewards.length, icon: <Gift className="w-5 h-5" />, color: "from-purple-500 to-pink-500" },
              { label: "Private", value: filteredRewards.filter(r => r.visibility === "PRIVATE").length, icon: <User className="w-5 h-5" />, color: "from-orange-500 to-amber-500" },
              { label: "Expiring Soon", value: filteredRewards.filter(r => {
                const end = dayjs(r.endDate);
                return end.diff(dayjs(), 'day') <= 3 && end.diff(dayjs(), 'day') >= 0;
              }).length, icon: <Clock className="w-5 h-5" />, color: "from-red-500 to-orange-500" },
              // { label: "Total Value", value: `${filteredRewards.reduce((acc, r) => acc + (pointsToSAR(r.points) || 0), 0).toFixed(0)} SAR`, icon: <TrendingUp className="w-5 h-5" />, color: "from-green-500 to-emerald-500" }
              { 
  label: "Total Value", 
  value: `${filteredRewards.reduce((acc, r) => {
    const pointsValue = pointsToSAR(r.points);
    return acc + (isNaN(pointsValue) ? 0 : pointsValue);
  }, 0).toFixed(0)} SAR`, 
  icon: <TrendingUp className="w-5 h-5" />, 
  color: "from-green-500 to-emerald-500" 
}
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20 dark:border-gray-700/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                    {stat.icon}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        {/* Control Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20 dark:border-gray-700/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search rewards, codes, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
              {[
                { key: "grid", icon: <div className="w-4 h-4 grid grid-cols-2 gap-0.5"><div className="bg-current rounded-sm"></div><div className="bg-current rounded-sm"></div><div className="bg-current rounded-sm"></div><div className="bg-current rounded-sm"></div></div> },
                { key: "list", icon: <div className="w-4 h-4 flex flex-col gap-0.5"><div className="bg-current rounded-sm h-1"></div><div className="bg-current rounded-sm h-1"></div><div className="bg-current rounded-sm h-1"></div></div> }
              ].map(({ key, icon }) => (
                <button
                  key={key}
                  onClick={() => setViewMode(key)}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === key
                      ? "bg-white dark:bg-gray-600 shadow-sm text-purple-600 dark:text-purple-400"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: "ALL", label: "All", icon: <Sparkles className="w-4 h-4" /> },
                { key: "REWARD", label: "Rewards", icon: <Award className="w-4 h-4" /> },
                { key: "COUPON", label: "Coupons", icon: <Ticket className="w-4 h-4" /> },
                { key: "OFFER", label: "Offers", icon: <Lightning className="w-4 h-4" /> },
              ].map(({ key, label, icon }) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 border backdrop-blur-sm ${
                    filter === key
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 border-transparent"
                      : "bg-white/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500"
                  }`}
                >
                  {icon}
                  {label}
                </motion.button>
              ))}
            </div>

            {/* Refresh Button */}
            <motion.button
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchRewards}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2 backdrop-blur-sm"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </motion.button>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center items-center py-20"
          >
            <div className="text-center">
              <div className="relative mb-4">
                <div className="w-16 h-16 border-4 border-purple-200 dark:border-purple-800 rounded-full"></div>
                <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">Loading premium rewards...</p>
            </div>
          </motion.div>
        )}

        {/* Rewards Grid/List */}
        <AnimatePresence mode="wait">
          {!loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                : "space-y-4"
              }
            >
              <AnimatePresence>
                {filteredRewards.map((reward, index) => {
                  const isPrivate = reward.visibility === "PRIVATE";
                  const timeStatus = getTimeStatus(reward.endDate);
                  const rewardValue = getRewardValue(reward);
                  
                  return viewMode === "grid" ? (
                    // Grid View Card
                    <motion.div
                      key={reward.id}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ delay: index * 0.1 }}
                      layout
                      className="group relative"
                    >
                      <div className={`relative rounded-3xl p-6 backdrop-blur-sm border-2 transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden ${
                        isPrivate 
                          ? "bg-gradient-to-br from-orange-50/80 to-amber-50/80 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200 dark:border-orange-700" 
                          : "bg-gradient-to-br from-white/80 to-purple-50/80 dark:from-gray-800/80 dark:to-purple-900/20 border-gray-100 dark:border-gray-700"
                      }`}>
                        
                        {/* Background Glow */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${getKindGradient(reward.kind)} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                        
                        {/* Private Badge */}
                        {isPrivate && (
                          <motion.div 
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10"
                          >
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              Private
                            </div>
                          </motion.div>
                        )}

                        {/* Header */}
                        <div className="flex items-start justify-between mb-4 relative z-10">
                          <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-2xl bg-gradient-to-r ${getKindGradient(reward.kind)} ${getKindGlow(reward.kind)} shadow-xl`}>
                              {getKindIcon(reward.kind)}
                            </div>
                            <div>
                              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                                {reward.code}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                <Tag className="w-3 h-3 text-gray-400" />
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                  {reward.kind}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm mb-6 text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2 relative z-10">
                          {reward.description || "No description available"}
                        </p>

                        {/* Time Status */}
                        <div className="flex items-center gap-2 mb-4 text-sm relative z-10">
                          {timeStatus.icon}
                          <span className={timeStatus.color}>
                            {timeStatus.text}
                          </span>
                        </div>

                        {/* Reward Value */}
                        <div className="mb-6 relative z-10">
                          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 text-center">
                            <div className={`text-2xl font-bold ${rewardValue.color} mb-1`}>
                              {rewardValue.value}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                              {rewardValue.unit}
                            </div>
                          </div>
                        </div>

                        {/* Copy Code Button */}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => copyCode(reward.code)}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group/btn relative z-10 overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                          <Copy className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
                          <span>Copy Code</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    // List View Card
                    <motion.div
                      key={reward.id}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ delay: index * 0.05 }}
                      layout
                      className="group"
                    >
                      <div className={`relative rounded-2xl p-6 backdrop-blur-sm border transition-all duration-300 hover:shadow-xl overflow-hidden ${
                        isPrivate 
                          ? "bg-gradient-to-r from-orange-50/80 to-amber-50/80 dark:from-orange-900/20 dark:to-amber-900/20 border-orange-200 dark:border-orange-700" 
                          : "bg-white/80 dark:bg-gray-800/80 border-gray-100 dark:border-gray-700"
                      }`}>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className={`p-3 rounded-xl bg-gradient-to-r ${getKindGradient(reward.kind)} ${getKindGlow(reward.kind)} shadow-lg`}>
                              {getKindIcon(reward.kind)}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                                  {reward.code}
                                </h3>
                                {isPrivate && (
                                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                                    Private
                                  </span>
                                )}
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                  {reward.kind}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-300">
                                {reward.description || "No description available"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-6">
                            {/* Reward Value */}
                            <div className="text-right">
                              <div className={`text-xl font-bold ${rewardValue.color}`}>
                                {rewardValue.value}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                {rewardValue.unit}
                              </div>
                            </div>

                            {/* Time Status */}
                            <div className="flex items-center gap-2 text-sm">
                              {timeStatus.icon}
                              <span className={timeStatus.color}>
                                {timeStatus.text}
                              </span>
                            </div>

                            {/* Copy Button */}
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => copyCode(reward.code)}
                              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
                            >
                              <Copy className="w-4 h-4" />
                              Copy
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!loading && filteredRewards.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="relative mx-auto w-32 h-32 mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full"></div>
              <div className="absolute inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
                <Gift className="w-12 h-12 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              No rewards found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-md mx-auto mb-6">
              {filter === "ALL" 
                ? "You don't have any premium rewards or offers yet. Check back later for exclusive deals!" 
                : `No ${filter.toLowerCase()} rewards match your current search. Try adjusting your filters.`}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { setFilter("ALL"); setSearchTerm(""); }}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View All Rewards
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { Check, Star, Zap, Clock, Calendar, Gift, Shield, ChevronRight } from "lucide-react";
import colors from "../utilities/theme";

const plans = [
  { 
    id: 1, 
    name: "Basic", 
    price: 500, 
    durationMonths: 3, 
    description: "Perfect for getting started",
    features: ["3-month visibility", "Basic analytics", "Standard support"],
    popular: false
  },
  { 
    id: 2, 
    name: "Standard", 
    price: 900, 
    durationMonths: 6, 
    description: "Our most popular choice",
    features: ["6-month visibility", "Advanced analytics", "Priority support", "Featured listing"],
    popular: true
  },
  { 
    id: 3, 
    name: "Premium", 
    price: 1500, 
    durationMonths: 12, 
    description: "Maximum exposure & benefits",
    features: ["12-month visibility", "Full analytics suite", "24/7 premium support", "Featured listing", "Promotional badges"],
    popular: false
  },
];

export default function Plan() {
  const { ServiceProviderData, ServiceProviderToken } = useContext(AppContext);
  const [offerCode, setOfferCode] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("plans");
  const user = ServiceProviderData;

  const fetchHistory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/plan/history", {
        headers: { token: ServiceProviderToken },
      });
      setHistory(res.data.histories);
    } catch (error) {
      toast.error("Failed to load plan history");
    }
  };

  const buyPlan = async () => {
    if (!selectedPlan) {
      toast.error("Please select a plan first");
      return;
    }
    
    setIsLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/plan/buy",
        { planId: selectedPlan.id, offerCode, serviceProviderId: user.id },
        { headers: { token: ServiceProviderToken } }
      );
      toast.success("🎉 Plan purchased successfully!");
      fetchHistory();
      setActiveTab("history");
    } catch (error) {
      toast.error(error.response?.data?.message || "Purchase failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'expired': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-pink-300 dark:to-purple-300 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Boost your business visibility with our flexible subscription plans. 
            Choose the perfect plan that fits your needs and budget.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-1.5 shadow-lg border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab("plans")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "plans"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-pink-400"
              }`}
            >
              Available Plans
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "history"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-pink-400"
              }`}
            >
              Plan History
            </button>
          </div>
        </div>

        {/* Plans Tab */}
        {activeTab === "plans" && (
          <div className="space-y-8">
            {/* Plans Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <div
                  key={plan.id}
                  className={`relative bg-white dark:bg-gray-800 rounded-3xl p-8 transition-all duration-500 cursor-pointer group border-2 ${
                    selectedPlan?.id === plan.id
                      ? "border-purple-500 dark:border-pink-400 shadow-2xl scale-105"
                      : "border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-pink-600 hover:shadow-xl"
                  } ${plan.popular ? "ring-2 ring-purple-500 dark:ring-pink-400" : ""}`}
                  onClick={() => setSelectedPlan(plan)}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-1.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1">
                        <Star className="w-4 h-4 fill-current" />
                        Most Popular
                      </div>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold text-purple-600 dark:text-pink-400">
                        {plan.price}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">SAR</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {plan.durationMonths} months
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-green-600 dark:text-green-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Select Button */}
                  <button
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                      selectedPlan?.id === plan.id
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                  >
                    {selectedPlan?.id === plan.id ? "Selected" : "Select Plan"}
                  </button>
                </div>
              ))}
            </div>

            {/* Offer Code & Purchase Section */}
            {selectedPlan && (
              <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-purple-600 dark:text-pink-400" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Complete Your Purchase
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Selected Plan Summary */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {selectedPlan.name} Plan
                    </h4>
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-2xl font-bold text-purple-600 dark:text-pink-400">
                        {selectedPlan.price}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">SAR</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedPlan.durationMonths} months • {selectedPlan.description}
                    </p>
                  </div>

                  {/* Offer Code Input */}
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Enter offer code"
                          value={offerCode}
                          onChange={(e) => setOfferCode(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                      <button
                        onClick={buyPlan}
                        disabled={isLoading}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Shield className="w-4 h-4" />
                            Buy Now
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      🔒 Secure payment • Instant activation
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {activeTab === "history" && (
          <div className="max-w-4xl mx-auto">
            {history.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                  <Calendar className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No Plan History
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  You haven't purchased any plans yet.
                </p>
                <button
                  onClick={() => setActiveTab("plans")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Browse Plans
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((h) => (
                  <div
                    key={h.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {h.plan.name}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(h.status)}`}>
                            {h.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <Clock className="w-4 h-4" />
                            <span>
                              {new Date(h.startDate).toLocaleDateString()} - {new Date(h.endDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-purple-600 dark:text-pink-400">
                              {h.totalPaid} SAR
                            </span>
                            <span className="text-gray-600 dark:text-gray-400">paid</span>
                          </div>
                        </div>

                        {h.appliedOffer && (
                          <div className="flex items-center gap-2 mt-3">
                            <Gift className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Applied offer: <strong className="text-green-600 dark:text-green-400">{h.appliedOffer.code}</strong> ({h.appliedOffer.kind})
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-pink-400 transition-colors duration-300" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";
// import { Check, Clock, Calendar, Tag, Zap, Crown, Star, ArrowRight, ShieldCheck } from "lucide-react";
// import colors from "../utilities/theme";

// const plans = [
//   { 
//     id: 1, 
//     name: "Basic", 
//     price: 500, 
//     durationMonths: 3, 
//     description: "Perfect for getting started",
//     features: ["3-month visibility", "Basic analytics", "Standard support"],
//     popular: false,
//     icon: Zap
//   },
//   { 
//     id: 2, 
//     name: "Standard", 
//     price: 900, 
//     durationMonths: 6, 
//     description: "Most popular choice",
//     features: ["6-month visibility", "Advanced analytics", "Priority support", "Featured listing"],
//     popular: true,
//     icon: Star
//   },
//   { 
//     id: 3, 
//     name: "Premium", 
//     price: 1500, 
//     durationMonths: 12, 
//     description: "Maximum exposure",
//     features: ["12-month visibility", "Full analytics suite", "24/7 premium support", "Featured listing", "Top placement"],
//     popular: false,
//     icon: Crown
//   },
// ];

// export default function Plan() {
//   const { ServiceProviderData, ServiceProviderToken } = useContext(AppContext);
//   const [offerCode, setOfferCode] = useState("");
//   const [selectedPlan, setSelectedPlan] = useState(null);
//   const [history, setHistory] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showOfferInput, setShowOfferInput] = useState(false);
//   const user = ServiceProviderData;

//   const fetchHistory = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/plan/history", {
//         headers: { token: ServiceProviderToken },
//       });
//       setHistory(res.data.histories);
//     } catch (error) {
//       toast.error("Failed to load plan history");
//     }
//   };

//   const buyPlan = async () => {
//     if (!selectedPlan) {
//       toast.warning("Please select a plan first");
//       return;
//     }
    
//     setIsLoading(true);
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/plan/buy",
//         { planId: selectedPlan.id, offerCode, serviceProviderId: user.id },
//         { headers: { token: ServiceProviderToken } }
//       );
//       toast.success("🎉 Plan purchased successfully!");
//       setOfferCode("");
//       setSelectedPlan(null);
//       fetchHistory();
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to purchase plan");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHistory();
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'active': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
//       case 'expired': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
//       case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
//       default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-pink-300 dark:to-purple-300 mb-4">
//             Choose Your Plan
//           </h1>
//           <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
//             Select the perfect plan to boost your business visibility and reach more customers
//           </p>
//         </div>

//         {/* Plans Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
//           {plans.map((plan) => {
//             const IconComponent = plan.icon;
//             const isSelected = selectedPlan?.id === plan.id;
            
//             return (
//               <div
//                 key={plan.id}
//                 className={`relative group cursor-pointer transition-all duration-300 transform hover:scale-105 ${
//                   plan.popular ? 'lg:-translate-y-4' : ''
//                 }`}
//                 onClick={() => setSelectedPlan(plan)}
//               >
//                 {/* Popular Badge */}
//                 {plan.popular && (
//                   <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
//                     <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center gap-1">
//                       <Star className="w-4 h-4" />
//                       Most Popular
//                     </span>
//                   </div>
//                 )}

//                 <div className={`relative h-full rounded-2xl border-2 transition-all duration-300 ${
//                   isSelected 
//                     ? 'border-purple-500 shadow-2xl shadow-purple-500/20 dark:shadow-purple-500/10' 
//                     : plan.popular 
//                       ? 'border-pink-300 dark:border-pink-500 shadow-xl' 
//                       : 'border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl'
//                 } bg-white dark:bg-gray-800 overflow-hidden`}>
                  
//                   {/* Header */}
//                   <div className={`p-6 ${
//                     plan.popular 
//                       ? 'bg-gradient-to-r from-pink-500 to-purple-600' 
//                       : 'bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600'
//                   }`}>
//                     <div className="flex items-center justify-between mb-4">
//                       <div className="flex items-center gap-3">
//                         <div className={`p-2 rounded-lg ${
//                           plan.popular ? 'bg-white/20' : 'bg-purple-100 dark:bg-purple-900'
//                         }`}>
//                           <IconComponent className={`w-6 h-6 ${
//                             plan.popular ? 'text-white' : 'text-purple-600 dark:text-purple-300'
//                           }`} />
//                         </div>
//                         <h3 className={`text-xl font-bold ${
//                           plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'
//                         }`}>
//                           {plan.name}
//                         </h3>
//                       </div>
//                       {isSelected && (
//                         <div className="bg-white text-purple-600 p-1 rounded-full">
//                           <Check className="w-5 h-5" />
//                         </div>
//                       )}
//                     </div>
//                     <p className={`text-sm ${
//                       plan.popular ? 'text-pink-100' : 'text-gray-600 dark:text-gray-400'
//                     }`}>
//                       {plan.description}
//                     </p>
//                   </div>

//                   {/* Price */}
//                   <div className="p-6 border-b border-gray-200 dark:border-gray-700">
//                     <div className="flex items-baseline gap-2 mb-2">
//                       <span className="text-3xl font-bold text-gray-900 dark:text-white">
//                         {plan.price} SAR
//                       </span>
//                       <span className="text-gray-500 dark:text-gray-400 text-sm">
//                         /{plan.durationMonths} months
//                       </span>
//                     </div>
//                     <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
//                       <Calendar className="w-4 h-4" />
//                       <span>{plan.durationMonths} months of premium features</span>
//                     </div>
//                   </div>

//                   {/* Features */}
//                   <div className="p-6">
//                     <ul className="space-y-3 mb-6">
//                       {plan.features.map((feature, index) => (
//                         <li key={index} className="flex items-center gap-3 text-sm">
//                           <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
//                           <span className="text-gray-700 dark:text-gray-300">{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Purchase Section */}
//         <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-12 border border-gray-200 dark:border-gray-700">
//           <div className="text-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
//               Complete Your Purchase
//             </h2>
//             <p className="text-gray-600 dark:text-gray-400">
//               {selectedPlan 
//                 ? `You've selected the ${selectedPlan.name} plan` 
//                 : 'Select a plan to continue'}
//             </p>
//           </div>

//           {/* Selected Plan Summary */}
//           {selectedPlan && (
//             <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 mb-6 border border-purple-200 dark:border-purple-800">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h3 className="font-semibold text-gray-900 dark:text-white">{selectedPlan.name} Plan</h3>
//                   <p className="text-sm text-gray-600 dark:text-gray-400">{selectedPlan.description}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{selectedPlan.price} SAR</p>
//                   <p className="text-sm text-gray-500 dark:text-gray-400">{selectedPlan.durationMonths} months</p>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Offer Code */}
//           <div className="space-y-4">
//             <button
//               onClick={() => setShowOfferInput(!showOfferInput)}
//               className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
//             >
//               <Tag className="w-4 h-4" />
//               {showOfferInput ? 'Hide offer code' : 'Apply offer code'}
//             </button>

//             {showOfferInput && (
//               <div className="flex gap-3">
//                 <div className="flex-1">
//                   <input
//                     type="text"
//                     placeholder="Enter your offer code"
//                     value={offerCode}
//                     onChange={(e) => setOfferCode(e.target.value)}
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                   />
//                 </div>
//                 <button
//                   onClick={() => setOfferCode('')}
//                   className="px-4 py-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
//                 >
//                   Clear
//                 </button>
//               </div>
//             )}

//             {/* Purchase Button */}
//             <button
//               onClick={buyPlan}
//               disabled={!selectedPlan || isLoading}
//               className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 ${
//                 selectedPlan 
//                   ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transform hover:scale-105' 
//                   : 'bg-gray-400 cursor-not-allowed'
//               } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
//             >
//               {isLoading ? (
//                 <>
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   Processing...
//                 </>
//               ) : (
//                 <>
//                   <ShieldCheck className="w-5 h-5" />
//                   {selectedPlan ? `Purchase ${selectedPlan.name} Plan` : 'Select a Plan'}
//                   <ArrowRight className="w-5 h-5" />
//                 </>
//               )}
//             </button>

//             <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
//               <ShieldCheck className="w-4 h-4" />
//               Secure payment • 24/7 support • Money-back guarantee
//             </div>
//           </div>
//         </div>

//         {/* Plan History */}
//         <div className="max-w-4xl mx-auto">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Plan History</h2>
//             <button
//               onClick={fetchHistory}
//               className="flex items-center gap-2 px-4 py-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
//             >
//               <Clock className="w-4 h-4" />
//               Refresh
//             </button>
//           </div>

//           {history.length === 0 ? (
//             <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
//               <Calendar className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No plan history yet</h3>
//               <p className="text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
//                 Your purchased plans will appear here. Choose a plan above to get started!
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {history.map((h) => (
//                 <div
//                   key={h.id}
//                   className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300"
//                 >
//                   <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
//                     <div className="flex-1">
//                       <div className="flex items-center gap-3 mb-2">
//                         <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
//                           {h.plan.name}
//                         </h3>
//                         <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(h.status)}`}>
//                           {h.status}
//                         </span>
//                       </div>
                      
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
//                         <div className="flex items-center gap-2">
//                           <Calendar className="w-4 h-4" />
//                           <span>
//                             {new Date(h.startDate).toLocaleDateString()} - {new Date(h.endDate).toLocaleDateString()}
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <span className="font-semibold text-green-600 dark:text-green-400">
//                             {h.totalPaid} SAR
//                           </span>
//                           <span>• Paid</span>
//                         </div>
//                       </div>

//                       {h.appliedOffer && (
//                         <div className="flex items-center gap-2 mt-3">
//                           <Tag className="w-4 h-4 text-purple-500" />
//                           <span className="text-sm text-gray-600 dark:text-gray-400">
//                             Applied offer: <strong className="text-purple-600 dark:text-purple-400">{h.appliedOffer.code}</strong>
//                             {h.appliedOffer.kind && ` (${h.appliedOffer.kind})`}
//                           </span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";
// import { motion } from "framer-motion";
// import colors from "../utilities/theme";
// import { BadgeCheck, Tag, Clock } from "lucide-react";

// const plans = [
//   { id: 1, name: "Basic", price: 500, durationMonths: 3, description: "Basic plan for 3 months" },
//   { id: 2, name: "Standard", price: 900, durationMonths: 6, description: "Standard plan for 6 months" },
//   { id: 3, name: "Advance", price: 1500, durationMonths: 12, description: "Advanced plan for 12 months" },
// ];

// export default function Plan() {
//   const { ServiceProviderData, ServiceProviderToken } = useContext(AppContext);
//   const [offerCode, setOfferCode] = useState("");
//   const [selectedPlan, setSelectedPlan] = useState(null);
//   const [history, setHistory] = useState([]);
//   const user = ServiceProviderData;

//   const fetchHistory = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/plan/history", {
//         headers: { token: ServiceProviderToken },
//       });
//       setHistory(res.data.histories);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const buyPlan = async () => {
//     if (!selectedPlan) return toast.error("Please select a plan first");
//     try {
//       await axios.post(
//         "http://localhost:5000/api/plan/buy",
//         { planId: selectedPlan.id, offerCode, serviceProviderId: user.id },
//         { headers: { token: ServiceProviderToken } }
//       );
//       toast.success("Plan purchased successfully!");
//       setOfferCode("");
//       fetchHistory();
//     } catch (err) {
//       toast.error("Purchase failed");
//     }
//   };

//   useEffect(() => {
//     fetchHistory();
//   }, []);

//   return (
//     <div
//       className={`min-h-screen p-6 sm:p-10 bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} transition-all duration-500`}
//     >
//       {/* Header */}
//       <motion.h2
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className={`text-3xl font-bold mb-8 text-center ${colors.text.primary}`}
//       >
//         Choose Your Subscription Plan
//       </motion.h2>

//       {/* Plans Section */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//         {plans.map((plan) => (
//           <motion.div
//             key={plan.id}
//             whileHover={{ scale: 1.04 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => setSelectedPlan(plan)}
//             className={`cursor-pointer rounded-2xl shadow-md border border-transparent p-6 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md 
//               transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 
//               ${selectedPlan?.id === plan.id ? "ring-2 ring-purple-500" : "ring-1 ring-gray-200 dark:ring-gray-700"}`}
//           >
//             <div className="flex justify-between items-center mb-2">
//               <h3 className="text-xl font-semibold">{plan.name}</h3>
//               {selectedPlan?.id === plan.id && (
//                 <BadgeCheck className={`${colors.verified} w-5 h-5`} />
//               )}
//             </div>
//             <p className={`${colors.text.secondary} mb-3`}>{plan.description}</p>
//             <p className="text-2xl font-bold text-purple-600 dark:text-pink-300">
//               {plan.price} SAR
//             </p>
//             <p className="flex items-center gap-1 mt-2 text-sm text-gray-500 dark:text-gray-400">
//               <Clock size={16} /> {plan.durationMonths} months
//             </p>
//           </motion.div>
//         ))}
//       </div>

//       {/* Offer + Buy Button */}
//       <motion.div
//         initial={{ opacity: 0, y: 15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.2 }}
//         className="mt-10 text-center"
//       >
//         <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
//           <div className="relative">
//             <Tag className="absolute left-3 top-2.5 text-gray-400" size={18} />
//             <input
//               type="text"
//               placeholder="Enter offer code"
//               value={offerCode}
//               onChange={(e) => setOfferCode(e.target.value)}
//               className="pl-9 pr-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none w-64 sm:w-80 bg-white dark:bg-gray-800 text-sm"
//             />
//           </div>
//           <button
//             onClick={buyPlan}
//             className="px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition-all shadow-lg"
//           >
//             Buy Plan
//           </button>
//         </div>
//       </motion.div>

//       {/* Plan History */}
//       <motion.div
//         initial={{ opacity: 0, y: 25 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.3 }}
//         className="mt-14 max-w-4xl mx-auto"
//       >
//         <h2 className={`text-2xl font-bold mb-4 text-center ${colors.text.primary}`}>
//           Plan History
//         </h2>
//         <div className="space-y-4">
//           {history.length === 0 ? (
//             <p className="text-center text-gray-500">No history found.</p>
//           ) : (
//             history.map((h) => (
//               <motion.div
//                 key={h.id}
//                 whileHover={{ scale: 1.01 }}
//                 className="p-4 rounded-xl bg-white/70 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-sm"
//               >
//                 <div className="flex justify-between items-center mb-1">
//                   <p className="font-semibold text-lg">{h.plan.name}</p>
//                   <span
//                     className={`px-3 py-1 text-xs rounded-full ${
//                       h.status === "active"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
//                     }`}
//                   >
//                     {h.status}
//                   </span>
//                 </div>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">
//                   Paid: {h.totalPaid} SAR | {new Date(h.startDate).toLocaleDateString()} →{" "}
//                   {new Date(h.endDate).toLocaleDateString()}
//                 </p>
//                 {h.appliedOffer && (
//                   <p className="text-sm mt-1 text-purple-600 dark:text-pink-400">
//                     Offer: <strong>{h.appliedOffer.code}</strong> ({h.appliedOffer.kind})
//                   </p>
//                 )}
//               </motion.div>
//             ))
//           )}
//         </div>
//       </motion.div>
//     </div>
//   );
// }

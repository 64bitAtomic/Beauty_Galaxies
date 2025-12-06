import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiPlus, FiTrash2, FiChevronDown, FiChevronUp, FiTag, FiDollarSign, FiCheck } from "react-icons/fi";
import { SectionTitle, GradientButton, GhostButton } from "../ui/UIComponents";
import { AvailabilitySelector } from "../ui/AvailabilityComponents";

const Step2Services = ({
  // Predefined services props
  selectedServices, setSelectedServices,
  selectedSub, setSelectedSub,
  serviceAmounts, setServiceAmounts,
  subcatAmounts, setSubcatAmounts,
  
  // Custom services props
  customServices, setCustomServices,
  customSubcategories, setCustomSubcategories,
  
  // Other props
  serviceList,
  basicInfo,
  handleAvailabilityChange,
  isLocked,
  onNext,
  onBack,
  stepVariants
}) => {

  // State for expanded services
  const [expandedServices, setExpandedServices] = useState({});
  const [selectedTab, setSelectedTab] = useState("predefined"); // "predefined" or "custom"

  // Currency configuration
  const currencySymbol = "SAR";
  const currencyPlaceholder = "0.00";

  // -------------------- Predefined Services --------------------
  const toggleService = (id) => {
    if (selectedServices.includes(id)) {
      // Remove service and its subcategories
      setSelectedServices(selectedServices.filter(s => s !== id));
      const service = serviceList.find(s => s.id === id);
      const removeSubIds = service?.sub?.map(sub => sub.id) || [];
      setSelectedSub(prev => prev.filter(s => !removeSubIds.includes(s)));
      
      // Remove amounts
      setServiceAmounts(prev => { 
        const copy = { ...prev }; 
        delete copy[id]; 
        return copy; 
      });
      
      setSubcatAmounts(prev => {
        const copy = { ...prev };
        removeSubIds.forEach(subId => delete copy[subId]);
        return copy;
      });

      // Collapse when removing
      setExpandedServices(prev => ({ ...prev, [id]: false }));
    } else {
      // Add service
      setSelectedServices([...selectedServices, id]);
      // Auto-expand when adding
      setExpandedServices(prev => ({ ...prev, [id]: true }));
    }
  };

  const toggleSubcategory = (id) => {
    if (selectedSub.includes(id)) {
      setSelectedSub(selectedSub.filter(s => s !== id));
      setSubcatAmounts(prev => { 
        const copy = { ...prev }; 
        delete copy[id]; 
        return copy; 
      });
    } else {
      setSelectedSub([...selectedSub, id]);
    }
  };

  const toggleServiceExpansion = (id) => {
    setExpandedServices(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleServiceAmount = (id, value) => {
    const numValue = value === "" ? "" : parseFloat(value);
    setServiceAmounts(prev => ({ ...prev, [id]: numValue }));
  };

  const handleSubAmount = (id, value) => {
    const numValue = value === "" ? "" : parseFloat(value);
    setSubcatAmounts(prev => ({ ...prev, [id]: numValue }));
  };

  // -------------------- Custom Services --------------------
  const addCustomService = () => {
    setCustomServices([...customServices, { name: "", amount: "" }]);
    setSelectedTab("custom");
  };

  const removeCustomService = (idx) => {
    setCustomServices(customServices.filter((_, i) => i !== idx));
    setCustomSubcategories(prev => {
      const copy = { ...prev };
      delete copy[idx];
      // Reindex remaining custom subcategories
      const newCustomSubcategories = {};
      Object.keys(copy).forEach(key => {
        const keyNum = parseInt(key);
        if (keyNum > idx) {
          newCustomSubcategories[keyNum - 1] = copy[key];
        } else {
          newCustomSubcategories[keyNum] = copy[key];
        }
      });
      return newCustomSubcategories;
    });
  };

  const updateCustomService = (idx, field, value) => {
    const updatedServices = [...customServices];
    if (field === "amount") {
      updatedServices[idx][field] = value === "" ? "" : parseFloat(value);
    } else {
      updatedServices[idx][field] = value;
    }
    setCustomServices(updatedServices);
  };

  const addCustomSub = (serviceIdx) => {
    setCustomSubcategories(prev => ({
      ...prev,
      [serviceIdx]: [...(prev[serviceIdx] || []), { name: "", amount: "" }]
    }));
  };

  const updateCustomSub = (serviceIdx, subIdx, field, value) => {
    setCustomSubcategories(prev => ({
      ...prev,
      [serviceIdx]: (prev[serviceIdx] || []).map((sub, i) => 
        i === subIdx ? { 
          ...sub, 
          [field]: field === "amount" ? (value === "" ? "" : parseFloat(value)) : value 
        } : sub
      )
    }));
  };

  const removeCustomSub = (serviceIdx, subIdx) => {
    setCustomSubcategories(prev => ({
      ...prev,
      [serviceIdx]: (prev[serviceIdx] || []).filter((_, i) => i !== subIdx)
    }));
  };

  // Validation - at least one service (predefined or custom) must be selected
  const isStepComplete = selectedServices.length > 0 || customServices.some(service => service.name.trim() !== "");

  // Calculate total services count for badges
  const totalPredefinedServices = selectedServices.length + selectedSub.length;
  const totalCustomServices = customServices.length + Object.values(customSubcategories).flat().length;

  return (
    <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit">
      <SectionTitle step={2} title="Service Details" />
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">
        Choose from our predefined services or create your own custom offerings
      </p>

      <div className="space-y-6">

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setSelectedTab("predefined")}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-all relative ${
              selectedTab === "predefined"
                ? "text-pink-600 dark:text-pink-400"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <FiTag className="w-4 h-4" />
            Predefined Services
            {totalPredefinedServices > 0 && (
              <span className="bg-pink-500 text-white text-xs rounded-full px-2 py-1 min-w-5 h-5 flex items-center justify-center">
                {totalPredefinedServices}
              </span>
            )}
            {selectedTab === "predefined" && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600 dark:bg-pink-400"
              />
            )}
          </button>

          <button
            onClick={() => setSelectedTab("custom")}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-all relative ${
              selectedTab === "custom"
                ? "text-pink-600 dark:text-pink-400"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <FiPlus className="w-4 h-4" />
            Custom Services
            {totalCustomServices > 0 && (
              <span className="bg-purple-500 text-white text-xs rounded-full px-2 py-1 min-w-5 h-5 flex items-center justify-center">
                {totalCustomServices}
              </span>
            )}
            {selectedTab === "custom" && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600 dark:bg-pink-400"
              />
            )}
          </button>
        </div>

        {/* Predefined Services Tab */}
        <AnimatePresence mode="wait">
          {selectedTab === "predefined" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 dark:bg-blue-800 rounded-lg p-2 mt-1">
                    <FiTag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      Professional Services Catalog
                    </h4>
                    <p className="text-blue-700 dark:text-blue-300 text-sm">
                      Choose from our curated list of professional services. Select main services and add subcategories for detailed pricing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {serviceList.map(service => {
                  const isSelected = selectedServices.includes(service.id);
                  const isExpanded = expandedServices[service.id];
                  const hasSubcategories = service.sub && service.sub.length > 0;

                  return (
                    <motion.div
                      key={service.id}
                      layout
                      className={`border rounded-xl overflow-hidden transition-all ${
                        isSelected
                          ? "border-pink-300 dark:border-pink-700 bg-pink-50/30 dark:bg-pink-900/10 shadow-sm"
                          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center p-4">
                        <button
                          onClick={() => toggleService(service.id)}
                          disabled={isLocked}
                          className={`flex items-center justify-center w-6 h-6 rounded-md border mr-3 transition-all ${
                            isSelected
                              ? "bg-pink-500 border-pink-500 text-white"
                              : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-transparent hover:border-pink-400"
                          }`}
                        >
                          <FiCheck className="w-3 h-3" />
                        </button>

                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                            {service.name}
                          </h3>
                          {hasSubcategories && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              {service.sub.length} subcategories available
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          {isSelected && (
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm font-medium">
                                {currencySymbol}
                              </span>
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder={currencyPlaceholder}
                                className="w-28 pl-10 pr-3 py-2 border rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                value={serviceAmounts[service.id] || ""}
                                onChange={(e) => handleServiceAmount(service.id, e.target.value)}
                                disabled={isLocked}
                              />
                            </div>
                          )}

                          {hasSubcategories && (
                            <button
                              onClick={() => toggleServiceExpansion(service.id)}
                              disabled={!isSelected}
                              className={`p-2 rounded-lg transition-all ${
                                isSelected
                                  ? "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  : "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                              }`}
                            >
                              {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                            </button>
                          )}
                        </div>
                      </div>

                      <AnimatePresence>
                        {isSelected && isExpanded && hasSubcategories && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/30 p-4"
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-1 h-4 bg-pink-500 rounded-full"></div>
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Subcategories
                              </p>
                            </div>
                            <div className="space-y-2">
                              {service.sub.map(sub => {
                                const isSubSelected = selectedSub.includes(sub.id);
                                return (
                                  <motion.div
                                    key={sub.id}
                                    layout
                                    className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                                      isSubSelected
                                        ? "bg-white dark:bg-gray-800 border border-pink-200 dark:border-pink-800"
                                        : "bg-gray-100/50 dark:bg-gray-700/30 border border-transparent"
                                    }`}
                                  >
                                    <label className="flex items-center gap-3 flex-1 cursor-pointer">
                                      <button
                                        onClick={() => toggleSubcategory(sub.id)}
                                        disabled={isLocked}
                                        className={`flex items-center justify-center w-5 h-5 rounded border transition-all ${
                                          isSubSelected
                                            ? "bg-pink-500 border-pink-500 text-white"
                                            : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-pink-400"
                                        }`}
                                      >
                                        <FiCheck className="w-3 h-3" />
                                      </button>
                                      <span className="text-sm text-gray-700 dark:text-gray-300">
                                        {sub.name}
                                      </span>
                                    </label>
                                    {isSubSelected && (
                                      <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs font-medium">
                                          {currencySymbol}
                                        </span>
                                        <input
                                          type="number"
                                          min="0"
                                          step="0.01"
                                          placeholder={currencyPlaceholder}
                                          className="w-24 pl-10 pr-2 py-1 text-sm border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                          value={subcatAmounts[sub.id] || ""}
                                          onChange={(e) => handleSubAmount(sub.id, e.target.value)}
                                          disabled={isLocked}
                                        />
                                      </div>
                                    )}
                                  </motion.div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Services Tab */}
        <AnimatePresence mode="wait">
          {selectedTab === "custom" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 dark:bg-purple-800 rounded-lg p-2 mt-1">
                    <FiPlus className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">
                      Create Custom Services
                    </h4>
                    <p className="text-purple-700 dark:text-purple-300 text-sm">
                      Add your unique services and subcategories. Perfect for specialized offerings not in our main catalog.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {customServices.map((service, idx) => (
                  <motion.div
                    key={idx}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="border border-purple-200 dark:border-purple-800 rounded-xl p-4 bg-white dark:bg-gray-800/50 shadow-sm"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="bg-purple-100 dark:bg-purple-900 rounded-lg p-2 mt-1">
                        <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                          #{idx + 1}
                        </span>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex gap-3">
                          <div className="flex-1 relative">
                            <input
                              type="text"
                              placeholder="Service Name (e.g., Wedding Makeup, Hair Styling)"
                              className="w-full pl-10 pr-4 py-3 border rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                              value={service.name}
                              onChange={(e) => updateCustomService(idx, "name", e.target.value)}
                              disabled={isLocked}
                            />
                            <FiTag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          </div>
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm font-medium">
                              {currencySymbol}
                            </span>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              placeholder={currencyPlaceholder}
                              className="w-32 pl-10 pr-4 py-3 border rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                              value={service.amount}
                              onChange={(e) => updateCustomService(idx, "amount", e.target.value)}
                              disabled={isLocked}
                            />
                          </div>
                          <button
                            onClick={() => removeCustomService(idx)}
                            className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors disabled:opacity-50"
                            disabled={isLocked}
                            type="button"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Custom Subcategories */}
                        <div className="ml-4 space-y-2">
                          <AnimatePresence>
                            {(customSubcategories[idx] || []).map((sub, subIdx) => (
                              <motion.div
                                key={subIdx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
                              >
                                <div className="flex-1 relative">
                                  <input
                                    type="text"
                                    placeholder="Subcategory name"
                                    className="w-full pl-8 pr-3 py-2 border rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                                    value={sub.name}
                                    onChange={(e) => updateCustomSub(idx, subIdx, "name", e.target.value)}
                                    disabled={isLocked}
                                  />
                                  <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
                                </div>
                                <div className="relative">
                                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs font-medium">
                                    {currencySymbol}
                                  </span>
                                  <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder={currencyPlaceholder}
                                    className="w-24 pl-8 pr-2 py-2 text-sm border rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    value={sub.amount}
                                    onChange={(e) => updateCustomSub(idx, subIdx, "amount", e.target.value)}
                                    disabled={isLocked}
                                  />
                                </div>
                                <button
                                  onClick={() => removeCustomSub(idx, subIdx)}
                                  className="p-2 text-red-400 hover:text-red-600 transition-colors disabled:opacity-50"
                                  disabled={isLocked}
                                  type="button"
                                >
                                  <FiTrash2 className="w-3 h-3" />
                                </button>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                          
                          <button
                            onClick={() => addCustomSub(idx)}
                            className="flex items-center gap-2 text-purple-600 dark:text-purple-400 text-sm font-medium hover:text-purple-700 dark:hover:text-purple-300 disabled:opacity-50 transition-colors ml-2"
                            disabled={isLocked}
                            type="button"
                          >
                            <FiPlus className="w-3 h-3" />
                            Add Subcategory
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={addCustomService}
                  className="w-full p-4 border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-xl text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all group"
                  disabled={isLocked}
                  type="button"
                >
                  <div className="flex items-center justify-center gap-2">
                    <FiPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="font-semibold">Add Custom Service</span>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <AvailabilitySelector 
            value={basicInfo.availability} 
            onChange={handleAvailabilityChange} 
            isLocked={isLocked} 
          />
        </motion.div>

        {/* Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700"
        >
          <GhostButton onClick={onBack}>
            <span className="flex items-center">
              <FiArrowLeft className="mr-2" /> Back
            </span>
          </GhostButton>
          
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {totalPredefinedServices + totalCustomServices} services selected
            </div>
            <GradientButton 
              onClick={onNext} 
              disabled={!isStepComplete && !isLocked}
            >
              <span className="flex items-center">
                Next Step <FiArrowRight className="ml-2" />
              </span>
            </GradientButton>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Step2Services;
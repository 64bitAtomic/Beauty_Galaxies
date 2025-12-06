import React from 'react';
import { motion } from "framer-motion";
import { Camera } from 'lucide-react';
import { FiArrowRight, FiHome } from "react-icons/fi";
import { SectionTitle, FormField, Input, GradientButton } from '../ui/UIComponents';

const Step1BasicInfo = ({ 
  basicInfo, 
  setBasicInfo, 
  profilePicPreview, 
  setProfilePicPreview,
  handleHomeServiceChange,
  isLocked, 
  onNext, 
  stepVariants 
}) => {
  console.log("User Profile Picture: ",basicInfo.profile_picture)
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBasicInfo({ ...basicInfo, profile_picture: file });
      setProfilePicPreview(URL.createObjectURL(file));
    }
  };

  const isStep1Complete = basicInfo.tagline?.trim() !== "" && basicInfo.business_name?.trim() !== "";

  return (
    <motion.div 
      key="step1" 
      variants={stepVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit"
    >
      <SectionTitle step={1} title="Basic Information" />
      <div className="space-y-6">
        <div className="relative -mt-8 flex justify-center pb-6">
          <motion.div 
            className="relative" 
            whileHover={{ scale: 1.05 }} 
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <img
              src={
                profilePicPreview || 
                (basicInfo.profile_picture ? `http://localhost:5000/uploads/${basicInfo.profile_picture}` : "https://via.placeholder.com/150")
              }
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-xl object-cover"
            />
            {!isLocked && (
              <motion.label
                htmlFor="profile-pic-upload"
                className="absolute bottom-1 right-1 w-10 h-10 bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.15 }}
              >
                <Camera className="w-5 h-5" />
                <input 
                  type="file" 
                  id="profile-pic-upload" 
                  className="hidden" 
                  onChange={handleProfilePicChange} 
                  disabled={isLocked} 
                />
              </motion.label>
            )}
          </motion.div>
        </div>

        <FormField label="Business Name">
          <Input 
            placeholder="Your Business Name" 
            value={basicInfo.business_name || ""} 
            onChange={e => setBasicInfo({ ...basicInfo, business_name: e.target.value })} 
            disabled={isLocked} 
          />
        </FormField>

        <FormField label="Professional Tagline">
          <Input 
            placeholder="e.g., Bridal Makeup Expert" 
            value={basicInfo.tagline || ""} 
            onChange={e => setBasicInfo({ ...basicInfo, tagline: e.target.value })} 
            disabled={isLocked} 
          />
        </FormField>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <h4 className="text-lg font-semibold mb-3 dark:text-white">Address</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
            <FormField label="Street" className="sm:col-span-2">
              <Input 
                placeholder="123 Main St" 
                value={basicInfo.address.street || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, street: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
            
            <FormField label="Area" className="sm:col-span-2">
              <Input 
                placeholder="Downtown" 
                value={basicInfo.address.area || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, area: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
            
            <FormField label="City">
              <Input 
                placeholder="Bhopal" 
                value={basicInfo.address.city || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, city: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
            
            <FormField label="State">
              <Input 
                placeholder="Madhya Pradesh" 
                value={basicInfo.address.state || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, state: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
            
            <FormField label="Postal Code">
              <Input 
                placeholder="462001" 
                value={basicInfo.address.postal_code || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, postal_code: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
            
            <FormField label="Country">
              <Input 
                placeholder="India" 
                value={basicInfo.address.country || ""} 
                onChange={e => setBasicInfo({
                  ...basicInfo, 
                  address: {...basicInfo.address, country: e.target.value}
                })} 
                disabled={isLocked} 
              />
            </FormField>
          </div>
        </div>

{/* Modern Toggle Switch for Home Service with Custom Theme */}
<div className="flex items-center justify-between p-4 rounded-lg transition-all 
             bg-gradient-to-br from-pink-100 via-pink-200 to-purple-200 
             dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 
             border border-purple-200/50 dark:border-gray-700 
             hover:border-purple-300 dark:hover:border-gray-600">
    <div className="flex items-center gap-3">
        {/* Icon with primary text color */}
        <FiHome className="text-purple-800 dark:text-pink-200" size={20}/>
        <div>
            {/* Primary text with theme color */}
            <p className="font-medium text-purple-800 dark:text-pink-200">Home Service</p>
            {/* Sub-text with a slightly lighter theme color for contrast */}
            <p className="text-sm text-purple-600 dark:text-pink-300/80">Do you offer services at the client's location?</p>
        </div>
    </div>
    <label htmlFor="home-service-toggle" className="relative inline-flex items-center cursor-pointer">
        <input
            type="checkbox"
            id="home-service-toggle"
            className="sr-only peer"
            checked={basicInfo.home_services}
            onChange={() => handleHomeServiceChange(basicInfo.home_services === 1 ? 0 : 1)}
            disabled={isLocked}
        />
        {/* Themed toggle switch UI */}
        <div className="w-11 h-6 bg-purple-200 rounded-full peer 
                     dark:bg-gray-700 
                     peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-pink-400 dark:peer-focus:ring-pink-600
                     peer-checked:after:translate-x-full peer-checked:after:border-white 
                     after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                     after:bg-white after:border-gray-300 after:border after:rounded-full 
                     after:h-5 after:w-5 after:transition-all 
                     peer-checked:bg-pink-500">
        </div>
    </label>
</div>

        <div className="flex justify-end pt-4">
          <GradientButton 
            onClick={onNext} 
            disabled={!isStep1Complete && !isLocked}
          >
            <span className="flex items-center">
              Next Step <FiArrowRight className="ml-2" />
            </span>
          </GradientButton>
        </div>
      </div>
    </motion.div>
  );
};

export default Step1BasicInfo;
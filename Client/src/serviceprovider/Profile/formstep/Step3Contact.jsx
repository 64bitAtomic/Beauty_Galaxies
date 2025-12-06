import React from 'react';
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { SectionTitle, FormField, Input, GradientButton, GhostButton } from '../ui/UIComponents';

const Step3Contact = ({ 
  basicInfo, 
  setBasicInfo, 
  isLocked, 
  onNext, 
  onBack, 
  stepVariants 
}) => {
  const isStep3Complete = basicInfo.contact_1?.trim() !== "";
  console.log(basicInfo);
  return (
    <motion.div 
      key="step3" 
      variants={stepVariants} 
      initial="hidden" 
      animate="visible" 
      exit="exit"
    >
      <SectionTitle step={3} title="Contact Details" />
      <div className="space-y-6">
        <FormField label="Primary Contact Number">
          <Input 
            type="tel" 
            placeholder="+91..." 
            value={basicInfo.contact_1 || ""} 
            onChange={e => setBasicInfo({...basicInfo, contact_1: e.target.value})} 
            disabled={isLocked} 
          />
        </FormField>

        <FormField label="Secondary Contact Number (Optional)">
          <Input 
            type="tel" 
            placeholder="+91..." 
            value={basicInfo.contact_2 || ""} 
            onChange={e => setBasicInfo({...basicInfo, contact_2: e.target.value})} 
            disabled={isLocked} 
          />
        </FormField>

        <FormField label="Whatsapp Number (Optional)">
          <Input 
            type="tel" 
            placeholder="+91..." 
            value={basicInfo.whatsapp || ""} 
            onChange={e => setBasicInfo({...basicInfo, whatsapp: e.target.value})} 
            disabled={isLocked} 
          />
        </FormField>

        <div className="flex justify-between items-center pt-4">
          <GhostButton onClick={onBack}>
            <span className="flex items-center">
              <FiArrowLeft className="mr-2" /> Back
            </span>
          </GhostButton>
          <GradientButton 
            onClick={onNext} 
            disabled={!isStep3Complete && !isLocked}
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

export default Step3Contact;
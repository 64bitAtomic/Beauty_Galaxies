import React from 'react';
import { motion } from "framer-motion";
import { FiInfo, FiCheck } from "react-icons/fi";

// Section Title Component
export const SectionTitle = ({ step, title }) => (
  <div className="mb-6">
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-2">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mr-2">
        Step {step}
      </span>
      {title}
    </h2>
  </div> 
);

// Form Field Component
export const FormField = ({ label, children, className = '' }) => (
  <div className={className}>
    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
      {label}
    </label>
    {children}
  </div>
);

// Info Tooltip Component
export const InfoTooltip = ({ content }) => (
  <div className="relative group flex items-center">
    <FiInfo className="w-4 h-4 text-gray-400 dark:text-gray-500 cursor-pointer" />
    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max max-w-xs p-3 bg-gray-800 text-white text-sm rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
      {content}
      <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-800"></div>
    </div>
  </div>
);

// Input Component
export const Input = (props) => (
  <input
    {...props}
    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all duration-300 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed"
  />
);

// Textarea Component
export const Textarea = (props) => (
  <textarea
    {...props}
    rows="4"
    className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all duration-300 resize-none disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed"
  />
);

// Pill Checkbox Component
export const PillCheckbox = ({ id, value, label, checked, onChange, disabled }) => (
  <div>
    <input
      type="checkbox"
      id={id}
      value={value}
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className="hidden"
    />
    <label
      htmlFor={id}
      className={`cursor-pointer flex items-center justify-center px-4 py-2 rounded-full border-2 border-transparent transition-all duration-300 ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${
        checked
          ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow-md"
          : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:border-pink-300 dark:hover:border-purple-400"
      }`}
    >
      {checked && <FiCheck className="mr-2" />}
      {label}
    </label>
  </div>
);

// Gradient Button Component
export const GradientButton = ({ children, onClick, disabled = false, className = '' }) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -2 }}
    whileTap={{ scale: disabled ? 1 : 0.95 }}
    className={`px-6 py-3 font-semibold text-white rounded-xl shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-pink-500 to-purple-500 hover:shadow-pink-500/40 ${className}`}
  >
    {children}
  </motion.button>
);

// Ghost Button Component
export const GhostButton = ({ children, onClick, className = '', disabled = false }) => (
  <motion.button
    onClick={onClick}
    disabled={disabled}
    whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -2 }}
    whileTap={{ scale: disabled ? 1 : 0.95 }}
    className={`px-6 py-3 font-semibold text-pink-500 dark:text-purple-300 bg-transparent border-2 border-pink-400 dark:border-purple-400 rounded-xl transition-all duration-300 hover:bg-pink-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </motion.button>
);

// Sidebar Step Component
export const SidebarStep = ({ icon, step, title, status }) => {
  const getStatusClasses = () => {
    switch (status) {
      case 'active':
        return 'bg-pink-50 dark:bg-gray-700 border-pink-500 text-pink-600 dark:text-pink-300';
      case 'completed':
        return 'border-green-400 text-green-600 dark:text-green-300';
      default: // upcoming
        return 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400';
    }
  };

  return (
    <div className="flex items-center space-x-4">
      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${getStatusClasses()}`}>
        {status === 'completed' ? <FiCheck size={20} /> : icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 dark:text-gray-500">Step {step}</p>
        <p className="font-semibold text-gray-700 dark:text-gray-200">{title}</p>
      </div>
    </div>
  );
};
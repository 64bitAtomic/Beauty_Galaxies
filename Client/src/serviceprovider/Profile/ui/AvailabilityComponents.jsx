import React, { useMemo } from 'react';
import { motion, AnimatePresence } from "framer-motion";

// A placeholder for the InfoTooltip component since its definition was not provided.
export const InfoTooltip = ({ content }) => (
    <div title={content} className="cursor-help">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-info-circle text-gray-400" viewBox="0 0 16 16">
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
            <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.055.465.294.465.59v.858c0 .017-.001.033-.002.05a.5.5 0 0 1-.498.498h-.002c-.27.005-.498-.22-.498-.498v-.858c0-.396-.233-.746-.598-.81l-.45-.083a.5.5 0 0 1-.38-.082L4.07 7.142a.5.5 0 0 1 .38-.082h.082l2.29.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
        </svg>
    </div>
);

// Generate time options utility
const generateTimeOptions = (interval = 30) => {
  const times = [];
  for (let i = 0; i < 24 * 60; i += interval) {
    const hours = Math.floor(i / 60);
    const minutes = i % 60;
    const value = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const label = `${displayHours}:${String(minutes).padStart(2, '0')} ${ampm}`;
    times.push({ value, label });
  }
  return times;
};

// Time Select Component
export const TimeSelect = ({ value, onChange, disabled = false }) => {
  const timeOptions = useMemo(() => generateTimeOptions(30), []);

  const formattedValue = useMemo(() => {
    if (typeof value === 'string' && value.includes(':')) {
      const [hours, minutes] = value.split(':');
      const normalizedHours = hours.padStart(2, '0');
      const normalizedMinutes = minutes.padStart(2, '0');
      return `${normalizedHours}:${normalizedMinutes}`;
    }
    return timeOptions.length > 0 ? timeOptions[0].value : '00:00';
  }, [value, timeOptions]);

  return (
    <select
      value={formattedValue}
      onChange={onChange}
      disabled={disabled}
      className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 disabled:opacity-50 disabled:bg-gray-100 dark:disabled:bg-gray-800"
    >
      {timeOptions.map(time => (
        <option key={time.value} value={time.value}>
          {time.label}
        </option>
      ))}
    </select>
  );
};

// Day Availability Row Component
export const DayAvailabilityRow = ({ day, data, onToggle, onTimeChange, onCopyToAll, isLocked }) => {
  const isAvailable = data.isAvailable;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`grid grid-cols-10 items-center gap-4 p-3 rounded-lg transition-colors duration-300 ${
        isAvailable ? 'bg-pink-50 dark:bg-gray-700/60' : 'bg-transparent'
      }`}
    >
      <div className="col-span-10 sm:col-span-3 flex items-center">
        <input
          type="checkbox"
          id={`check-${day}`}
          checked={isAvailable}
          onChange={() => onToggle(day)}
          disabled={isLocked}
          className="w-5 h-5 text-pink-500 bg-gray-100 border-gray-300 rounded focus:ring-pink-500 dark:focus:ring-pink-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 cursor-pointer disabled:cursor-not-allowed"
        />
        <label htmlFor={`check-${day}`} className="ml-3 font-semibold text-gray-800 dark:text-gray-200 cursor-pointer select-none">
          {day}
        </label>
      </div>
      
      <AnimatePresence>
        {isAvailable && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="col-span-10 sm:col-span-7 grid grid-cols-10 gap-3 items-center"
          >
            <div className="col-span-5 sm:col-span-4">
              <TimeSelect
                value={data.start}
                onChange={(e) => onTimeChange(day, 'start', e.target.value)}
                disabled={isLocked}
              />
            </div>
            <div className="col-span-5 sm:col-span-4">
              <TimeSelect
                value={data.end}
                onChange={(e) => onTimeChange(day, 'end', e.target.value)}
                disabled={isLocked}
              />
            </div>
            <div className="hidden sm:col-span-2 sm:flex justify-center">
              <button
                onClick={() => onCopyToAll(day)}
                title="Apply this time to all selected days"
                disabled={isLocked}
                className="p-2 text-pink-600 dark:text-pink-300 bg-pink-100 dark:bg-gray-600 rounded-full hover:bg-pink-200 dark:hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* FIX: Replaced FiCopy icon with an inline SVG to remove dependency */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/>
                  <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zM9 2H7v.5a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V2z"/>
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!isAvailable && (
        <div className="hidden sm:block sm:col-span-7">
          <p className="text-sm text-center sm:text-left text-gray-400 dark:text-gray-500 italic">Unavailable</p>
        </div>
      )}
    </motion.div>
  );
};

// Main Availability Selector Component
export const AvailabilitySelector = ({ value, onChange, isLocked }) => {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hasSelection = Object.values(value).some(day => day.isAvailable);

  const handleToggle = (day) => {
    if (isLocked) return;
    const newAvailability = { ...value };
    newAvailability[day].isAvailable = !newAvailability[day].isAvailable;
    onChange(newAvailability);
  };

  const handleTimeChange = (day, type, time) => {
    if (isLocked) return;
    const newAvailability = { ...value };
    newAvailability[day][type] = time;
    onChange(newAvailability);
  };

  const handleCopyToAll = (sourceDay) => {
    if (isLocked) return;
    const sourceTime = value[sourceDay];
    const newAvailability = { ...value };
    daysOfWeek.forEach(day => {
      if (newAvailability[day].isAvailable) {
        newAvailability[day].start = sourceTime.start;
        newAvailability[day].end = sourceTime.end;
      }
    });
    onChange(newAvailability);
  };
  
  const applyToWeekdays = () => {
    if (isLocked) return;
    const newAvailability = { ...value };
    daysOfWeek.slice(0, 5).forEach(day => {
      newAvailability[day].isAvailable = true;
    });
    onChange(newAvailability);
  };
  
  const clearAll = () => {
    if (isLocked) return;
    const newAvailability = { ...value };
    daysOfWeek.forEach(day => {
      newAvailability[day].isAvailable = false;
    });
    onChange(newAvailability);
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Set Your Weekly Hours</h4>
          <InfoTooltip content="Select the days you work and set your hours. Use the quick actions for faster setup." />
        </div>
        {!isLocked && (
          <div className="flex items-center gap-2">
            <button 
              onClick={applyToWeekdays} 
              className="px-3 py-1 text-xs font-semibold text-pink-600 dark:text-pink-300 bg-pink-100 dark:bg-gray-700 rounded-full hover:bg-pink-200 dark:hover:bg-gray-600 transition-colors"
            >
              Apply to all weekdays
            </button>
            <button 
              onClick={clearAll} 
              className="px-3 py-1 text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2 bg-gray-50 dark:bg-gray-900/40 p-2 sm:p-4 rounded-xl">
        <AnimatePresence>
          {hasSelection && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="hidden sm:grid grid-cols-10 gap-4 px-3 pb-2 border-b border-gray-200 dark:border-gray-700"
            >
              <div className="col-span-3 text-sm font-bold text-gray-500 dark:text-gray-400">Day</div>
              <div className="col-span-7 grid grid-cols-10 gap-3">
                <div className="col-span-4 text-sm font-bold text-gray-500 dark:text-gray-400">Start Time</div>
                <div className="col-span-4 text-sm font-bold text-gray-500 dark:text-gray-400">End Time</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {daysOfWeek.map(day => (
          <DayAvailabilityRow
            key={day}
            day={day}
            data={value[day]}
            onToggle={handleToggle}
            onTimeChange={handleTimeChange}
            onCopyToAll={handleCopyToAll}
            isLocked={isLocked}
          />
        ))}
      </div>
    </div>
  );
};




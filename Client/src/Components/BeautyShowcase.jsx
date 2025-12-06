import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data for the gallery ---
const galleryItems = [
  {
    id: 1,
    title: "Expert Hairstyling",
    description: "Transform your look with our professional stylists, dedicated to crafting the perfect cut, color, and style for you.",
    imgSrc: "https://img.freepik.com/free-photo/female-hairdresser-making-hairstyle-blonde-woman-beauty-salon_176420-4457.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 2,
    title: "Soothing Pedicures",
    description: "Indulge in a relaxing pedicure experience. We pamper your feet, leaving them soft, beautiful, and rejuvenated.",
    imgSrc: "https://img.freepik.com/free-photo/woman-s-feet-bowl-with-water-petal_329181-18808.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 3,
    title: "Manicure Perfection",
    description: "Our meticulous manicures ensure your nails are flawlessly shaped, polished, and cared for with high-quality products.",
    imgSrc: "https://img.freepik.com/free-photo/home-salon-pedicure-foot-care-treatment-nail-process-professional-pedicures-master-blue-gloves-apply-light-pink-gel-polish_343596-1629.jpg",
  },
  {
    id: 4,
    title: "Revitalizing Facials",
    description: "Experience pure bliss with our custom facials, designed to refresh your skin and give you a radiant, healthy glow.",
    imgSrc: "https://img.freepik.com/free-photo/young-woman-mask-face-relaxing-spa-salon_176420-7582.jpg",
  },
];

// --- Theme Colors ---
const colors = {
  gradient: {
    light: "from-pink-100 via-pink-200 to-purple-200",
    dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
  },
  text: {
    primary: "text-purple-800 dark:text-pink-200",
    secondary: "text-purple-600 dark:text-pink-300",
    title: "text-pink-800 dark:text-pink-400",
  },
  button: {
    bg: "bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm",
    hover: "hover:bg-white/80 dark:hover:bg-gray-700/80",
    text: "text-purple-800 dark:text-pink-300",
  },
  dots: {
    active: "bg-pink-500 dark:bg-pink-400",
    inactive: "bg-pink-200/80 dark:bg-gray-600",
  }
};

// --- Arrow Icon Component for buttons ---
const ArrowIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

// --- Main App Component ---
export default function ImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // --- Autoplay Logic ---
  const advanceSlide = useCallback(() => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % galleryItems.length);
  }, []);

  useEffect(() => {
    if (isHovering) return; // Pause autoplay on hover
    const interval = setInterval(advanceSlide, 4000);
    return () => clearInterval(interval);
  }, [isHovering, advanceSlide]);

  const handleManualInteraction = (index) => {
    setActiveIndex(index);
  };
  
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };
  
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const activeItem = galleryItems[activeIndex];

  // Animation variants for the text content
  const textVariants = {
      enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      exit: { opacity: 0, y: 20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} p-4 sm:p-6 lg:p-8 font-sans overflow-hidden`}>
      <div 
        className="w-full max-w-6xl mx-auto flex flex-col items-center"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        
        {/* --- Header --- */}
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-12"
        >
            <h1 className={`text-4xl md:text-5xl font-bold ${colors.text.title} tracking-tight`}>Services</h1>
            <p className={`mt-2 text-lg ${colors.text.secondary}`}>Experience Beauty and Relaxation</p>
        </motion.div>

        {/* --- Animated Gallery Section --- */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] mb-8 flex items-center justify-center">
          {galleryItems.map((item, index) => {
            const offset = (index - activeIndex);
            const isActive = index === activeIndex;

            return (
              <motion.div
                key={item.id}
                className="absolute w-full h-full flex items-center justify-center cursor-pointer"
                onClick={() => handleManualInteraction(index)}
                initial={false}
                animate={{
                  x: `${offset * 25}%`,
                  scale: isActive ? 1 : 0.75,
                  rotate: `${offset * 10}deg`,
                  zIndex: galleryItems.length - Math.abs(offset),
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                whileHover={{ scale: isActive ? 1.05 : 0.8, opacity: isActive ? 1 : 0.7 }}
              >
                <motion.img
                  src={item.imgSrc}
                  alt={item.title}
                  className="w-auto h-full max-h-[80%] max-w-[80%] object-cover rounded-2xl shadow-2xl"
                  style={{
                     boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  }}
                  animate={{
                    boxShadow: isActive 
                        ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' 
                        : '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                />
              </motion.div>
            );
          })}
        </div>
        
        {/* Navigation Buttons */}
        <div className=" top-1/2 -translate-y-1/2 w-full max-w-7xl flex justify-between px-4 sm:px-10 pointer-events-none">
            <motion.button 
                onClick={handlePrev} 
                className={`w-12 h-12 rounded-full ${colors.button.bg} ${colors.button.hover} ${colors.button.text} flex items-center justify-center shadow-lg pointer-events-auto`}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >
                <ArrowIcon className="w-6 h-6"/>
            </motion.button>
            <motion.button 
                onClick={handleNext} 
                className={`w-12 h-12 rounded-full ${colors.button.bg} ${colors.button.hover} ${colors.button.text} flex items-center justify-center shadow-lg pointer-events-auto`}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >
                <ArrowIcon className="w-6 h-6 transform rotate-180"/>
            </motion.button>
        </div>

        {/* --- Text Content Section --- */}
        <div className="relative w-full max-w-md text-center h-36">
            <AnimatePresence mode="wait">
              <motion.div
                  key={activeIndex}
                  variants={textVariants}
                  initial="exit"
                  animate="enter"
                  exit="exit"
                  className="absolute inset-0"
              >
                <h2 className={`text-2xl sm:text-3xl font-bold ${colors.text.primary}`}>{activeItem.title}</h2>
                <p className={`mt-2 text-base sm:text-lg ${colors.text.secondary} mx-auto`}>
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
        </div>

        {/* --- Navigation Dots --- */}
        <div className="flex justify-center items-center space-x-3 mt-4">
          {galleryItems.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleManualInteraction(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                activeIndex === index ? `${colors.dots.active}` : `${colors.dots.inactive}`
              }`}
              animate={{ scale: activeIndex === index ? 1.25 : 1 }}
              whileHover={{ scale: 1.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


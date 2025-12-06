import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import servicesData from "./Assets/servicesData.json";
import colors from "../utilities/theme";

export default function WomenPrice() {
  const [activeCategory, setActiveCategory] = useState("Hair Styling");

  return (
    <div
      className={`w-full min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} py-16 px-6 flex flex-col items-center`}
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`text-4xl md:text-6xl font-bold ${colors.text.primary} mb-4`}
      >
        Prices
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl text-center mb-10"
      >
        BeautyGalaxies gives premium services at the most affordable cost – 
        bringing luxury beauty within everyone’s reach!
      </motion.p>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-4 mb-12 justify-center">
        {Object.keys(servicesData).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-medium shadow-md transition-all 
              ${
                activeCategory === cat
                  ? "bg-pink-600 text-white dark:bg-pink-500"
                  : `${colors.mobile.bg} text-gray-700 dark:text-gray-200 ${colors.mobile.hover}`
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-6xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-md rounded-2xl p-8 shadow-xl"
        >
          <h2 className={`text-2xl font-semibold ${colors.text.primary} mb-6 text-center`}>
            {activeCategory} Services
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {servicesData[activeCategory].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-xl hover:scale-105 transition-transform"
              >
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className={`text-lg font-semibold ${colors.text.primary}`}>
                    {service.name}
                  </h3>
                  <p className="text-pink-600 dark:text-pink-400 font-bold">
                    {service.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

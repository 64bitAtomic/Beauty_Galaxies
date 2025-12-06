import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from './Assets/makeup.jpg';
import img2 from './Assets/makeup2.jpg';
import img3 from './Assets/hairdry.jpg';
import img4 from './Assets/haricutting.jpg';
import img5 from './Assets/facemask.jpg';
import img6 from './Assets/spa.jpg';

export default function Womenpage() {
  const images = [img1, img2, img3, img4, img5, img6];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
      <AnimatePresence>
        <motion.img
          key={images[index]}
          src={images[index]}
          alt="women style"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          className="absolute w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Overlay with title */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <h1 className="text-white dark:text-pink-200 text-4xl md:text-6xl font-bold drop-shadow-lg">
          Women Beauty Styles
        </h1>
      </div>

      {/* Dots navigation */}
      <div className="absolute bottom-5 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-colors ${
              i === index
                ? "bg-white dark:bg-pink-400"
                : "bg-gray-400 dark:bg-gray-600"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}

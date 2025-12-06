
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react"; 
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";


import videoFile from "./Assets/makeup_tutorial.mp4";

export default function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);


  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
    }
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* 1. Video Background */}
      <video
        ref={videoRef}
        src={'https://imagine-public.x.ai/imagine-public/share-videos/12d003b2-01b3-4889-b356-618f011c45ee.mp4?cache=1'}
        autoPlay
        loop
        muted // Muted is necessary for autoplay in most browsers
        playsInline // Important for iOS
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* 2. Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* 3. Clean, Modern Typography */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl"
          >
            {t("hero.heroTitle")}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg text-neutral-200 md:text-xl max-w-2xl mx-auto"
          >
            {t("hero.heroSubtitle")}
          </motion.p>

          {/* 4. Professional Call-to-Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <motion.button
              onClick={() => navigate('/book')}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-pink-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-pink-700 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 w-full sm:w-auto"
            >
              {t("hero.bookAppointment")}
            </motion.button>
            <motion.button
              onClick={() => navigate('/membership')} // Example route
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-white hover:text-black transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 w-full sm:w-auto"
            >
              {t("hero.becomeMember")}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Mute/Unmute Control for Accessibility */}
      <div className="absolute bottom-6 right-6 z-30">
        <motion.button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </motion.button>
      </div>
    </section>
  );
}

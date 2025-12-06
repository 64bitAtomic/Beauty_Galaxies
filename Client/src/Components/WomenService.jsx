import { motion } from "framer-motion";
import { Scissors, Sparkles, Droplets, CalendarCheck } from "lucide-react";
import bgImage from "./Assets/makeup2.jpg";

export default function WomenService() {
  const services = [
    {
      icon: <Sparkles className="w-10 h-10 text-pink-500" />,
      title: "Makeup",
      desc: "Professional bridal, party, and daily makeup with premium products to enhance your natural beauty.",
    },
    {
      icon: <Scissors className="w-10 h-10 text-purple-500" />,
      title: "Hair Cutting",
      desc: "Trendy and classic haircuts tailored to your style with proper care and precision.",
    },
    {
      icon: <Droplets className="w-10 h-10 text-blue-500" />,
      title: "Spa & Skincare",
      desc: "Relaxing spa treatments, facials, and skin therapies to rejuvenate your body and mind.",
    },
  ];

  return (
    <div
      className="w-full min-h-screen flex flex-col items-center py-16 px-6 relative bg-fixed bg-center bg-cover"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white dark:text-pink-200 mb-4 drop-shadow-lg"
        >
          Our Services
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-200 dark:text-gray-300 max-w-3xl text-center mb-12"
        >
          What we provide – From makeup artistry to hair styling and spa
          treatments, we take care of everything to make you feel beautiful,
          confident, and refreshed.
        </motion.p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-lg rounded-2xl p-8 flex flex-col items-center text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-pink-200 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Book Appointment */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-pink-500 to-purple-500 dark:from-pink-600 dark:to-purple-700 p-8 rounded-2xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between w-full max-w-5xl"
        >
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Ready to Shine?
            </h2>
            <p className="text-lg">
              Book your appointment now and experience beauty like never before!
            </p>
          </div>
          <button className="flex items-center gap-2 bg-white dark:bg-gray-900 text-pink-600 dark:text-pink-400 font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
            <CalendarCheck className="w-5 h-5" />
            Book Appointment
          </button>
        </motion.div>
      </div>
    </div>
  );
}

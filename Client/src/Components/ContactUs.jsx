import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useTranslation, Trans } from "react-i18next";
import colors from "../utilities/theme"; // adjust path if needed

const ContactUs = () => {
  const { t } = useTranslation();

  return (
    <section
      id="contact"
      className="relative py-20 px-6 lg:px-20 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-photo/female-hairdresser-using-hairbrush-hair-dryer_329181-1929.jpg?semt=ais_hybrid&w=740&q=80')",
        }}
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content wrapper */}
      <div className="relative z-10">
        {/* Heading with animation */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent"
          >
            {t("contact.heading")}
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            transition={{ duration: 1 }}
            className="h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mt-3"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              <Trans i18nKey="contact.subHeading">
                Get in{" "}
                <span className="text-pink-400 dark:text-pink-300">Touch</span>
              </Trans>
            </h2>
            <p className="text-lg text-gray-200 leading-relaxed">
              {t("contact.description")}
            </p>
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-pink-400 text-2xl" />
                <span className="text-gray-100">
                  support@beautygalaxies.com
                </span>
              </div>
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-purple-400 text-2xl" />
                <span className="text-gray-100">+1 234 567 890</span>
              </div>
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-indigo-400 text-2xl" />
                <span className="text-gray-100">
                  123 Beauty Street, Glam City, USA
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-xl p-8"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="firstname"
                  placeholder={t("contact.firstname")}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-pink-500 dark:focus:ring-pink-400 focus:outline-none text-gray-800 dark:text-gray-200"
                />
                <input
                  type="text"
                  name="lastname"
                  placeholder={t("contact.lastname")}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-pink-500 dark:focus:ring-pink-400 focus:outline-none text-gray-800 dark:text-gray-200"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder={t("contact.email")}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:outline-none text-gray-800 dark:text-gray-200"
              />
              <textarea
                name="message"
                placeholder={t("contact.message")}
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:outline-none text-gray-800 dark:text-gray-200"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg transition"
              >
                {t("contact.button")}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;


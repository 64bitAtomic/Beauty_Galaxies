import { motion } from "framer-motion";
import { FaHeart, FaUsers, FaRegSmileBeam } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import colors from "../utilities/theme"; // adjust path if needed

const AboutUs = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <FaHeart className="text-pink-500 text-4xl mb-4" />,
      title: t("about.features.passionTitle"),
      desc: t("about.features.passionDesc"),
    },
    {
      icon: <FaUsers className="text-purple-500 text-4xl mb-4" />,
      title: t("about.features.expertTitle"),
      desc: t("about.features.expertDesc"),
    },
    {
      icon: <FaRegSmileBeam className="text-indigo-500 text-4xl mb-4" />,
      title: t("about.features.happinessTitle"),
      desc: t("about.features.happinessDesc"),
    },
  ];

  return (
    <section
      id="about"
      className={`relative bg-gradient-to-b ${colors.gradient.light} ${colors.gradient.dark} py-20 px-6 lg:px-20 overflow-hidden transition-colors duration-300`}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2
          className={`text-4xl md:text-5xl font-bold mb-6 ${colors.text.primary}`}
        >
          {t("about.title")}{" "}
          <span className="text-pink-600 dark:text-pink-400">
            {t("about.brand")}
          </span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          {t("about.subtitle")}
        </p>
      </motion.div>

      {/* Feature Cards */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`rounded-2xl shadow-xl p-8 text-center border transition-colors
              bg-white/80 dark:bg-gray-800/60
              border-gray-200 dark:border-gray-700
              hover:border-pink-500`}
          >
            {feature.icon}
            <h3 className={`text-xl font-semibold mb-3 ${colors.text.primary}`}>
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <button
          className="px-8 py-3 rounded-xl shadow-lg text-lg font-medium transition duration-300 
            bg-pink-600 hover:bg-pink-700 
            dark:bg-pink-500 dark:hover:bg-pink-600 text-white"
        >
          {t("about.cta")}
        </button>
      </motion.div>
    </section>
  );
};

export default AboutUs;

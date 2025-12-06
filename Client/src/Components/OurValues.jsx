import { motion } from "framer-motion";
import { FaHandshake, FaLightbulb, FaHeart, FaUsers } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import colors from "../utilities/theme"; // your color config

const OurValues = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: <FaHandshake className="text-pink-500 dark:text-pink-400 text-4xl" />,
      title: t("values.items.0.title"),
      desc: t("values.items.0.desc"),
    },
    {
      icon: <FaLightbulb className="text-purple-600 dark:text-pink-300 text-4xl" />,
      title: t("values.items.1.title"),
      desc: t("values.items.1.desc"),
    },
    {
      icon: <FaHeart className="text-pink-600 dark:text-pink-400 text-4xl" />,
      title: t("values.items.2.title"),
      desc: t("values.items.2.desc"),
    },
    {
      icon: <FaUsers className="text-purple-700 dark:text-pink-300 text-4xl" />,
      title: t("values.items.3.title"),
      desc: t("values.items.3.desc"),
    },
  ];

  return (
    <section
      id="values"
      className={`relative py-20 px-6 bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark} transition-colors duration-500`}
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-bold ${colors.text.primary}`}
        >
          {t("values.heading")}
        </motion.h2>

        {/* Underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className={`h-1 w-24 mx-auto mt-4 rounded-full ${colors.underline}`}
        />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300"
            >
              {val.icon}
              <h3
                className={`mt-4 text-xl font-semibold ${colors.text.primary}`}
              >
                {val.title}
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;

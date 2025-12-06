import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import colors from "../utilities/theme";

const PlanCard = ({ title, price, features, highlight }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`relative rounded-2xl shadow-lg p-6 w-full sm:w-80 
      bg-white dark:bg-gray-900 transition-colors duration-300 
      border ${highlight ? "border-pink-400 dark:border-pink-500" : "border-gray-200 dark:border-gray-700"}`}
    >
      {highlight && (
        <span className="absolute -top-3 right-4 bg-pink-500 text-white text-xs px-3 py-1 rounded-full">
          Popular
        </span>
      )}
      <h3 className={`text-xl font-bold mb-2 ${colors.text.primary}`}>{title}</h3>
      <p className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
        {price}
      </p>

      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <FaCheck className="text-pink-500 dark:text-pink-400" />
            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className="w-full py-2 px-4 rounded-xl font-semibold 
        bg-gradient-to-r from-pink-500 to-purple-500 text-white 
        hover:opacity-90 transition"
      >
        Choose Plan
      </button>
    </motion.div>
  );
};

export default PlanCard;

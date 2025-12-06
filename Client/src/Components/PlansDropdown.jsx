import { motion } from "framer-motion";
import { FaCrown, FaGem, FaStar } from "react-icons/fa";
import colors from "../utilities/theme"; // adjust import path if needed

const PlansDropdown = () => {
  const plans = [
    {
      title: "3 Months",
      price: "500 SAR",
      icon: <FaStar className="text-pink-500 text-4xl mb-4" />,
      desc: "Perfect for a short-term glow-up with tutorials & exclusive access.",
    },
    {
      title: "6 Months",
      price: "800 SAR",
      icon: <FaGem className="text-purple-500 text-4xl mb-4" />,
      desc: "Half-year membership to stay gorgeous and confident all seasons.",
    },
    {
      title: "12 Months",
      price: "1200 SAR",
      icon: <FaCrown className="text-indigo-500 text-4xl mb-4" />,
      desc: "Full-year VIP access with the best savings & ultimate benefits.",
    },
  ];

  return (
    <div
      className={`w-full overflow-y-auto
                 bg-white dark:bg-gray-900 shadow-xl
                 opacity-0 invisible 
                 group-hover:opacity-100 group-hover:visible 
                 hover:opacity-100 hover:visible
                 transition-all duration-300 p-12 z-50`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className={`rounded-2xl shadow-lg p-8 text-center cursor-pointer border 
              bg-pink-50 dark:bg-gray-800 
              border-gray-200 dark:border-gray-700
              hover:border-pink-500 dark:hover:border-pink-400
              transition-colors`}
          >
            {plan.icon}
            <h3 className={`text-xl font-semibold mb-2 ${colors.text.primary}`}>
              {plan.title}
            </h3>
            <p className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-3">
              {plan.price}
            </p>
            <p className="text-gray-700 dark:text-gray-400 mb-6">{plan.desc}</p>
            <button
              className={`px-6 py-2 rounded-xl shadow-md text-sm font-medium 
                bg-pink-600 dark:bg-pink-500 
                hover:bg-pink-700 dark:hover:bg-pink-600 
                text-white transition-colors`}
            >
              Choose Plan
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PlansDropdown;

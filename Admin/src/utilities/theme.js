// src/theme/colors.js

const colors = {
  // Background gradient for the main page container
  gradient: {
    light: "bg-gray-50",
    dark: "dark:bg-gray-900",
  },

  // Main content card background
  card: {
    light: "bg-white",
    dark: "dark:bg-gray-800"
  },

  // Colors for text elements
  text: {
    // For primary headings like the business name
    primary: "text-gray-800 dark:text-pink-200",
    // For secondary, less important text like taglines or location
    secondary: "text-gray-600 dark:text-gray-400",
    // For interactive text links
    hover: "hover:text-pink-600 dark:hover:text-pink-400",
  },

  // Styles for the service "pills" or "badges"
  badge: {
    bg: "bg-purple-100 dark:bg-gray-700",
    text: "text-purple-800 dark:text-pink-300",
  },

  // Distinct colors for status badges
  verified: "text-blue-500",
  status: {
    accepted: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    requested: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  },
  
  // A consistent color for all informational icons
  icon: "text-purple-600 dark:text-pink-400",
};

export default colors;
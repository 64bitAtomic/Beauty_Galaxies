const colors = {
  // Background gradient for the main card container
  gradient: {
    light: "from-pink-100 via-pink-200 to-purple-200",
    dark: "dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
  },

  // Colors for text elements
  text: {
    // For primary headings like the business name
    primary: "text-purple-800 dark:text-pink-200",
    // For secondary, less important text like taglines or location
    secondary: "text-gray-600 dark:text-gray-400",
    // For interactive text links (not used in the card, but good to have)
    hover: "hover:text-pink-600 dark:hover:text-pink-400",
  },

  // Styles for the service "pills" or "badges"
  badge: {
    bg: "bg-purple-100 dark:bg-gray-700",
    text: "text-purple-800 dark:text-pink-300",
  },

  // A distinct color for the verified badge to make it stand out
  verified: "text-blue-500",

  // A consistent color for all informational icons
  icon: "text-purple-600 dark:text-pink-400",
        mobile: {
        bg: "bg-pink-50 dark:bg-gray-800",
        hover: "hover:bg-pink-200 dark:hover:bg-gray-700",
      },
};

export default colors;
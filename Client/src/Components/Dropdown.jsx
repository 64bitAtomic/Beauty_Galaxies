import { motion } from "framer-motion";

const Dropdown = () => {
  return (
    // This is the visible panel. Its parent handles positioning and visibility.
    <div
      className="w-full overflow-y-auto
                 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 
                 dark:from-gray-900 dark:via-purple-900 dark:to-gray-800
                 shadow-2xl rounded-b-2xl p-10"
    >
      <div className="grid grid-cols-12 gap-10 w-full max-w-7xl mx-auto">
        {/* Left Section */}
        <div className="col-span-3">
          <h3 className="text-lg font-semibold text-pink-700 dark:text-pink-300 mb-4 tracking-wide">
            Explore Beauty Galaxies
          </h3>
          <ul className="space-y-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            <li>
              <a href="#" className="hover:text-pink-500 transition">
                Popular Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-500 transition">
                Special Packages
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-500 transition">
                Seasonal Offers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-500 transition">
                Luxury Spa Combos
              </a>
            </li>
          </ul>
          <div className="mt-6">
            <a
              href="#"
              className="inline-block text-sm font-semibold text-white 
                         bg-gradient-to-r from-pink-500 to-purple-500 
                         dark:from-pink-400 dark:to-purple-600 
                         px-4 py-2 rounded-full shadow-md hover:scale-105 transition"
            >
              Book Now
            </a>
          </div>
        </div>

        {/* Right Section - Service Cards */}
        <div className="col-span-9 grid grid-cols-3 gap-8">
          {/* Card 1 - Haircare */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <img
              src="https://img.freepik.com/premium-photo/woman-hairdresser-is-making-hairstyle-red-hair-girl-beauty-salon_141172-1836.jpg"
              alt="Hairstyle"
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white text-base">
                Haircare & Styling
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                From trendy cuts to elegant styling — redefine your look with
                our experts.
              </p>
              <a
                href="#"
                className="inline-block mt-3 text-sm font-semibold text-pink-600 hover:text-pink-700"
              >
                Explore Services →
              </a>
            </div>
          </motion.div>

          {/* Card 2 - Spa */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <img
              src="https://img.freepik.com/premium-vector/young-beautiful-woman-spa_165488-3067.jpg"
              alt="Spa"
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white text-base">
                Spa & Massage
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Relax, refresh, and rejuvenate with our calming spa experiences.
              </p>
              <a
                href="#"
                className="inline-block mt-3 text-sm font-semibold text-pink-600 hover:text-pink-700"
              >
                Book Now →
              </a>
            </div>
          </motion.div>

          {/* Card 3 - Makeup */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <img
              src="https://img.freepik.com/premium-photo/makeup-artist-doing-makeup-beautiful-woman_102671-2324.jpg"
              alt="Makeup"
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white text-base">
                Makeup Services
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Glam up for any occasion with flawless looks crafted by pros.
              </p>
              <a
                href="#"
                className="inline-block mt-3 text-sm font-semibold text-pink-600 hover:text-pink-700"
              >
                Discover Looks →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dropdown;
import { motion } from 'framer-motion';

const Dropdown = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed ml-5 right-0 left-0 w-[80vw] max-h-[80vh] overflow-y-auto  
                bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50
                dark:from-gray-900 dark:via-purple-900 dark:to-pink-900/20
                shadow-2xl backdrop-blur-sm
                opacity-0 invisible 
                group-hover:opacity-100 group-hover:visible 
                hover:opacity-100 hover:visible
                transition-all duration-300 p-6 z-50"
    >
      <div className="grid grid-cols-12 gap-12 w-full max-w-7xl mx-auto">
        {/* Left Section - Quick Links */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="col-span-3"
        >
          <h3 className="font-bold text-xl bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 
                         bg-clip-text text-transparent mb-6">
            ✨ POPULAR SERVICES
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="group flex items-center text-gray-700 dark:text-gray-300 
                                   hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200">
                <span className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mr-3 
                               opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Signature Spa Packages
              </a>
            </li>
            <li>
              <a href="#" className="group flex items-center text-gray-700 dark:text-gray-300 
                                   hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200">
                <span className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mr-3 
                               opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Bridal Beauty Packages
              </a>
            </li>
            <li>
              <a href="#" className="group flex items-center text-gray-700 dark:text-gray-300 
                                   hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200">
                <span className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mr-3 
                               opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Express Beauty Sessions
              </a>
            </li>
            <li>
              <a href="#" className="group flex items-center text-gray-700 dark:text-gray-300 
                                   hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-200">
                <span className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mr-3 
                               opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Anti-Aging Treatments
              </a>
            </li>
          </ul>
          
          <div className="mt-6">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">🎁 SPECIAL PACKAGES</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Mother-Daughter Spa Day</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Girls Night Out Package</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Corporate Wellness</a></li>
            </ul>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">🌸 SEASONAL OFFERS</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Spring Refresh Package</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Summer Glow Specials</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Holiday Glam Package</a></li>
            </ul>
          </div>

          <motion.div 
            className="mt-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <a href="#" className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 
                                 text-white font-semibold rounded-full shadow-lg hover:shadow-xl 
                                 transition-all duration-300 group">
              <span>Book Now</span>
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                   fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Section - Service Cards */}
        <div className="col-span-9 grid grid-cols-3 gap-6">
          {/* Spa & Massage Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Spa & Massage Services"
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-pink-200 transition-colors">
                  Spa & Massage
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Indulge in our luxurious spa treatments and therapeutic massages designed to rejuvenate your body and soul.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-pink-600 hover:to-rose-600 
                           transition-all duration-200 shadow-lg"
                >
                  Book Now
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Haircare & Hairstyling Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Haircare & Hairstyling"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-purple-200 transition-colors">
                  Haircare & Hairstyling
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Transform your look with our expert hair stylists offering cuts, colors, and treatments for every occasion.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-purple-600 hover:to-indigo-600 
                           transition-all duration-200 shadow-lg"
                >
                  Explore Services
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Makeup Services Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Makeup Services"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-rose-200 transition-colors">
                  Makeup Services
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Professional makeup artistry for weddings, events, or everyday glam. Look stunning for any occasion.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-rose-600 hover:to-pink-600 
                           transition-all duration-200 shadow-lg"
                >
                  Book Session
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Skin Treatments Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Skin Treatments"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-emerald-200 transition-colors">
                  Skin Treatments
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Advanced skincare treatments including facials, peels, and anti-aging solutions for radiant, healthy skin.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-emerald-600 hover:to-teal-600 
                           transition-all duration-200 shadow-lg"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Wellness Packages Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Wellness Packages"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-amber-200 transition-colors">
                  Wellness Packages
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Holistic wellness experiences combining beauty treatments with mindfulness and relaxation therapies.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-amber-600 hover:to-orange-600 
                           transition-all duration-200 shadow-lg"
                >
                  Discover
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Premium Collections Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                alt="Premium Collections"
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h4 className="font-bold text-white text-lg mb-1 group-hover:text-violet-200 transition-colors">
                  Premium Collections
                </h4>
                <p className="text-white/90 text-sm mb-3 leading-relaxed">
                  Exclusive luxury treatments and VIP experiences for the ultimate in beauty and self-care indulgence.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-violet-500 to-purple-500 text-white px-4 py-2 
                           rounded-full text-sm font-semibold hover:from-violet-600 hover:to-purple-600 
                           transition-all duration-200 shadow-lg"
                >
                  View Collection
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-4 right-8 opacity-20">
        <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-4 left-8 opacity-20">
        <div className="w-24 h-24 bg-gradient-to-tr from-rose-400 to-gold-400 rounded-full blur-2xl"></div>
      </div>
    </motion.div>
  );
};

export default Dropdown;






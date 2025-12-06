import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { motion } from "framer-motion";
import { FaPlaneDeparture, FaInfoCircle, FaCloud } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import colors from "../utilities/theme"; 

// Fix default marker icon issue in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const HeroMap = () => {
  const { t } = useTranslation();

  return (
    <section
      className={`relative w-full py-20 bg-gradient-to-b ${colors.gradient.light} ${colors.gradient.dark} overflow-hidden`}
    >
      {/* Floating decorative icons */}
      <motion.div
        className="absolute top-10 left-10 text-5xl text-white/40"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        <FaCloud />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-16 text-5xl text-pink-400/40"
        animate={{ x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      >
        <FaPlaneDeparture />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className={`text-4xl md:text-6xl font-extrabold mb-6 leading-tight ${colors.text.primary}`}
          >
            {t("map.explore")}{" "}
            <span className="text-pink-500">{t("map.title")}</span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-lg">
            {t("map.description")}
          </p>

          {/* Buttons with icons */}
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: "0px 0px 20px rgba(236,72,153,0.8)",
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg"
            >
              <FaPlaneDeparture className="text-lg" /> {t("map.cta.book")}
            </motion.button>
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: "0px 0px 15px rgba(0,0,0,0.6)",
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-800 text-white font-semibold shadow-md"
            >
              <FaInfoCircle className="text-lg" /> {t("map.cta.learn")}
            </motion.button>
          </div>
        </motion.div>

        {/* Right Map */}
        <motion.div
          className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="h-[450px] w-full relative">
            {/* Marker glow pulse */}
            <motion.div
              className="absolute z-10 left-1/2 top-1/2 w-16 h-16 rounded-full bg-pink-500/30 -translate-x-1/2 -translate-y-1/2"
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }}
              transition={{ repeat: Infinity, duration: 2 }}
            ></motion.div>

            <MapContainer
              center={[23.8859, 45.0792]} // Saudi Arabia
              zoom={5}
              scrollWheelZoom={true}
              className="h-full w-full z-0"
            >
              <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='© <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                maxZoom={19}
                minZoom={2}
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Marker position={[23.8859, 45.0792]}>
                  <Popup>📍 {t("map.title")}</Popup>
                </Marker>
              </motion.div>
            </MapContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroMap;

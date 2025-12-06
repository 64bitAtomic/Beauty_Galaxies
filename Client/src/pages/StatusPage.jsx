import { motion } from "framer-motion";
import {
  FaUserMd,
  FaEnvelope,
  FaGraduationCap,
  FaBriefcase,
  FaMoneyBillWave,
} from "react-icons/fa";
import {
  MdPendingActions,
  MdAutorenew,
  MdCheckCircle,
  MdCancel,
} from "react-icons/md";

const StatusCard = ({ info, status }) => {
  const getStatusUI = () => {
    switch (status) {
      case "requested":
        return {
          icon: <MdPendingActions className="text-yellow-500 text-2xl" />,
          label: "Requested",
          color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
        };
      case "processing":
        return {
          icon: <MdAutorenew className="text-blue-500 text-2xl animate-spin" />,
          label: "Processing",
          color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
        };
      case "accepted":
        return {
          icon: <MdCheckCircle className="text-green-500 text-2xl" />,
          label: "Accepted",
          color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
        };
      case "rejected":
        return {
          icon: <MdCancel className="text-red-500 text-2xl" />,
          label: "Rejected",
          color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
        };
      default:
        return {};
    }
  };

  const { icon, label, color } = getStatusUI();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-md mx-auto w-full"
    >
      <div className="rounded-2xl shadow-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FaUserMd className="text-purple-500" /> {info.fullname}
          </h2>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${color}`}
          >
            {icon} {label}
          </span>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-gray-500 dark:text-gray-400" />{" "}
            {info.email}
          </div>
          <div className="flex items-center gap-2">
            <FaMoneyBillWave className="text-green-500" /> {info.fees} SAR
          </div>
          <div className="flex items-center gap-2">
            <FaGraduationCap className="text-indigo-500" /> {info.education}
          </div>
          <div className="flex items-center gap-2">
            <FaBriefcase className="text-blue-500" /> {info.experience}
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <FaUserMd className="text-pink-500" /> {info.speciality}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Example usage
const ProviderStatusPage = () => {
  const info = {
    fullname: "John Doe",
    speciality: "HairStyle",
    email: "example@gmail.com",
    fees: "20",
    education: "MSC",
    experience: "None",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 p-6">
      <StatusCard info={info} status="rejected" />
    </div>
  );
};

export default ProviderStatusPage;

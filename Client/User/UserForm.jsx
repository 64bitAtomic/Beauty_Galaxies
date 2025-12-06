
import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Lock, Camera, Edit3, Save, X } from 'lucide-react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { RiMapPin2Line } from "react-icons/ri";
import upload_area from "../src/assets/upload_area.svg";
import { toast } from 'react-toastify';
import axios from 'axios';
import { AppContext } from '../src/context/AppContext';

// A reusable and animated input field component for a cleaner form structure
const AnimatedInputField = ({ icon, label, children, ...props }) => { // <-- FIXED HERE
  const IconComponent = icon;
  return (
    <motion.div
      className="relative"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">
        {label}
      </label>
      <div className="relative">
        {IconComponent && <IconComponent className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 peer-focus:text-purple-500 transition-colors" />}
        <input
          {...props} // Now 'props' no longer contains 'children'
          className={`
            peer w-full ${IconComponent ? 'pl-12' : 'pl-4'} pr-4 py-3 rounded-lg border-2 
            transition-all duration-300 outline-none
            disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-500
            dark:disabled:bg-gray-700/50 dark:disabled:text-gray-400
            focus:ring-2 focus:ring-purple-400 focus:border-purple-500
            bg-white/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-600
            text-gray-800 dark:text-gray-200
          `}
        />
        {children} {/* We render the children here, as a sibling to the input */}
      </div>
    </motion.div>
  );
};

const UserForm = () => {
  const { getUserProfileData, userData, setUserData } = useContext(AppContext);
  const [userImg, setUserImg] = useState(null);
  const [userFile, setUserFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const token = localStorage.getItem("token");

  const [userInfo, setUserInfo] = useState({
    name: '', email: '', password: '', phone: '',
    address1: '', address2: '',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  });

  const [formData, setFormData] = useState({ ...userInfo });

  const setUserProfileData = async () => {
    try {
      const user = await getUserProfileData();
      if(user){
        console.log(user);
      
      setUserInfo(user);
      setFormData(user);
      setUserImg(user.avatarUrl);
      setPassword(user.password);
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
      toast.error(error.message || "Failed to fetch profile.");
    }
  }

  const updateUserProfileData = async () => {
    try {
      let avatarUrl = userImg;
      if (userFile) {
        const avatarData = new FormData();
        avatarData.append("avatar", userFile);
        const { data } = await axios.post("http://localhost:5000/api/user/upload-avatar", avatarData, { headers: { token , "Content-Type": "multipart/form-data" } });
        avatarUrl = data.avatar_url;
        setUserImg(data.avatar_url);
      }
      setUserImg(avatarUrl);
      console.log("Final Data to submit:", formData);
      const finalData = { ...formData, avatar_url: avatarUrl, password };
      const { data } = await axios.post("http://localhost:5000/api/user/update-profile", finalData, { headers: { token } });
      setUserData(data.user);
      toast.success(data.message);
      return data.user;
    } catch (error) {
      console.error("Error updating user profile:", error);
      toast.error(error.response?.data?.message || "Update failed.");
      return false;
    }
  }

  const handleEdit = () => {
    setIsEditing(true);
    setSaveSuccess(false);
    setFormData({ ...userInfo });
  };


    // const handleSave =  () => {
    //    updateUserProfileData();
    //   setUserImg(userData.avatar_url); 
    //   setUserInfo({ ...formData });
    //   setIsEditing(false);
    // };

    const handleSave = async () => {
  const success = await updateUserProfileData(); // wait for update
  if (success) {
    setUserInfo({ ...formData });   // local state
    setIsEditing(false);
    setSaveSuccess(true);

    // Auto-hide the success message after 2s
    setTimeout(() => setSaveSuccess(false), 2000);
  }
};


  const handleCancel = () => {
    setFormData({ ...userInfo });
    setUserImg(userInfo.avatar_url);
    setUserFile(null);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserFile(file);
      setUserImg(URL.createObjectURL(file));
    }
  };

  useEffect(() => { setUserProfileData(); }, []);

  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className={`min-h-screen bg-gray-100 dark:bg-gray-900 p-4 font-sans`}>
      <motion.div
        className="max-w-3xl mx-auto mt-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden">
          <div className="relative bg-gradient-to-r from-purple-600 to-pink-500 p-8 text-center">
            <motion.div
                className="absolute inset-0 bg-black/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            ></motion.div>
            <div className="relative z-10">
              <h1 className="text-4xl font-bold text-white tracking-tight">Profile Settings</h1>
              <p className="text-pink-100 mt-2">Manage your account information and preferences</p>
            </div>
          </div>

          <div className="relative -mt-8 flex justify-center pb-6">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <img
                src={userImg || upload_area}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-xl object-cover"
              />
              <AnimatePresence>
                {isEditing && (
                  <motion.label
                    htmlFor="doc-img"
                    className="absolute bottom-1 right-1 w-10 h-10 bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Camera className="w-5 h-5" />
                    <input onChange={handleImageChange} type="file" id="doc-img" className="hidden" />
                  </motion.label>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            className="px-8 pb-8"
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <AnimatedInputField label="Full Name" icon={User} type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} disabled={!isEditing} />
              <AnimatedInputField label="Email Address" icon={Mail} type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} disabled={!isEditing} />
              <AnimatedInputField label="Phone Number" icon={Phone} type="tel" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} disabled={!isEditing} />
              <div className="md:col-span-2">
                 <AnimatedInputField label="New Password" icon={Lock} type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} disabled={!isEditing} placeholder={isEditing ? 'Enter new password' : '••••••••'}>
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 hover:text-purple-500 transition" disabled={!isEditing}>
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                 </AnimatedInputField>
              </div>
              <div className="md:col-span-2">
                <AnimatedInputField label="Address Line 1" icon={RiMapPin2Line} type="text" value={formData.address1 || ''} onChange={(e) => handleInputChange('address1', e.target.value)} disabled={!isEditing} placeholder="e.g., 123 Main St" />
              </div>
              <div className="md:col-span-2">
                 <AnimatedInputField label="Address Line 2" icon={RiMapPin2Line} type="text" value={formData.address2 || ''} onChange={(e) => handleInputChange('address2', e.target.value)} disabled={!isEditing} placeholder="e.g., City, Country" />
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <AnimatePresence mode="wait">
                {!isEditing ? (
                  <motion.button
                    key="edit"
                    onClick={handleEdit}
                    className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold shadow-lg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Edit3 className="w-5 h-5" />
                    <span>Edit Profile</span>
                  </motion.button>
                ) : (
                  <motion.div
                    key="save-cancel"
                    className="flex space-x-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <motion.button onClick={handleSave} className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </motion.button>
                    <motion.button onClick={handleCancel} className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <X className="w-5 h-5" />
                      <span>Cancel</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {saveSuccess && (
            <motion.div
              className="fixed bottom-10 right-10 bg-green-500 text-white text-sm font-semibold py-3 px-5 rounded-lg shadow-2xl flex items-center space-x-3 z-50"
              initial={{ opacity: 0, y: 50, scale: 0.3 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <span>✅</span>
              <span>Profile saved successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default UserForm;

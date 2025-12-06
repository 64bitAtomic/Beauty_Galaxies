import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { motion } from "framer-motion";
import { FaUserAlt, FaLock, FaEnvelope, FaSmile, FaEye, FaCheckCircle, FaEyeSlash, FaPhone } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useTranslation } from "react-i18next";
import axios from "axios";
import videoFile from "../Components/Assets/makeup_tutorial.mp4";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const { getUserProfileData } = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(true);
  const [googleUser, setGoogleUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  // 🔹 form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [gender, setGender] = useState("male");
  const [phone, setPhone] = useState("");
  const {setIsDark} = useContext(AppContext);

  const handleGoogleLogin = async (response) => {
    try {
      const userInfo = jwtDecode(response.credential);
      console.log("Google User Info:", userInfo);

      // Example: extract fields
      const { name, email, picture } = userInfo;
      const { data } = await axios.post("http://localhost:5000/api/user/google-auth", { name, email, avatar_url: picture });
      if (data.success) {
        console.log("User logged in via Google:", data.user);
        localStorage.setItem("token", data.token); // Save token
        //localStorage.setItem("user", JSON.stringify(data.user)); // Save user info
        await getUserProfileData();
        setLoading(false);
        setSuccess(true);
        // ✅ Show tick for 2s, then redirect
        setTimeout(() => {
          setSuccess(false);
          window.location.href = "/"; 

          toast.success("Signup successful!");
        }, 2000);
      } else {
        toast.error("Google Login Failed!!");
      }
      console.log("Name:", name);
      console.log("Email:", email);
      console.log("Profile Picture:", picture);

      // You can save this to context / backend
    } catch (err) {
      console.error("Google login decode error:", err);
      toast.error(err.message || "Google login failed");
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const payload = { name: fullName, email, password, gender, phone };

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/user/signup", payload);
      if (res.data.success) {
        console.log("User signed up:", res.data.user);
        localStorage.setItem("token", res.data.token); // Save token
        //localStorage.setItem("user", JSON.stringify(res.data.user)); // Save user info

        await getUserProfileData();
        setLoading(false);
        setSuccess(true);

        // ✅ Show tick for 2s, then redirect
        setTimeout(() => {
          setSuccess(false);
          window.location.href = "/"; 
          toast.success("Signup successful!");
        }, 2000);
      } else {
        toast.error(res.data.message || "Signup failed. Please try again.");
        setLoading(false); // stop spinner if signup fails
      }
    } catch (error) {
      console.error("Error during sign-up:", error.message);
      toast.error("Error during sign-up. Please try again.");
      setLoading(false); // make sure spinner stops on error
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    const payload = { email, password };


    try {
      const { data } = await axios.post("http://localhost:5000/api/user/login", payload);
      if (data.success) {
        console.log("User signed up:", data.user);
        localStorage.setItem("token", data.token); // Save token
        //localStorage.setItem("user", JSON.stringify(data.user)); // Save user info
        setLoading(false);
        setSuccess(true);

        // ✅ Show tick for 2s, then redirect
        setTimeout(() => {
          setSuccess(false);
          window.location.href = "/"; 
          toast.success("Login successful!");
        }, 2000);
      } else {
        toast.error("Login Faild!!");
        setLoading(false)
      }
    } catch (err) {
      console.log(err.message);
      toast.error("Error during Login");
      setLoading(false);
    }

  }

  useEffect(()=>{
     const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  },[])

  return (
    <div className="relative" >
      {/* ✅ Fullscreen loading overlay */}
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {/* ✅ Fullscreen success tick overlay */}
      {success && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <FaCheckCircle className="text-green-500 w-24 h-24 animate-bounce" />
        </div>
      )}
      <div className="flex min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-500">
        {/* Left Section → Video */}
        <div className="hidden md:flex w-1/2 relative">
          <video
            src={videoFile}
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Right Section → Form */}
        <div className="flex w-full md:w-1/2 items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md bg-white/80 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl p-8"
          >
            {/* Heading */}
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
              {isLogin ? t("login.heading") : t("signup.heading")}
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
              {isLogin ? t("login.subheading") : t("signup.subheading")}
            </p>

            {!googleUser ? (
              <>
                {/* Form */}
                <form onSubmit={isLogin ? handleLogin : handleSignUp} className="mt-8 space-y-6">
                  {!isLogin && (
                    <div className="relative">
                      <FaUserAlt className="absolute top-3 left-3 text-pink-500" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t("signup.fullname")}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-pink-500 outline-none"
                      />
                    </div>
                  )}
                  <div className="relative">
                    <FaEnvelope className="absolute top-3 left-3 text-pink-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("common.email")}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  {/* Password field */}
                  <div className="relative">
                    <FaLock className="absolute top-3 left-3 text-purple-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t("common.password")}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {/* Confirm Password (only on Sign Up) */}
                  {!isLogin && (
                    <div className="relative">
                      <FaLock className="absolute top-3 left-3 text-indigo-500" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t("signup.confirmPassword")}
                        className="w-full pl-10 pr-10 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-pink-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  )}
                  {/* Gender field (only on Sign Up) */}
                  {!isLogin && (
                    <div className="relative">
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 
                 bg-transparent text-gray-800 dark:text-gray-200 focus:ring-2 
                 focus:ring-pink-500 outline-none appearance-none"
                        defaultValue=""
                      >
                        <option value="male">
                          {t("signup.gender.male")}
                        </option>
                        <option value="female">{t("signup.gender.female")}</option>
                        <option value="other">{t("signup.gender.other")}</option>
                      </select>
                      <FaUserAlt className="absolute top-3 left-3 text-pink-500" />
                    </div>
                  )}
                  {/* Phone Number field (only on Sign Up) */}
                  {!isLogin && (
                    <div className="relative">
                      <FaPhone className="absolute top-3 left-3 text-purple-500" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("signup.phone")}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 
                 dark:border-gray-600 bg-transparent text-gray-800 
                 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  )}



                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg transition"
                  >
                    {isLogin ? t("login.button") : t("signup.button")}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                  <hr className="flex-1 border-gray-300 dark:border-gray-600" />
                  <span className="px-2 text-gray-500 text-sm">{t("common.or")}</span>
                  <hr className="flex-1 border-gray-300 dark:border-gray-600" />
                </div>

                {/* Dummy Google Login */}
                {/* <button onClick={handleGoogleLogin} className="flex items-center justify-center gap-3 border border-gray-300 dark:border-gray-600 rounded-xl py-3 w-full hover:bg-gray-50 dark:hover:bg-gray-700 transition" > <FcGoogle className="text-xl" /> <span className="text-gray-700 dark:text-gray-200 font-medium"> {isLogin ? t("login.google") : t("signup.google")} </span> </button> */}
                <GoogleLogin onSuccess={handleGoogleLogin} onError={() => console.log("Google login error")} />
              </>
            ) : (
              <div className="flex flex-col items-center gap-4 py-10">
                <FaSmile className="text-5xl text-yellow-500" />
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                  {t("common.welcome")}, {googleUser.name}! 🎉
                </h3>
              </div>
            )}

            {/* Toggle Link */}
            {!googleUser && (
              <div className="mt-6 text-center text-gray-600 dark:text-gray-300">
                {isLogin ? (
                  <p>
                    {t("login.noAccount")}{" "}
                    <button
                      onClick={() => setIsLogin(false)}
                      className="text-pink-600 dark:text-pink-400 font-semibold hover:underline"
                    >
                      {t("login.switchToSignup")}
                    </button>
                  </p>
                ) : (
                  <p>
                    {t("signup.hasAccount")}{" "}
                    <button
                      onClick={() => setIsLogin(true)}
                      className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                    >
                      {t("signup.switchToLogin")}
                    </button>
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;


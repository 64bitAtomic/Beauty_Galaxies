import { useState, useRef, useEffect } from "react";
import axios from "axios";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  animate,
  useMotionValue,
} from "framer-motion";
import {
  HiOutlineUserCircle,
  HiOutlineDocumentText,
  HiOutlineAcademicCap,
  HiOutlineSparkles,
  HiOutlineBanknotes,
  HiOutlineClock,
  HiOutlineShieldCheck,
  HiOutlineUserPlus,
  HiOutlineArrowLeft,
  HiOutlineEye,
  // HiOutlineEyeOff,
} from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import PlansSection from "../Components/PlansSection";
import ImageGallery from "../Components/BeautyShowcase";

// --- Animated Background ---
const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 h-full w-full bg-white dark:bg-gray-950 transition-colors duration-500">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf61c_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf61c_1px,transparent_1px)] bg-[size:18px_28px] pointer-events-none"></div>
    <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(circle_450px_at_60%_320px,#fbf2ff_0%,#f1e1ff_35%,#e1ceff_55%,#d3bbff_85%,transparent_100%)] dark:bg-[radial-gradient(circle_450px_at_60%_320px,#3b0764_0%,#310652_25%,#260540_50%,#1f0433_80%,transparent_100%)] animate-pulse-slow"></div>
  </div>
);

// --- Back Button ---
const BackButton = () => {
  const navigate = useNavigate();
  return (
    <motion.button
      onClick={() => navigate(-1)}
      className="fixed top-5 left-5 z-50 flex items-center justify-center p-3 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-lg shadow-xl ring-1 ring-purple-300 dark:ring-pink-900"
      whileHover={{ scale: 1.12, rotate: -6 }}
      whileTap={{ scale: 0.94 }}
      aria-label="Go back"
    >
      <HiOutlineArrowLeft className="h-6 w-6 text-purple-700 dark:text-pink-200" />
    </motion.button>
  );
};

// --- Features Section ---
const FeaturesSection = () => {
  const features = [
    { icon: HiOutlineBanknotes, title: "Unlimited Earnings", description: "Start your earning from day one" },
    { icon: HiOutlineClock, title: "Flexible Work Hours", description: "Enjoy the freedom to choose your timings" },
    { icon: HiOutlineShieldCheck, title: "100% Safety", description: "A dedicated safety team is here for you" },
    { icon: HiOutlineUserPlus, title: "No Profile Blocking", description: "Your profile will not be blocked" }
  ];
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.12 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 24 } }
  };
  return (
    <section className="px-6 md:px-16 py-20 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm">
      <motion.h3
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55 }}
        className="text-3xl lg:text-4xl font-bold text-center mb-16 text-purple-700 dark:text-pink-300"
      >
        Why Partners Love Beauty Galaxies
      </motion.h3>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-11 text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.21 }}
      >
        {features.map((feature, index) => (
          <motion.div key={index} className="flex flex-col items-center" variants={itemVariants}>
            <div className="flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-pink-100 via-pink-300 to-purple-200 dark:from-gray-800 dark:via-gray-900 dark:to-black mb-7 shadow-2xl border border-gray-200/50 dark:border-gray-900/60">
              <feature.icon className="w-12 h-12 text-purple-700 dark:text-pink-300" />
            </div>
            <h4 className="font-semibold text-xl text-purple-700 dark:text-pink-200">{feature.title}</h4>
            <p className="text-gray-700 dark:text-gray-400 text-sm mt-2 max-w-xs">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

// --- How It Works Section ---
const HowItWorksSection = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start end", "end start"] });
  const lineScaleY = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const steps = [
    { icon: HiOutlineUserCircle, title: "Submit Your Details", description: "Quickly fill out our simple registration form." },
    { icon: HiOutlineDocumentText, title: "Share Your Documents", description: "Upload your professional credentials for verification." },
    { icon: HiOutlineAcademicCap, title: "Get Trained & Collect Kit", description: "Complete our training and receive your starter kit." },
    { icon: HiOutlineSparkles, title: "Start Earning!", description: "Go live on the platform and begin your journey." }
  ];
  const cardVariants = {
    hidden: { opacity: 0, y: 45, scale: 0.93 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } }
  };
  return (
    <section ref={targetRef} className="relative flex flex-col lg:flex-row items-center justify-center gap-16 px-4 md:px-12 py-20 overflow-hidden">
      <div className="w-full lg:w-2/5 flex justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://www.yesmadam.com/_next/image?url=https%3A%2F%2Fcdn.yesmadam.com%2Fimages%2Flive%2Fwebsite%2Fimages%2Fbeauty-chat-images%2FspPair.png&w=1920&q=100"
            alt="Beauty Professionals"
            className="rounded-3xl shadow-2xl h-auto max-h-[480px] w-auto object-cover"
          />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-fit bg-white/80 dark:bg-gray-800/80 backdrop-blur-md px-7 py-3 rounded-xl shadow-md text-center font-semibold text-pink-600 dark:text-pink-300">
            Join Our Elite Professionals
          </div>
        </motion.div>
      </div>
      <div className="w-full lg:w-3/5 flex flex-col items-center p-9 rounded-3xl bg-white/60 dark:bg-black/60 backdrop-blur-xl shadow-2xl ring-1 ring-purple-200 dark:ring-pink-900/10">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-purple-700 dark:text-pink-200">
          Get Started in 4 Easy Steps
        </h3>
        <div className="relative w-full max-w-md">
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-400 via-purple-400 to-blue-400 origin-top rounded-full"
          />
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              className="flex items-start mb-11 last:mb-0 group"
            >
              <div className="z-10 flex-shrink-0 flex items-center justify-center h-12 w-12 bg-white dark:bg-gray-900 border-2 border-pink-400 dark:border-purple-400 rounded-full shadow-lg">
                <step.icon className="w-6 h-6 text-pink-600 dark:text-purple-400" />
              </div>
              <motion.div
                whileHover={{ scale: 1.045, rotate: "-1deg" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="ml-6 flex-1 bg-white/80 dark:bg-gray-800/90 backdrop-blur rounded-xl p-5 shadow-lg group-hover:shadow-2xl group-hover:ring-2 group-hover:ring-pink-400/40"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">{step.title}</h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">{step.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
        <motion.button
          whileHover={{
            scale: 1.045,
            y: -2,
            boxShadow: '0 16px 26px -8px rgba(168,85,247,.25)'
          }}
          whileTap={{ scale: 0.96 }}
          className="mt-12 px-8 py-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-purple-400/50 transition-all duration-300"
        >
          Start Your Application
        </motion.button>
      </div>
    </section>
  );
};

// --- Form Input With Gradient Border and optional Password Eye ---
const FormInput = ({
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = true,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isPassword = type === "password";
  const isConfirmPassword = name === "confirmPassword";
  return (
    <motion.div
      className="relative rounded-lg transition-shadow"
      animate={{
        background: isFocused
          ? 'linear-gradient(to right, #ec4899, #8b5cf6, #3b82f6)'
          : 'linear-gradient(to right, #e2e8f0, #e2e8f0, #e2e8f0)',
        boxShadow: isFocused
          ? "0 0 0 4px #a855f730"
          : "0 0 0 2px #e5e7eb60"
      }}
      transition={{ duration: 0.28 }}
    >
      <div className={`relative p-[2px] w-full rounded-lg transition-all duration-300 ${isFocused ? "shadow-lg" : "bg-gray-200 dark:bg-gray-800"}`}>
        <input
          type={
            isPassword
              ? (isConfirmPassword ? (showConfirmPassword ? "text" : "password") : (showPassword ? "text" : "password"))
              : type
          }
          name={name}
          value={value}
          onChange={onChange}
          autoComplete="off"
          placeholder={placeholder}
          aria-required={required}
          aria-label={placeholder}
          required={required}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 py-3 rounded-[6px] border-none focus:outline-none focus:ring-0 bg-white/90 dark:bg-gray-900/70 backdrop-blur text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 pr-10"
        />
        {isPassword && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-500 focus:outline-none"
            tabIndex={-1}
            onClick={
              isConfirmPassword
                ? () => setShowConfirmPassword(v => !v)
                : () => setShowPassword(v => !v)
            }
            aria-label="Toggle password visibility"
          >
            {((isConfirmPassword && showConfirmPassword) || (!isConfirmPassword && showPassword))
              ? <p>OKAy</p>
              : <HiOutlineEye className="w-5 h-5" />
            }
          </button>
        )}
      </div>
    </motion.div>
  );
};

// --- Auth Modal Form for Login/Signup ---
const AuthForm = ({
  isLogin,
  setIsLogin,
  form,
  setForm,
  loading,
  success,
  handleChange,
  handleLogin,
  handleSignup,
  showPassword,
  setShowPassword,
  showConfirmPassword,
  setShowConfirmPassword,
}) => (
  <motion.div
    initial={{ scale: 0.98, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 140, damping: 16 }}
    className="bg-white/90 dark:bg-gray-950/90 px-7 py-8 rounded-2xl shadow-2xl ring-1 ring-purple-200 dark:ring-pink-900 w-full max-w-md mx-auto z-10"
  >
    <div className="flex justify-center mb-8 space-x-4">
      <button
        className={`py-2 px-6 rounded-xl font-bold text-lg ${isLogin ? "bg-pink-600 text-white shadow" : "bg-gray-200 dark:bg-gray-900 text-gray-700 dark:text-gray-100"} transition`}
        onClick={() => setIsLogin(true)}
        disabled={loading}
      >
        Login
      </button>
      <button
        className={`py-2 px-6 rounded-xl font-bold text-lg ${!isLogin ? "bg-pink-600 text-white shadow" : "bg-gray-200 dark:bg-gray-900 text-gray-700 dark:text-gray-100"} transition`}
        onClick={() => setIsLogin(false)}
        disabled={loading}
      >
        Signup
      </button>
    </div>
    <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4" autoComplete="off">
      {!isLogin && (
        <FormInput name="fullname" value={form.fullname} onChange={handleChange} placeholder="Full Name" />
      )}
      <FormInput name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" />
      {!isLogin && (
        <FormInput name="contact" value={form.contact} onChange={handleChange} placeholder="Contact Number" type="tel" />
      )}
      <FormInput
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="Password"
        type="password"
        showPassword={showPassword}
        setShowPassword={setShowPassword}
      />
      {!isLogin && (
        <FormInput
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          type="password"
          showPassword={showPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
        />
      )}
      <motion.button
        type="submit"
        disabled={loading}
        className="w-full py-3 font-semibold rounded-lg text-lg transition-all duration-300 disabled:cursor-not-allowed shadow-md bg-gradient-to-r from-pink-600 to-purple-500 text-white"
        whileHover={!loading ? { scale: 1.04 } : {}}
        whileTap={!loading ? { scale: 0.97 } : {}}
      >
        {loading ? (
          <span className="flex justify-center items-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="#fff" strokeWidth="4" className="opacity-40" />
              <path d="M4 12A8 8 0 0112 4" stroke="#fff" strokeWidth="4"/>
            </svg>
            {isLogin ? "Logging In..." : "Signing Up..."}
          </span>
        ) : (
          isLogin ? "Login" : "Signup"
        )}
      </motion.button>
      <div className="w-full flex flex-col items-center gap-2 mt-2">
        <div className="w-full flex items-center gap-3">
          <span className="flex-1 h-0.5 bg-gray-300 dark:bg-gray-700" />
          <span className="text-xs text-gray-500">or continue with</span>
          <span className="flex-1 h-0.5 bg-gray-300 dark:bg-gray-700" />
        </div>
        <div id="googleButtonDiv" className="mt-2 w-full flex justify-center"></div>
      </div>
    </form>
    <AnimatePresence>
      {success && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-6 text-center text-green-600 dark:text-green-400 font-bold"
        >
          Success! Redirecting...
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

// --- MAIN PAGE COMPONENT ---
export default function RegisterAsProfessional() {
  // Standard registration form (not auth)
  const [formData, setFormData] = useState({
    name: "", phone: "", city: "", profession: "", gender: "", homeService: false,
  });
  const [isFormValid, setIsFormValid] = useState(false);

  // Auth state
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  // --- Google Identity Services
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      // Initialize with your client ID
      window.google?.accounts.id.initialize({
        client_id:
          "578851650366-i8mobc82ldvptkadpa06pa5ait3vilr4.apps.googleusercontent.com",
        callback: handleCredentialResponse,
      });
      window.google?.accounts.id.renderButton(
        document.getElementById("googleButtonDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    };
    document.body.appendChild(script);

    // eslint-disable-next-line
  }, []);

  const handleCredentialResponse = async (response) => {
    try {
      const id_token = response.credential;
      const { data } = await axios.post(
        "http://localhost:5000/api/service-provider/google-auth",
        { id_token }
      );
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setSuccess(true);
      setTimeout(() => navigate("/serviceprovider"), 2000);
    } catch (err) {
      alert("Google login failed. Try again.");
    }
  };

  const handleAuthChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      return alert("Passwords do not match");
    }
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/service-provider/signup",
        form
      );
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate("/serviceprovider"), 2000);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.msg || "Something went wrong!");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/service-provider/login",
        { email: form.email, password: form.password }
      );
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate("/serviceprovider"), 2000);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.msg || "Something went wrong!");
    }
  };

  // Registration logic
  const baseText = "Be Your Own Boss";
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) => baseText.slice(0, latest));
  
  useEffect(() => {
    const controls = animate(count, baseText.length, {
      type: "tween",
      duration: 2.8,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
      repeatDelay: 2,
    });
    return controls.stop;
  }, []);
  
  useEffect(() => {
    const { name, phone, city, profession, gender } = formData;
    setIsFormValid(Boolean(name && phone && city && profession && gender));
  }, [formData]);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      console.log("Form Submitted:", formData);
      // Real submission logic here
    }
  };
  
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-gray-800 dark:text-gray-200 font-sans">
      <AnimatedBackground />
      <BackButton />
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-3
        bg-gradient-to-r from-pink-100 via-purple-200 to-blue-200
        dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
        shadow-lg scrollbar-hide">
        {/* Left Section: Back + Logo */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => window.history.back()}
            className="flex items-center justify-center p-2 rounded-full
              bg-white/90 dark:bg-gray-900/70
              shadow-md hover:scale-105 transition"
            whileTap={{ scale: 0.9 }}
            aria-label="Go back"
          >
            <HiOutlineArrowLeft className="h-5 w-5 text-purple-700 dark:text-pink-200" />
          </motion.button>
          <span className="text-xl font-bold text-pink-800 dark:text-pink-200">
            Beauty Galaxies
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-300">
            &nbsp;› Register as a Professional
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-1 rounded-full bg-pink-600 text-white font-semibold shadow transition hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-400">
            English
          </button>
          <button className="px-4 py-1 rounded-full text-gray-800 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-900 transition focus:outline-none">
            العربية
          </button>
        </div>
      </header>
  
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between gap-12 px-6 md:px-16 py-16 lg:py-24">
        <motion.div
          className="max-w-xl text-center lg:text-left"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 2.6 } },
          }}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-4xl md:text-6xl font-bold leading-tight text-purple-700 dark:text-pink-200">
            <motion.span>{displayText}</motion.span>
            <motion.span
              className="inline-block w-[4px] h-[48px] md:h-[68px] bg-purple-800 dark:bg-pink-200 ml-2"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </h2>
          <motion.h3 variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
          }} className="text-3xl md:text-5xl font-extrabold text-pink-700 dark:text-pink-400 mt-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
            Earn up to ₹70,000/month
          </motion.h3>
          <motion.p variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
          }} className="mt-6 text-gray-700 dark:text-gray-300 text-lg">
            Join 5,000+ partners across 55+ cities in India.
          </motion.p>
        </motion.div>
        {/* --- Auth Modal Card --- */}
        <AuthForm
          isLogin={isLogin}
          setIsLogin={setIsLogin}
          form={form}
          setForm={setForm}
          loading={loading}
          success={success}
          handleChange={handleAuthChange}
          handleLogin={handleLogin}
          handleSignup={handleSignup}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
        />
      </section>
      <FeaturesSection />
      <HowItWorksSection />
      <PlansSection />
      <ImageGallery />
    </div>
  );
}

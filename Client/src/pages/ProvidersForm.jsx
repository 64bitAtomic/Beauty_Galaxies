import React, { useState, useEffect } from "react";
import axios from "axios";
import myimage from "../Components/Assets/hairdry.jpg";
import { Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

export default function AuthPage() {
  const { setServiceProviderToken , getServiceProviderProfileData} = useContext(AppContext);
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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ✅ Google callback handler
  const handleCredentialResponse = async (response) => {
    try {
      const id_token = response.credential; // Google gives us ID token

      // Send ID token to backend
      const { data } = await axios.post(
        "http://localhost:5000/api/service-provider/google-auth",
        { id_token }
      );

      // Save session
      console.log("Google Auth Success:", data.sToken);
      localStorage.setItem("sToken", data.sToken);
      console.log("sToken in Local Storage: ",localStorage.getItem("sToken"));
      setServiceProviderToken(data.sToken);

      
      //localStorage.setItem("user", JSON.stringify(data.user));

      setSuccess(true);
      setTimeout(() => 
        {
        navigate("/serviceprovider");
        toast.success("Logged in with Google successfully!");
         }, 2000);
    } catch (err) {
      console.error("Google Auth Error:", err);
      alert("Google login failed. Try again.");
    }
  };

  // ✅ Load Google Identity Services
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      console.log("✅ Google SDK loaded");

      // Initialize with your client ID
      window.google?.accounts.id.initialize({
        client_id:
          "578851650366-i8mobc82ldvptkadpa06pa5ait3vilr4.apps.googleusercontent.com",
        callback: handleCredentialResponse,
      });

      // Render the Google button
      window.google?.accounts.id.renderButton(
        document.getElementById("googleButtonDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    };
    document.body.appendChild(script);
  }, []);

  // ✅ SIGNUP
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

      localStorage.setItem("sToken", data.sToken);
      setServiceProviderToken(data.sToken);
      //localStorage.setItem("user", JSON.stringify(data.user));

      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        navigate("/serviceprovider");
      }, 2000);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.msg || "Something went wrong!");
    }
  };

  // ✅ LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/service-provider/login",
        { email: form.email, password: form.password }
      );

      localStorage.setItem("sToken", data.sToken);
      setServiceProviderToken(data.sToken);
      //localStorage.setItem("user", JSON.stringify(data.user));

      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        navigate("/serviceprovider");
      }, 2000);
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.msg || "Something went wrong!");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-between bg-cover bg-center relative"
      style={{ backgroundImage: `url(${myimage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/10"></div>

      {/* Spinner Overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* ✅ Success Overlay */}
      {success && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-50 text-white">
          <CheckCircle2 size={80} className="text-green-400 animate-bounce" />
          <p className="mt-4 text-2xl font-bold">Success!</p>
        </div>
      )}

      {/* Motivational Text (Left Side) */}
      <div className="relative z-10 text-white px-8 md:px-16 max-w-xl hidden md:block animate-fadeInLeft">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg">
          Empower Women 💄💅
        </h1>
        <p className="text-lg md:text-xl leading-relaxed font-medium drop-shadow-md">
          Join our platform and showcase your beauty & styling expertise!
          Whether you’re a{" "}
          <span className="text-pink-400 font-semibold">makeup artist</span>,
          <span className="text-purple-300 font-semibold"> salon expert</span>,
          or{" "}
          <span className="text-pink-300 font-semibold">
            beauty professional
          </span>{" "}
          — this is your chance to grow, connect, and shine. ✨
        </p>
        <p className="mt-4 text-md md:text-lg italic text-gray-200">
          Be part of a community that values women’s skills and helps you reach
          more clients. Start your journey with us today!
        </p>
      </div>

      {/* Right Form */}
      <div className="relative w-full max-w-md p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl m-6 animate-fadeInRight z-10">
        <form
          onSubmit={isLogin ? handleLogin : handleSignup}
          className="space-y-5"
        >
          <h2 className="text-3xl font-bold text-gray-800 text-center drop-shadow-lg">
            {isLogin ? "Welcome Back ✨" : "Join Us ✨"}
          </h2>
          <p className="text-center text-gray-500 mb-4">
            {isLogin
              ? "Login to your account."
              : "Create an account to get started."}
          </p>

          {/* Signup only fields */}
          {!isLogin && (
            <>
              <input
                name="fullname"
                placeholder="Full Name"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-500 shadow-sm"
              />
              <input
                name="contact"
                placeholder="Contact"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-500 shadow-sm"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-500 shadow-sm"
              />
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-500 shadow-sm"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-500 shadow-sm"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </span>
              </div>
            </>
          )}

          {/* Login fields */}
          {isLogin && (
            <>
              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 shadow-sm"
              />
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 shadow-sm"
                />
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-md"
            disabled={loading || success}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <div className="text-center text-gray-400">or</div>

          {/* Google Button Div */}
          <div id="googleButtonDiv" className="flex justify-center"></div>

          {/* Toggle */}
          <p className="text-center text-gray-500">
            {isLogin ? (
              <>
                Don’t have an account?{" "}
                <span
                  className="text-pink-500 font-semibold cursor-pointer hover:underline"
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  className="text-purple-600 font-semibold cursor-pointer hover:underline"
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </span>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}



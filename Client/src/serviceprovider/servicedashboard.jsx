import React, { useEffect, useState, useContext } from "react";
import { BiBell } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Wallet,
  TrendingUp,
  User,
  ClipboardList,
  Menu,
  X,
  Home,
  LogOut,
  Moon,
  Sun,
  Globe,
  Gift,
} from "lucide-react";
import logo from "../Components/Assets/beauty_galaxies.png";
import { AppContext } from "../context/AppContext";
import DashboardPage from "./dashboard";
import Plan from "./Plan";
import MultiStepProfileForm from "../serviceprovider/Profile/MultiStepProfileForm";
import Revenue from "./Revenue";
import MyWallet from "./wallet";
import colors from "../utilities/theme";
import YourRewards from "./YourRewards";
import ServiceProviderRewards from "./ServiceProviderRewards";
import Appointment from "./Appointment";
import SlotManagement from "./SlotManagement";

export default function ServiceProviderLayout() {
  const { ServiceProviderToken, ServiceProviderData, getServiceProviderProfileData } =
    useContext(AppContext);
  const [open, setOpen] = useState(false);
  const { isDark, toggleTheme, setIsDark } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "plan", label: "Plan", icon: ClipboardList },
    { id: "profile", label: "Profile", icon: User },
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "gift", label: "Gift", icon: Gift },
    { id: "revenue", label: "Revenue", icon: TrendingUp },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "rewards", label: "Rewards", icon: ClipboardList },
    { id: "slots", label: "Slots", icon: ClipboardList },
  ];

  const LogOutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("sToken");
    window.location.href = "/";
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardPage />;
      case "plan":
        return <Plan />;
      case "profile":
        return <MultiStepProfileForm />;
      case "gift":
        return <YourRewards />;
      case "appointments":
        return <Appointment/>
      case "revenue":
        return <Revenue />;
      case "wallet":
        return <MyWallet />;
      case "rewards":
        return <ServiceProviderRewards />;
      case "slots":
        return <SlotManagement/>
      default:
        return <DashboardPage />;
    }
  };

  const handleGetServiceProviderData = async () => {
    try {
      await getServiceProviderProfileData();
    } catch (error) {
      console.error("❌ Error fetching service provider data:", error);
    }
  };

  useEffect(() => {
    const initializeData = async () => {
      try {
        const token = ServiceProviderToken || localStorage.getItem("sToken");
        if (token) {
          await handleGetServiceProviderData();
        }
      } catch (error) {
        console.error("❌ Error in useEffect:", error);
      }
    };

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
    initializeData();
  }, [ServiceProviderToken]);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${colors.gradient.light} ${colors.gradient.dark}`}
    >
      {/* Logo */}
      <div className="p-4 md:p-7 space-x-2 flex items-center justify-center md:justify-start">
        <a href="/">
          <h2 className={`text-xl md:text-2xl font-bold ${colors.logoText}`}>
            Beauty Galaxies
          </h2>
        </a>
      </div>

      {/* Navbar */}
      <div className="fixed top-2 left-1/2 transform -translate-x-1/2 z-40 w-[95%] md:w-auto rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between px-4 md:px-8 h-12 md:h-14">
          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-4 md:space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full transition ${
                    isActive
                      ? "bg-black dark:bg-pink-600 text-white shadow-md"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {sidebarOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition ${
                    isActive
                      ? "bg-gray-200 dark:bg-gray-700 text-pink-600"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="fixed top-2 right-2 z-50">
        <div className="flex items-center gap-2 md:gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl px-3 md:px-6 h-12 md:h-14">
          {/* Bell + Avatar */}
          <div className="flex items-center gap-2 md:gap-4">
            <BiBell className="text-xl md:text-2xl text-gray-600 cursor-pointer hover:text-pink-500 transition-colors" />
            <div
              onClick={() => setOpen(!open)}
              className="w-8 h-8 md:w-10 md:h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer"
            >
              {ServiceProviderData?.fullname?.charAt(0) ||
                ServiceProviderData?.name?.charAt(0) ||
                "U"}
            </div>
          </div>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 top-14 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 animate-fade-in">
              <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                Settings
              </p>
              <button
                onClick={toggleTheme}
                className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
              </button>
              <button className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300">
                <Globe className="w-4 h-4" />
                <span>Language</span>
              </button>
              <button
                onClick={LogOutUser}
                className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-red-100 dark:hover:bg-red-700 text-sm text-red-600 dark:text-red-400"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}

          {/* Name (hidden on mobile) */}
          <div className="hidden md:block">
            <p className={`font-medium ${colors.text.primary}`}>
              {ServiceProviderData?.name ||
                ServiceProviderData?.fullname ||
                "User"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {ServiceProviderData?.email || "No email"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 mt-4 px-2 sm:px-4 md:px-8">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </div>
    </div>
  );
}




import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [userData, setUserData] = useState(null);
  const [ServiceProviderData, setServiceProviderData] = useState(null);
  const [ServiceProviderToken, setServiceProviderToken] = useState(localStorage.getItem("sToken") ? localStorage.getItem("sToken") : "");
  const [token,setToken] = useState(localStorage.getItem("token") ? localStorage.getItem("token"):"");
   const { i18n } = useTranslation();
   const [lang, setLang] = useState("en"); // default
   const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  // Load saved language on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "en";
    setLang(savedLang);
    i18n.changeLanguage(savedLang);
    document.body.dir = savedLang === "ar" ? "rtl" : "ltr";
  }, [i18n]);

  const toggleLang = () => {
    const newLang = lang === "ar" ? "en" : "ar";
    setLang(newLang);
    i18n.changeLanguage(newLang);
    document.body.dir = newLang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", newLang); // persist in localStorage
  };

   const toggleTheme = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };
  const getUserProfileData = async () => {
    console.log("Fetching user profile with token:", token);
    try {
      const { data } = await axios.get("http://localhost:5000/api/user/profile", { headers: { token : token } });
      setUserData(data.user);
      console.log("User Loaded: ",data.user);
      return data.user;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      toast.error(error.message || "Failed to fetch profile.");
      return null;
    }
  }

  const getServiceProviderProfileData = async () => {
    console.log("Fetching service provider profile with token:", localStorage.getItem("sToken"));
    console.log("Fetching service provider profile with token:", ServiceProviderToken);
    try {
      const { data } = await axios.get("http://localhost:5000/api/profile/service-provider-data", { headers: { token : ServiceProviderToken} });
      console.log("Service Provider Loaded: ",data.data);
      setServiceProviderData(data.data);
    } catch (error) {
      console.error("Error fetching service provider profile:", error);
      toast.error(error.message || "Failed to fetch profile.");
    }
  }

  const values = { toggleLang, lang , toggleTheme, isDark,setIsDark, getUserProfileData, userData, setUserData, setToken, token, ServiceProviderToken, setServiceProviderToken, getServiceProviderProfileData, ServiceProviderData, setServiceProviderData };

  useEffect(() => {
  if (token) {
    getUserProfileData();
  }else{
    setUserData(null);
  }
}, [token]); 

  return (
    <AppContext.Provider value={values}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;



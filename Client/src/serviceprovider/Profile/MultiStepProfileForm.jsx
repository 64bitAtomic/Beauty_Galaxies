import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GalleryThumbnails } from 'lucide-react';
import { FiUser, FiBriefcase, FiPhone } from "react-icons/fi";
import axios from "axios";

// Import components
import { SidebarStep } from './ui/UIComponents';
import Step1BasicInfo from './formstep/Step1BasicInfo';
import Step2Services from './formstep/Step2Services';
import Step3Contact from './formstep/Step3Contact';
import Step4Portfolio from './formstep/Step4Portfolio';
import serviceData from "../servicesList.json"
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const MultiStepProfileForm = () => {
  // --- State Management ---
  const { ServiceProviderData } = useContext(AppContext);
  const user = ServiceProviderData;
  const token = localStorage.getItem("sToken");
  const [step, setStep] = useState(1);
  const [isEdit, setIsEdit] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [profilePicPreview, setProfilePicPreview] = useState(null);

  const initialAvailability = {
    Monday: { isAvailable: true, start: "09:00", end: "17:00" },
    Tuesday: { isAvailable: true, start: "09:00", end: "17:00" },
    Wednesday: { isAvailable: true, start: "09:00", end: "17:00" },
    Thursday: { isAvailable: true, start: "09:00", end: "17:00" },
    Friday: { isAvailable: true, start: "09:00", end: "17:00" },
    Saturday: { isAvailable: false, start: "10:00", end: "18:00" },
    Sunday: { isAvailable: false, start: "10:00", end: "18:00" },
  };

  const [basicInfo, setBasicInfo] = useState({
    tagline: "",
    business_name: "",
    contact_1: "",
    home_services: 0,
    contact_2: "",
    whatsapp: "",
    profile_picture: null,
    address: { street: "", area: "", city: "", state: "", country: "", postal_code: "" },
    availability: initialAvailability, 
  });
  
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedSub, setSelectedSub] = useState([]);
  const [serviceAmounts, setServiceAmounts] = useState({});
  const [subcatAmounts, setSubcatAmounts] = useState({});
  const [customServices, setCustomServices] = useState([]);
  const [customSubcategories, setCustomSubcategories] = useState({});

  const [portfolio, setPortfolio] = useState({ 
    aboutMe: "",
    gallery: [],
    awards: [{ title: "", file: null }]
  });

  // Data from API
  const [allServices, setAllServices] = useState([]);
  const [allSubcategories, setAllSubcategories] = useState([]);
  const [serviceList, setServiceList] = useState([]);

  // Debug useEffect to monitor service data
  useEffect(() => {
    console.log("Current Service Data:", {
      selectedServices,
      selectedSub,
      serviceAmounts,
      subcatAmounts,
      customServices,
      customSubcategories
    });
  }, [selectedServices, selectedSub, serviceAmounts, subcatAmounts, customServices, customSubcategories]);

  // --- Load existing profile data ---
  useEffect(() => {
    setServiceList(serviceData)
    // Mock services data
    const mockServices = [
      { id: 's1', name: 'Makeup' }, 
      { id: 's2', name: 'Hair Styling' }, 
      { id: 's3', name: 'Nail Art' }
    ];
    const mockSubcategories = [
      { id: 'sc1', service_id: 's1', name: 'Bridal Makeup' }, 
      { id: 'sc2', service_id: 's1', name: 'Party Makeup' },
      { id: 'sc3', service_id: 's2', name: 'Hair Cut' }, 
      { id: 'sc4', service_id: 's2', name: 'Hair Coloring' },
      { id: 'sc5', service_id: 's3', name: 'Manicure' }, 
      { id: 'sc6', service_id: 's3', name: 'Pedicure' }
    ];
    setAllServices(mockServices);
    setAllSubcategories(mockSubcategories);

    const loadData = async () => {
      console.log("Loading Data");
      if (!user || !token) return;

      try {
        console.log("User Token", token);
        const { data } = await axios.get(`http://localhost:5000/api/profile/${user.id}`, {
          headers: { token },
        });
        console.log("Loaded profile data:", data);

        if (data) {
          const fetchedBasic = data.basicInfo || {};
          const fetchedPortfolio = data.portfolio || {};

          // --- UPDATED: Load basic info with new structure ---
          setBasicInfo(prev => ({ 
            ...prev,
            tagline: fetchedBasic.tagline || "",
            business_name: fetchedBasic.business_name || "",
            contact_1: fetchedBasic.contact_1 || "",
            contact_2: fetchedBasic.contact_2 || "",
            whatsapp: fetchedBasic.whatsapp || "",
            profile_picture: fetchedBasic.profile_picture || null,
            home_services: fetchedBasic.home_services || 0,
            address: {
              street: fetchedBasic.street || fetchedBasic.address?.street || "",
              area: fetchedBasic.area || fetchedBasic.address?.area || "",
              city: fetchedBasic.city || fetchedBasic.address?.city || "",
              state: fetchedBasic.state || fetchedBasic.address?.state || "",
              country: fetchedBasic.country || fetchedBasic.address?.country || "",
              postal_code: fetchedBasic.postal_code || fetchedBasic.address?.postal_code || "",
            }
          }));

          // --- UPDATED: Load services data with new structure ---
          if (data.selectedServices) {
            // New structure from backend
            setSelectedServices(data.selectedServices || []);
            setServiceAmounts(data.serviceAmounts || {});
            setSelectedSub(data.selectedSub || []);
            setSubcatAmounts(data.subcatAmounts || {});
            setCustomServices(data.customServices || []);
            setCustomSubcategories(data.customSubcategories || {});
          } else {
            // Fallback to old structure (for backward compatibility)
            if (data.services) {
              setSelectedServices(data.services.map(s => s.service_id) || []);
              const serviceAmts = {};
              data.services.forEach(s => {
                serviceAmts[s.service_id] = s.amount;
              });
              setServiceAmounts(serviceAmts);
            }

            if (data.subcategories) {
              setSelectedSub(data.subcategories.map(sc => sc.subcategory_id) || []);
              const subcatAmts = {};
              data.subcategories.forEach(sc => {
                subcatAmts[sc.subcategory_id] = sc.amount;
              });
              setSubcatAmounts(subcatAmts);
            }

            // Load custom services if available in old structure
            if (data.customServices) {
              setCustomServices(data.customServices.map(cs => ({
                name: cs.name,
                amount: cs.amount
              })) || []);
              
              // Convert custom subcategories to the expected format
              const customSubs = {};
              data.customServices.forEach((cs, idx) => {
                if (cs.subcategories && cs.subcategories.length > 0) {
                  customSubs[idx] = cs.subcategories.map(sub => ({
                    name: sub.name,
                    amount: sub.amount
                  }));
                }
              });
              setCustomSubcategories(customSubs);
            }
          }

          // Convert availability array from backend to object for UI
          if (data.availability && data.availability.length > 0) {
            const availabilityObj = { ...initialAvailability };
            Object.keys(availabilityObj).forEach(day => 
              availabilityObj[day].isAvailable = false
            );
            data.availability.forEach(item => {
              if (availabilityObj[item.day]) {
                availabilityObj[item.day] = { 
                  isAvailable: true, 
                  start: item.start, 
                  end: item.end 
                };
              }
            });
            setBasicInfo(prev => ({ ...prev, availability: availabilityObj }));
          }

          // Load portfolio data
          setPortfolio({
            aboutMe: fetchedPortfolio.description || "",
            gallery: fetchedPortfolio.gallery || [],
            awards: fetchedPortfolio.awards && fetchedPortfolio.awards.length > 0 
              ? fetchedPortfolio.awards 
              : [{ title: "", file: null }],
          });

          setIsEdit(true);
          setIsLocked(true);
        }
      } catch (err) {
        console.error("No previous profile found or error loading data", err);
      }
    };
    loadData();
  }, []);

  // --- Save Functions ---
  const saveBasic = async () => {
    try {
      
      const formData = new FormData();
      Object.entries(basicInfo).forEach(([key, val]) => {
        if (key === 'address' && typeof val === 'object') {
          Object.entries(val).forEach(([addrKey, addrVal]) => {
            formData.append(addrKey, addrVal);
          });
        } else if(key !== 'availability' && key !== 'profile_picture') {
          formData.append(key, val);
        }
      });
      
      if (basicInfo.profile_picture instanceof File) {
        formData.append('profile_picture', basicInfo.profile_picture);
      }
      formData.append("user_id", user.id);

      await axios.post("http://localhost:5000/api/profile/basic", formData, {
        headers: { 
          "Content-Type": "multipart/form-data", 
          token 
        },
      });
      if(step === 1) setStep(2)
      else setStep(4);

    } catch (err) {
      console.error(err);
      alert("Failed to save basic info.");
    }
  };

// Enhanced service saving with better error handling
const saveServices = async () => {
  try {
    if (!user || !token) {
      alert("Please log in again");
      return;
    }

    // Validate at least one service is selected
    if (selectedServices.length === 0 && customServices.length === 0) {
      alert("Please select at least one service or add a custom service");
      return;
    }

    // Convert availability object to array
    const availabilityForBackend = Object.entries(basicInfo.availability)
      .filter(([day, details]) => details.isAvailable)
      .map(([day, details]) => ({
        day,
        start: details.start,
        end: details.end
      }));

    // Prepare predefined services with validation
    const predefinedServicesPayload = selectedServices
      .filter(serviceId => {
        const amount = serviceAmounts[serviceId];
        return !isNaN(parseFloat(amount)) && parseFloat(amount) >= 0;
      })
      .map(serviceId => ({
        service_id: parseInt(serviceId),
        amount: parseFloat(serviceAmounts[serviceId]) || 0
      }));

    // Prepare predefined subcategories with validation
    const predefinedSubcategoriesPayload = selectedSub
      .filter(subId => {
        const amount = subcatAmounts[subId];
        return !isNaN(parseFloat(amount)) && parseFloat(amount) >= 0;
      })
      .map(subId => ({
        subcategory_id: parseInt(subId),
        amount: parseFloat(subcatAmounts[subId]) || 0
      }));

    // Prepare custom services with validation
    const customServicesPayload = customServices
      .filter(service => service.name.trim() !== "" && !isNaN(parseFloat(service.amount)))
      .map((service, idx) => ({
        name: service.name.trim(),
        amount: parseFloat(service.amount) || 0,
        subcategories: (customSubcategories[idx] || [])
          .filter(sub => sub.name.trim() !== "" && !isNaN(parseFloat(sub.amount)))
          .map(sub => ({
            name: sub.name.trim(),
            amount: parseFloat(sub.amount) || 0
          }))
      }));

    const payload = {
      user_id: user.id,
      services: predefinedServicesPayload,
      subcategories: predefinedSubcategoriesPayload,
      customServices: customServicesPayload,
      availability: availabilityForBackend
    };

    console.log("Sending services payload:", payload);

    const { data } = await axios.post(
      "http://localhost:5000/api/profile/services",
      payload,
      { 
        headers: { 
          token,
          'Content-Type': 'application/json'
        },
        timeout: 10000 // 10 second timeout
      }
    );

    console.log("Services saved successfully", data);
    
    // Show success message with stats
    const message = [
      `Services saved successfully!`,
      data.stats?.services ? `• ${data.stats.services} predefined services` : '',
      data.stats?.subcategories ? `• ${data.stats.subcategories} predefined subcategories` : '',
      data.stats?.customServices ? `• ${data.stats.customServices} custom services` : '',
      data.stats?.customSubcategories ? `• ${data.stats.customSubcategories} custom subcategories` : '',
      data.stats?.availability ? `• ${data.stats.availability} availability entries` : ''
    ].filter(Boolean).join('\n');
    
    alert(message);
    setStep(3);
  } catch (err) {
    console.error("Failed to save services:", err);
    
    let errorMessage = "Failed to save services";
    if (err.code === 'ECONNABORTED') {
      errorMessage = "Request timeout - please try again";
    } else if (err.response?.status === 404) {
      errorMessage = "User not found - please log in again";
    } else {
      errorMessage = err.response?.data?.error || err.message;
    }
    
    alert(errorMessage);
  }
};

  const savePortfolio = async () => {
    try {
      
      const formData = new FormData();
      formData.append("user_id", user.id);
      formData.append("description", portfolio.aboutMe);

      portfolio.gallery.forEach((item) => {
        if (item instanceof File) {
          formData.append("gallery", item);
        }
      });

      portfolio.awards.forEach((award) => {
        formData.append("awards_titles", award.title);
        if (award.file instanceof File) {
          formData.append("awards_file", award.file);
        }
      });

      await axios.post("http://localhost:5000/api/profile/portfolio", formData, {
        headers: { 
          "Content-Type": "multipart/form-data", 
          token
        },
      });

      alert("Profile saved successfully!");
      setIsLocked(true);
    } catch (err) {
      console.error(err);
      alert("Failed to save portfolio.");
    }
  };

  // --- Handler Functions ---
  const handleAvailabilityChange = (newAvailability) => {
    setBasicInfo(prev => ({ ...prev, availability: newAvailability }));
  };

  const handleHomeServiceChange = (newHomeService) => {
    setBasicInfo(prev => ({ ...prev, home_services: newHomeService }));
  };

  // --- Step Validation ---
  const isStep1Complete = basicInfo.tagline?.trim() !== "" && basicInfo.business_name?.trim() !== "";
  const isStep2Complete = selectedServices.length > 0 || customServices.length > 0;
  const isStep3Complete = basicInfo.contact_1?.trim() !== "";

  // --- Animation Variants ---
  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-white/70 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-2xl flex overflow-hidden">
      
      {/* Left Sidebar */}
      <aside className="w-1/3 bg-gray-50 dark:bg-gray-900/40 p-8 border-r border-gray-200 dark:border-gray-700 hidden md:block">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {isEdit ? "Edit Profile" : "Create Your Profile"}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Complete the steps to publish.
            </p>
          </div>
          {isEdit && (
            <button 
              onClick={() => setIsLocked(prev => !prev)} 
              className="px-3 py-1 bg-pink-500 text-white rounded-lg text-sm"
            >
              {isLocked ? '✏️ Edit' : '🔒 Lock'}
            </button>
          )}
        </div>
        
        <nav className="space-y-8">
          <SidebarStep 
            icon={<FiUser size={20} />} 
            step={1} 
            title="Basic Information" 
            status={step === 1 ? 'active' : (isStep1Complete ? 'completed' : 'upcoming')}
          />
          <SidebarStep 
            icon={<FiBriefcase size={20} />} 
            step={2} 
            title="Service Details" 
            status={step === 2 ? 'active' : (isStep2Complete ? 'completed' : 'upcoming')}
          />
          <SidebarStep 
            icon={<FiPhone size={20} />} 
            step={3} 
            title="Contact Details" 
            status={step === 3 ? 'active' : (isStep3Complete ? 'completed' : 'upcoming')}
          />
          <SidebarStep 
            icon={<GalleryThumbnails size={20} />} 
            step={4} 
            title="Gallery & Awards" 
            status={step === 4 ? 'active' : 'upcoming'}
          />
        </nav>
      </aside>

      {/* Right Panel - Form Content */}
      <main className="w-full md:w-2/3 p-6 sm:p-8 overflow-y-auto" style={{maxHeight: '90vh'}}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <Step1BasicInfo
              basicInfo={basicInfo}
              setBasicInfo={setBasicInfo}
              profilePicPreview={profilePicPreview}
              setProfilePicPreview={setProfilePicPreview}
              handleHomeServiceChange={handleHomeServiceChange}
              isLocked={isLocked}
              onNext={isLocked ? () => setStep(2) : saveBasic}
              stepVariants={stepVariants}
            />
          )}

          {step === 2 && (
            // In your parent component, make sure you're passing all these props:
<Step2Services
  // Predefined services
  selectedServices={selectedServices}
  setSelectedServices={setSelectedServices}
  selectedSub={selectedSub}
  setSelectedSub={setSelectedSub}
  serviceAmounts={serviceAmounts}
  setServiceAmounts={setServiceAmounts}
  subcatAmounts={subcatAmounts}
  setSubcatAmounts={setSubcatAmounts}
  
  // Custom services
  customServices={customServices}
  setCustomServices={setCustomServices}
  customSubcategories={customSubcategories}
  setCustomSubcategories={setCustomSubcategories}
  
  // Other props
  serviceList={serviceList}
  basicInfo={basicInfo}
  handleAvailabilityChange={handleAvailabilityChange}
  isLocked={isLocked}
  onNext={isLocked ? () => setStep(3) : saveServices}
  onBack={() => setStep(1)}
  stepVariants={stepVariants}
/>
          )}
          
          {step === 3 && (
            <Step3Contact
              basicInfo={basicInfo}
              setBasicInfo={setBasicInfo}
              isLocked={isLocked}
              onNext={isLocked ? () => setStep(4) : saveBasic}
              onBack={() => setStep(2)}
              stepVariants={stepVariants}
            />
          )}

          {step === 4 && (
            <Step4Portfolio
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              isLocked={isLocked}
              onBack={() => setStep(3)}
              onSave={savePortfolio}
              stepVariants={stepVariants}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default MultiStepProfileForm;
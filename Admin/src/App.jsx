import { Route, Routes, useLocation } from "react-router-dom";
// import Navbar from "./Components/Navbar";
// import Login from "./pages/Login";
// import WomenServicePage from "./pages/WomenServicePage";
// import ProvidersForm from "./pages/ProvidersForm";
// import StatusPage from "./pages/StatusPage";
// import ServiceproviderDashboard from "./serviceprovider/servicedashboard";
// import Footer from "./Components/Footer";

// Admin imports
import AdminLayout from "./Admin/AdminLayout";
import AdminDashboard from "./Admin/Dashboard";
import ServiceProviders from "./Admin/ServiceProviders/ServiceProviders";
import Clients from "./Admin/Clients/Clients"; // 
import Home from "./Components/Home";
import ServiceProviderPage from "./pages/ServiceProviderPage";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from "react";

function App() {
  const location = useLocation();

  // The logic that was causing the issue: Home (Login) component must be
  // within <Routes> so it only renders on the root path.

  return (
    <>
        <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <Routes>
        {/* Route for the Home/Login page, visible only on the root path "/" */}
        <Route path="/" element={<Home />} />
        
        {/* Admin routes, accessed via /admin/dashboard, /admin/professionals, etc. */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="serviceproviders" element={<ServiceProviders />} />
          <Route path="clients" element={<Clients />} />
          <Route path="bookings" element={<div>Bookings - coming soon</div>} />
          <Route path="serviceprovider/:business_name" element={<ServiceProviderPage/>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

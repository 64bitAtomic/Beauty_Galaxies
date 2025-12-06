import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import WomenServicePage from "./pages/WomenServicePage";
import ProvidersForm from "./pages/ProvidersForm";
import StatusPage from "./pages/StatusPage";
import Appointment from "./serviceprovider/Appointment";
import Revenue from "./serviceprovider/Revenue";
import MyWallet from "./serviceprovider/wallet";
import ServiceProviderLayout from "./serviceprovider/servicedashboard";
import DashboardPage from "./serviceprovider/dashboard";
import OurPlan from "./serviceprovider/Plan";

import Footer from "./Components/Footer";
import Book from "./pages/Book";
import UserForm from "../User/UserForm";
import UserDashBoard from "../User/UserDashBoard";
import RegisterAsProfessional from "./pages/OurMembers";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


//Chatbot import
import Chatbot from "./Chatbot/Chatbot";
import {Booking} from "./pages/Booking";
import BookingPage from "./pages/BookingPage";
import { useEffect } from "react";

function App() {
  const location = useLocation();

  // Hide Navbar on admin routes
  const hideNavbar = location.pathname.startsWith("/serviceprovider")  || location.pathname.startsWith("/user-dashboard",) || location.pathname.startsWith("/our-members") || location.pathname.startsWith("/login");
  const hideFooter = location.pathname.startsWith("/serviceprovider") || location.pathname.startsWith("/login");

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
      {!hideNavbar && (
        <>
          <Navbar />
        </>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/service" element={<WomenServicePage />} />
        <Route path="/form" element={<ProvidersForm />} />
        <Route path="/status" element={<StatusPage />} />

        {/*user */}
        <Route path="/book" element={<Booking/>} />
        <Route path="/booking/:business_name" element={<BookingPage/>} />
        <Route path="/userform" element={<UserForm />} />
        <Route path="/user-dashboard" element={<UserDashBoard />} />
        <Route path="/our-members" element={<RegisterAsProfessional />} />

        {/* <Route path="/serviceprovider" element={<ServiceproviderDashboard/>} />  */}
        <Route path="/serviceprovider" element={<ServiceProviderLayout />} />

        {/* Admin */}
        {/* <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="professionals" element={<Professionals />} />
          <Route path="clients" element={<Clients />} />
          <Route path="bookings" element={<div>Bookings - coming soon</div>} />
        </Route> */}


      </Routes>
      <Chatbot /> 
      {!hideFooter && (
        <Footer/>
      )}
      
      
      
    </>
  );
}

export default App;

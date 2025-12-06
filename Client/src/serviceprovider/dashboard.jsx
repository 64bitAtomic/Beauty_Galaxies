import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { FaUserTie, FaDollarSign, FaCalendarCheck, FaStar } from "react-icons/fa";
import { AppContext } from "../context/AppContext";

export default function DashboardPage() {
  const { ServiceProviderData } = useContext(AppContext);
  const [stats, setStats] = useState({
    clients: 0,
    earnings: 0,
    appointments: 0,
    ratings: 0,
  });
  const [appointmentsList, setAppointmentsList] = useState([]);

  useEffect(() => {

    // Fetch stats from localStorage
    const storedStats = localStorage.getItem("dashboardStats");
    if (storedStats) setStats(JSON.parse(storedStats));

    // Fetch upcoming appointments from localStorage
    const storedAppointments = localStorage.getItem("appointments");
    if (storedAppointments) setAppointmentsList(JSON.parse(storedAppointments));
  }, []);

  return (
    <div className="px-6 md:px-10 pb-10">
      {/* Header */}
      <header className="p-6 mt-6 md:mt-10 flex flex-col md:flex-row items-center justify-between bg-white/70 backdrop-blur-md rounded-3xl shadow-lg animate-fadeInUp">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Welcome, {ServiceProviderData?.fullname || ServiceProviderData?.email || "User"} ✨
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">
            Your Service Provider Dashboard is ready!
          </p>
        </div>
        <img
          src={ServiceProviderData?.profileImage || "https://images.unsplash.com/photo-1588776814546-1c7b7c2bfe29?auto=format&fit=crop&w=150&q=80"}
          alt="profile"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full shadow-lg object-cover mt-4 md:mt-0 animate-pulse"
        />
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition-all duration-300">
          <FaUserTie className="text-pink-500 text-3xl mb-3 animate-bounce" />
          <p className="text-gray-600">Clients</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">{stats.clients}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition-all duration-300">
          <FaDollarSign className="text-purple-500 text-3xl mb-3 animate-bounce" />
          <p className="text-gray-600">Earnings</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">${stats.earnings}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition-all duration-300">
          <FaCalendarCheck className="text-pink-400 text-3xl mb-3 animate-bounce" />
          <p className="text-gray-600">Appointments</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">{stats.appointments}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition-all duration-300">
          <FaStar className="text-yellow-400 text-3xl mb-3 animate-bounce" />
          <p className="text-gray-600">Ratings</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">{stats.ratings}</p>
        </div>
      </div>

      {/* Upcoming Appointments + Revenue */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 animate-fadeInUp">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Upcoming Appointments
          </h3>
          <ul className="space-y-3">
            {appointmentsList.length > 0 ? (
              appointmentsList.map((appt, index) => (
                <li
                  key={index}
                  className={`p-4 rounded-xl flex justify-between items-center transition-all ${
                    appt.status === "Pending"
                      ? "bg-purple-50 hover:bg-purple-100"
                      : appt.status === "Confirmed"
                      ? "bg-pink-50 hover:bg-pink-100"
                      : "bg-yellow-50 hover:bg-yellow-100"
                  }`}
                >
                  <span>{`${appt.service} - ${appt.date}, ${appt.time}`}</span>
                  <span
                    className={`font-semibold ${
                      appt.status === "Pending"
                        ? "text-purple-500"
                        : appt.status === "Confirmed"
                        ? "text-pink-500"
                        : "text-yellow-500"
                    }`}
                  >
                    {appt.status}
                  </span>
                </li>
              ))
            ) : (
              <li className="text-gray-400">No upcoming appointments</li>
            )}
          </ul>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 animate-fadeInUp">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Revenue Overview
          </h3>
          <div className="w-full h-40 bg-purple-50 rounded-2xl flex items-center justify-center text-gray-400 font-semibold">
            Chart Area
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const { data } = await axios.get("http://localhost:5000/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(data);
      } catch (err) {
        console.error("Fetch stats error:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Analytics</h1>

      <div className="grid md:grid-cols-4 gap-6">
        <StatCard label="Total Users" value={stats?.total_users ?? "—"} />
        <StatCard label="Providers" value={stats?.total_providers ?? "—"} />
        <StatCard label="Active Bookings" value={stats?.active_bookings ?? "—"} />
        <StatCard label="Earnings" value={stats?.total_earnings ?? "—"} prefix="SAR " />
      </div>
    </div>
  );
}

function StatCard({ label, value, prefix = "" }) {
  return (
    <div className="p-6 rounded-2xl bg-white shadow flex flex-col">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-3 text-2xl font-bold text-pink-600">{prefix}{value}</div>
    </div>
  );
}

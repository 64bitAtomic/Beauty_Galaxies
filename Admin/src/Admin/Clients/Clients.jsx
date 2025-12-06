import React, { useEffect, useState, useMemo } from "react";
import { FaBars, FaTimes, FaSort, FaSortUp, FaSortDown } from "react-icons/fa";
import axios from "axios";

/**
 * Clients.jsx
 * - Left vertical hover-expand sidebar (toggleable on mobile).
 * - Sections: Dashboard (stats), Total Clients (table), Client Enquiry,
 * Clients Transactions, Client Management, Referrals.
 * - Card/table click opens modal with full details.
 * - Features: Sortable tables, search bar, and transaction time filters.
 *
 * Note: Replace sample data with API calls as needed. This version persists to localStorage.
 */

const SAMPLE_CLIENTS = [
  {
    id: 1,
    name: "Aisha Khan",
    email: "aisha@example.com",
    phone: "+966501234567",
    address2: "Riyadh",
    avatarUrl: "",
    status: "Active", // Active | Blocked
    createdAt: "2025-01-12",
  },
  {
    id: 2,
    name: "Mohammed Ali",
    email: "mo@example.com",
    phone: "+966509876543",
    address2: "Jeddah",
    services: "Hair",
    photo: "",
    status: "Blocked",
    createdAt: "2025-03-03",
  },
  {
    id: 3,
    name: "Sara Noor",
    email: "sara@example.com",
    phone: "+966512345000",
    city: "Dammam",
    services: "Nails",
    photo: "",
    status: "Active",
    createdAt: "2025-05-20",
  },
  {
    id: 4,
    name: "Fatima Al-Harbi",
    email: "fatima@example.com",
    phone: "+966505554433",
    city: "Riyadh",
    services: "Makeup",
    photo: "",
    status: "Active",
    createdAt: "2025-06-15",
  },
];

const SAMPLE_ENQUIRIES = [
  { id: 1, name: "Rana", email: "rana@example.com", phone: "+966500111222", message: "I need bridal makeup", date: "2025-08-01" },
  { id: 2, name: "Laila", email: "laila@example.com", phone: "+966500333444", message: "Question about hair coloring services.", date: "2025-07-28" },
];

const SAMPLE_TRANSACTIONS = [
  { id: 1, clientId: 1, date: "2025-08-02", amount: 120, method: "Card", note: "Service booking", professional: "Jane Doe" },
  { id: 2, clientId: 2, date: "2025-07-10", amount: 80, method: "Cash", note: "Top-up", professional: "Alia Khan" },
  { id: 3, clientId: 3, date: "2025-06-01", amount: 50, method: "Card", note: "Booking fee", professional: "Sara Ahmed" },
  { id: 4, clientId: 1, date: "2025-08-20", amount: 150, method: "Cash", note: "Additional services", professional: "Jane Doe" },
  { id: 5, clientId: 4, date: "2025-09-23", amount: 200, method: "Card", note: "Wedding package", professional: "Sara Ahmed" },
];

const SAMPLE_REFERRALS = [
  { id: 1, name: "Aisha Khan", phone: "+966501234567", email: "aisha@example.com", code: "REF-AISHA-01", referralsUsed: 3 },
  { id: 2, name: "Sara Noor", phone: "+966512345000", email: "sara@example.com", code: "REF-SARA-02", referralsUsed: 1 },
];

export default function Clients() {
  const [clients, setClients] = useState(SAMPLE_CLIENTS);


  const [enquiries, setEnquiries] = useState(SAMPLE_ENQUIRIES);
  const [transactions] = useState(SAMPLE_TRANSACTIONS);
  const [referrals] = useState(SAMPLE_REFERRALS);

  // UI state
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);

  // New states for sorting, searching, and filtering
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [timeFilter, setTimeFilter] = useState("all");

  const fetchEnquiries = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/disputes/admin/all-disputes`);
      console.log("Fetch enquiries response:", response.data);
      setEnquiries(response.data.data);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
    }
  };

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
    getAllClients();
    fetchEnquiries();
  }, []);


  // Helper function for sorting
  const sortData = (data, config) => {
    if (!config.key) return data;
    const sortedData = [...data].sort((a, b) => {
      if (a[config.key] < b[config.key]) {
        return config.direction === 'asc' ? -1 : 1;
      }
      if (a[config.key] > b[config.key]) {
        return config.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return sortedData;
  };

  const getAllClients = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/clients`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        }, 
      });
      console.log("Fetch clients response:", response.data);
      setClients(response.data.data);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  }


  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Derived filtered and sorted lists using useMemo for performance
  const filteredClients = useMemo(() => {
    let filtered = clients;
    if (searchQuery) {
      filtered = filtered.filter(client =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.phone.includes(searchQuery) ||
        client.address2.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return sortData(filtered, sortConfig);
  }, [clients, searchQuery, sortConfig]);

  const filteredEnquiries = useMemo(() => {
    let filtered = enquiries;
    if (searchQuery) {
      filtered = filtered.filter(enquiry =>
        enquiry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        enquiry.phone.includes(searchQuery) ||
        enquiry.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return sortData(filtered, sortConfig);
  }, [enquiries, searchQuery, sortConfig]);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      const today = new Date();
      const oneWeekAgo = new Date(today);
      oneWeekAgo.setDate(today.getDate() - 7);
      const oneMonthAgo = new Date(today);
      oneMonthAgo.setMonth(today.getMonth() - 1);

      if (timeFilter === "today") {
        return transactionDate.toDateString() === today.toDateString();
      }
      if (timeFilter === "weekly") {
        return transactionDate >= oneWeekAgo;
      }
      if (timeFilter === "monthly") {
        return transactionDate >= oneMonthAgo;
      }
      return true; // "all"
    });

    if (searchQuery) {
      filtered = filtered.filter(transaction => {
        const client = clients.find(c => c.id === transaction.clientId);
        return (
          (client?.fullname.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (transaction.professional.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (transaction.note.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      });
    }

    return sortData(filtered, sortConfig);
  }, [transactions, clients, searchQuery, sortConfig, timeFilter]);


  const filteredReferrals = useMemo(() => {
    let filtered = referrals;
    if (searchQuery) {
      filtered = filtered.filter(referral =>
        referral.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        referral.phone.includes(searchQuery) ||
        referral.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return sortData(filtered, sortConfig);
  }, [referrals, searchQuery, sortConfig]);

  const filteredManagementClients = useMemo(() => {
    let filtered = clients;
    if (searchQuery) {
      filtered = filtered.filter(client =>
        client.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.phone.includes(searchQuery) ||
        client.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return sortData(filtered, sortConfig);
  }, [clients, searchQuery, sortConfig]);

  // Modal open/close functions
  function openModal(client) {
    setSelected(client);
    setShowModal(true);
  }

  function closeModal() {
    setSelected(null);
    setShowModal(false);
  }

  // Client actions
  function blockClient(id) {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Blocked" } : c))
    );
    setSelected((s) => (s && s.id === id ? { ...s, status: "Blocked" } : s));
  }

  function unblockClient(id) {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Active" } : c))
    );
    setSelected((s) => (s && s.id === id ? { ...s, status: "Active" } : s));
  }

  // Download CSV (Excel compatible)
  function downloadCSV(list, filename = "data.csv") {
    if (list.length === 0) return;
    const keys = Object.keys(list[0]).filter(key => key !== 'photo');
    const header = keys.join(",") + "\n";
    const csv = list
      .map((row) =>
        keys
          .map((k) => {
            let val = row[k];
            if (typeof val === "string") {
              return `"${val.replace(/"/g, '""')}"`;
            }
            return val;
          })
          .join(",")
      )
      .join("\n");
    const blob = new Blob([header + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Download PDF via print approach (open new window with table and print)
  function downloadPDF(list, filename = "data.pdf") {
    if (list.length === 0) return;
    const keys = Object.keys(list[0]).filter(key => key !== 'photo');
    const headers = keys.map(k => `<th>${k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</th>`).join("");
    const htmlRows = list
      .map(
        (c) =>
          `<tr>${keys.map(k => `<td>${c[k]}</td>`).join("")}</tr>`
      )
      .join("");
    const html = `
      <html>
        <head>
          <title>${filename}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f8b4d9; color: #4c0144; }
          </style>
        </head>
        <body>
          <h2>${filename}</h2>
          <table>
            <thead>
              <tr>${headers}</tr>
            </thead>
            <tbody>
              ${htmlRows}
            </tbody>
          </table>
        </body>
      </html>
    `;
    const w = window.open("", "_blank");
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 500);
  }

  
  // Render small avatar
  function Avatar({ name, photo, size = 48 }) {
    const initial = name ? name.charAt(0).toUpperCase() : "?";
    if (photo) {
      return <img src={photo} alt={name} className={`w-${size} h-${size} rounded-md object-cover`} />;
    }
    return (
      <div
        className="flex items-center justify-center bg-pink-100 text-pink-600 font-bold rounded-md"
        style={{ width: size, height: size }}
      >
        {initial}
      </div>
    );
  }

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "totalClients", label: "Total Clients" },
    { id: "clientEnquiry", label: "Client Enquiry" },
    { id: "clientTransactions", label: "Client Transactions" },
    { id: "clientManagement", label: "Client Management" },
    { id: "referrals", label: "Referrals" },
  ];

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <FaSort size={12} className="text-gray-400" />;
    }
    if (sortConfig.direction === 'asc') {
      return <FaSortUp size={12} className="text-pink-600" />;
    }
    return <FaSortDown size={12} className="text-pink-600" />;
  };

  const currentData = useMemo(() => {
    switch (currentSection) {
      case "totalClients":
        return filteredClients;
      case "clientEnquiry":
        return filteredEnquiries;
      case "clientTransactions":
        return filteredTransactions;
      case "clientManagement":
        return filteredManagementClients;
      case "referrals":
        return filteredReferrals;
      default:
        return [];
    }
  }, [currentSection, filteredClients, filteredEnquiries, filteredTransactions, filteredManagementClients, filteredReferrals]);



  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Mobile-only header with menu button */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-16 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-pink-600 text-white flex items-center justify-center font-semibold text-sm">AG</div>
          <div className="text-sm font-semibold text-pink-600">Admin Panel</div>
        </div>
        <button className="p-2 text-pink-600" onClick={() => setMobileSidebarOpen(true)}>
          <FaBars size={20} />
        </button>
      </header>

      {/* Left vertical bar for desktop */}
      <aside onMouseEnter={() => setSidebarExpanded(true)} onMouseLeave={() => setSidebarExpanded(false)} className={`hidden md:block sticky top-30 z-20 h-[calc(90vh-180px)]`}>
        <div
          className={`flex flex-col items-center gap-4 p-2 bg-white/90 rounded-r-2xl shadow h-full sticky top-0 transition-all duration-200`}
          style={{
            width: sidebarExpanded ? 220 : 64,
            minHeight: '100vh',
          }}
        >
          <div className="w-full flex items-center justify-between px-2 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-pink-600 text-white flex items-center justify-center font-semibold">AG</div>
              {sidebarExpanded && <div className="text-sm font-semibold text-pink-600">Admin Panel</div>}
            </div>
          </div>
          <div className="flex-1 w-full mt-4">
            {sidebarItems.map((it) => {
              const active = currentSection === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => setCurrentSection(it.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-2 hover:bg-pink-50 transition ${
                    active ? "bg-pink-100 border border-pink-200" : ""
                  }`}
                >
                  <div className="w-8 h-8 rounded-md bg-pink-200 flex items-center justify-center text-pink-700">
                    {it.label.charAt(0)}
                  </div>
                  {sidebarExpanded && <span className="text-sm font-medium">{it.label}</span>}
                </button>
              );
            })}
          </div>
          {sidebarExpanded && (
            <div className="w-full mt-2 text-xs text-gray-600 px-2 pb-4">
              <div>Total Clients: {clients.length}</div>
              <div>Active Clients: {clients.filter((c) => c.status === "Active").length}</div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile overlay sidebar when toggled */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 max-h-[47vh] flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-lg p-4 overflow-auto transition-transform duration-300 transform translate-x-0">
            <div className="flex items-center justify-between mb-4">
              <div className="text-lg font-semibold text-pink-600">Admin</div>
              <button className="text-sm text-pink-600" onClick={() => setMobileSidebarOpen(false)}>
                <FaTimes size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {sidebarItems.map((it) => (
                <button
                  key={it.id}
                  onClick={() => {
                    setCurrentSection(it.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg hover:bg-pink-50 transition ${currentSection === it.id ? "bg-pink-100 border border-pink-200" : ""}`}
                >
                  {it.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main content area */}
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        {/* Section header & controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 sticky top-0 bg-gray-50 z-10 py-2">
          <h1 className="text-2xl font-bold text-pink-600">
            {sidebarItems.find((s) => s.id === currentSection)?.label}
          </h1>

          <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
            {currentSection !== "dashboard" && (
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
              />
            )}
            {(currentSection === "totalClients" || currentSection === "clientEnquiry" || currentSection === "clientTransactions" || currentSection === "clientManagement" || currentSection === "referrals") && (
              <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                <button
                  onClick={() => downloadCSV(currentData)}
                  className="px-3 py-2 rounded-md bg-pink-50 text-pink-700 hover:bg-pink-100 text-sm"
                >
                  Download as Excel
                </button>
                <button
                  onClick={() => downloadPDF(currentData)}
                  className="px-3 py-2 rounded-md bg-pink-600 text-white hover:bg-pink-700 text-sm"
                >
                  Download as PDF
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* --- DASHBOARD (simple stats) --- */}
        {currentSection === "dashboard" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-6 shadow">
              <div className="text-sm text-gray-500">Total Clients</div>
              <div className="text-3xl font-bold text-pink-600 mt-1">{clients.length}</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow">
              <div className="text-sm text-gray-500">Active Clients</div>
              <div className="text-3xl font-bold text-green-600 mt-1">{clients.filter(c => c.status === "Active").length}</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow">
              <div className="text-sm text-gray-500">Blocked Clients</div>
              <div className="text-3xl font-bold text-red-600 mt-1">{clients.filter(c => c.status === "Blocked").length}</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow">
              <div className="text-sm text-gray-500">Total Enquiries</div>
              <div className="text-3xl font-bold text-yellow-600 mt-1">{enquiries.length}</div>
            </div>
          </div>
        )}

        ---

        {/* --- TOTAL CLIENTS (table with sorting and search) --- */}
        {currentSection === "totalClients" && (
          <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr>
                  {["ID", "Full Name", "Email", "Phone", "City", "Joined At"].map((h) => {
                    const key = h.toLowerCase().replace(/\s/g, '');
                    return (
                      <th
                        key={key}
                        className="px-3 py-2 text-xs text-gray-500 cursor-pointer hover:bg-gray-100 transition"
                        onClick={() => requestSort(key)}
                      >
                        <div className="flex items-center gap-1">
                          {h}
                          {getSortIcon(key)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredClients.length === 0 && (
                  <tr><td colSpan="8" className="py-4 text-center text-gray-500">No clients found.</td></tr>
                )}
                {filteredClients.map((c) => (
                  <tr key={c.id} className="border-t hover:bg-gray-50 transition">
                    <td className="px-3 py-2 text-sm">{c.id}</td>
                    <td className="px-3 py-2 text-sm">{c.name}</td>
                    <td className="px-3 py-2 text-sm">{c.email}</td>
                    <td className="px-3 py-2 text-sm">{c.phone}</td>
                    <td className="px-3 py-2 text-sm">{c.address2}</td>
                    <td className="px-3 py-2 text-sm">{c.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        ---

        {/* --- CLIENT ENQUIRY (table with sorting and search) --- */}
        {currentSection === "clientEnquiry" && (
          <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr>
                  {["ID", "Name", "Email", "Phone", "Message", "Date"].map((h) => {
                    const key = h.toLowerCase();
                    return (
                      <th
                        key={key}
                        className="px-3 py-2 text-xs text-gray-500 cursor-pointer hover:bg-gray-100 transition"
                        onClick={() => requestSort(key)}
                      >
                        <div className="flex items-center gap-1">
                          {h}
                          {getSortIcon(key)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.length === 0 && (
                  <tr><td colSpan="6" className="py-4 text-center text-gray-500">No new enquiries.</td></tr>
                )}
                {filteredEnquiries.map((e) => (
                  <tr key={e.id} className="border-t hover:bg-gray-50 transition">
                    <td className="px-3 py-2 text-sm">{e.id}</td>
                    <td className="px-3 py-2 text-sm">{e.name}</td>
                    <td className="px-3 py-2 text-sm">{e.email}</td>
                    <td className="px-3 py-2 text-sm">{e.phone}</td>
                    <td className="px-3 py-2 text-sm max-w-xs">{e.message}</td>
                    <td className="px-3 py-2 text-sm">{e.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        ---

        {/* --- CLIENT TRANSACTIONS (table with sorting, search and time filters) --- */}
        {currentSection === "clientTransactions" && (
          <>
            <div className="flex flex-wrap gap-2 mb-4">
              {["all", "today", "weekly", "monthly"].map((f) => (
                <button
                  key={f}
                  onClick={() => setTimeFilter(f)}
                  className={`px-3 py-2 rounded-lg text-sm ${
                    timeFilter === f ? "bg-pink-600 text-white" : "bg-pink-50 text-pink-700"
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    {["Txn ID", "Client", "Professional", "Date", "Amount", "Method", "Note"].map((h) => {
                      const key = h.toLowerCase().replace(/\s/g, '');
                      return (
                        <th
                          key={key}
                          className="px-3 py-2 text-xs text-gray-500 cursor-pointer hover:bg-gray-100 transition"
                          onClick={() => requestSort(key === 'client' ? 'clientId' : key)}
                        >
                          <div className="flex items-center gap-1">
                            {h}
                            {getSortIcon(key === 'client' ? 'clientId' : key)}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 && (
                    <tr><td colSpan="7" className="py-4 text-center text-gray-500">No transactions found.</td></tr>
                  )}
                  {filteredTransactions.map((t) => {
                    const client = clients.find((c) => c.id === t.clientId);
                    return (
                      <tr key={t.id} className="border-t hover:bg-gray-50 transition">
                        <td className="px-3 py-2 text-sm">{t.id}</td>
                        <td className="px-3 py-2 text-sm">{client?.fullname || "—"}</td>
                        <td className="px-3 py-2 text-sm">{t.professional}</td>
                        <td className="px-3 py-2 text-sm">{t.date}</td>
                        <td className="px-3 py-2 text-sm">{t.amount} SAR</td>
                        <td className="px-3 py-2 text-sm">{t.method}</td>
                        <td className="px-3 py-2 text-sm">{t.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        ---

        {/* --- CLIENT MANAGEMENT (table with actions, sorting and search) --- */}
        {currentSection === "clientManagement" && (
          <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr>
                  {["ID", "Name", "Email", "Status", "Actions"].map((h) => {
                    const key = h.toLowerCase();
                    return (
                      <th
                        key={key}
                        className={`px-3 py-2 text-xs text-gray-500 ${key === 'actions' ? '' : 'cursor-pointer hover:bg-gray-100 transition'}`}
                        onClick={() => key !== 'actions' && requestSort(key)}
                      >
                        <div className="flex items-center gap-1">
                          {h}
                          {key !== 'actions' && getSortIcon(key)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredManagementClients.length === 0 && (
                  <tr><td colSpan="5" className="py-4 text-center text-gray-500">No clients to manage.</td></tr>
                )}
                {filteredManagementClients.map((c) => (
                  <tr key={c.id} className="border-t hover:bg-gray-50 transition">
                    <td className="px-3 py-2 text-sm">{c.id}</td>
                    <td className="px-3 py-2 text-sm">{c.fullname}</td>
                    <td className="px-3 py-2 text-sm">{c.email}</td>
                    <td className="px-3 py-2 text-sm">{c.status}</td>
                    <td className="px-3 py-2 text-sm flex gap-2">
                      <button onClick={() => openModal(c)} className="px-2 py-1 rounded bg-pink-50 text-pink-700">View</button>
                      {c.status === "Active" ? (
                        <button onClick={() => blockClient(c.id)} className="px-2 py-1 rounded bg-red-50 text-red-700">Block</button>
                      ) : (
                        <button onClick={() => unblockClient(c.id)} className="px-2 py-1 rounded bg-green-50 text-green-700">Unblock</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        ---

        {/* --- REFERRALS (table with sorting and search) --- */}
        {currentSection === "referrals" && (
          <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr>
                  {["ID", "Client Name", "Referral Code", "Referrals Used"].map((h) => {
                    const key = h.toLowerCase().replace(/\s/g, '');
                    return (
                      <th
                        key={key}
                        className="px-3 py-2 text-xs text-gray-500 cursor-pointer hover:bg-gray-100 transition"
                        onClick={() => requestSort(key)}
                      >
                        <div className="flex items-center gap-1">
                          {h}
                          {getSortIcon(key)}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredReferrals.length === 0 && (
                  <tr><td colSpan="4" className="py-4 text-center text-gray-500">No referral data found.</td></tr>
                )}
                {filteredReferrals.map((r) => (
                  <tr key={r.id} className="border-t hover:bg-gray-50 transition">
                    <td className="px-3 py-2 text-sm">{r.id}</td>
                    <td className="px-3 py-2 text-sm">{r.name}</td>
                    <td className="px-3 py-2 text-sm">{r.code}</td>
                    <td className="px-3 py-2 text-sm">{r.referralsUsed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
              <div>
                <div className="font-semibold text-lg">{selected.fullname}</div>
                <div className="text-sm text-gray-500">{selected.services} • {selected.city}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm text-gray-500">{selected.status}</div>
                <button onClick={closeModal} className="p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="col-span-1 flex flex-col items-center gap-3 text-center">
                <Avatar name={selected.fullname} photo={selected.photo} size={140} />
                <div className="text-sm text-gray-600">{selected.email}</div>
                <div className="text-sm text-gray-600">{selected.phone}</div>
                <div className="text-sm text-gray-600">Joined: {selected.createdAt}</div>
                <div className={`mt-2 px-3 py-1 rounded text-sm ${selected.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {selected.status}
                </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <h3 className="font-semibold mb-2">Details</h3>
                <p className="text-sm text-gray-700 mb-4">Client interested in: {selected.services}</p>

                <div className="flex gap-2 flex-wrap">
                  {selected.status !== "Blocked" ? (
                    <button onClick={() => { blockClient(selected.id); }} className="px-3 py-2 rounded bg-red-50 text-red-700 text-sm">
                      Block Client
                    </button>
                  ) : (
                    <button onClick={() => { unblockClient(selected.id); }} className="px-3 py-2 rounded bg-green-50 text-green-700 text-sm">
                      Unblock Client
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
  }
import React, { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; // Using react-icons for a better visual experience

/**
 * Professionals.jsx
 * - Left vertical hover-expand sidebar (toggleable on mobile).
 * - Sections: Professionals (cards + filters), Active, UnSubscribed, List (table + export),
 * Transactions, Manage Professionals.
 * - Card click opens modal with full details + Approve action (persist in localStorage).
 *
 * Note: Replace sample data with API calls as needed. This version persists to localStorage.
 */

const SAMPLE_PROFESSIONALS = [
  {
    id: 1,
    fullname: "Jane Doe",
    email: "jane@example.com",
    phone: "+966512345678",
    city: "Riyadh",
    profession: "Makeup Artist",
    bio: "Experienced makeup artist for bridal and events.",
    photo: "", // empty -> fallback avatar
    status: "Requested", // Requested | Approved | Rejected
    subscriptionActive: true,
    blocked: false,
    createdAt: "2024-10-01",
  },
  {
    id: 2,
    fullname: "Alia Khan",
    email: "alia@example.com",
    phone: "+966598765432",
    city: "Jeddah",
    profession: "Hair Stylist",
    bio: "Specializes in modern styling & coloring.",
    photo: "",
    status: "Approved",
    subscriptionActive: true,
    blocked: false,
    createdAt: "2025-02-14",
  },
  {
    id: 3,
    fullname: "Sara Ahmed",
    email: "sara@example.com",
    phone: "+966501112233",
    city: "Dammam",
    profession: "Nail Artist",
    bio: "Nail sculpting, gel nails, and nail art.",
    photo: "",
    status: "Rejected",
    subscriptionActive: false,
    blocked: false,
    createdAt: "2025-06-03",
  },
  {
    id: 4,
    fullname: "Lina Omar",
    email: "lina@example.com",
    phone: "+966509998877",
    city: "Riyadh",
    profession: "Skin Specialist",
    bio: "Facials and skin care treatments.",
    photo: "",
    status: "Requested",
    subscriptionActive: false,
    blocked: false,
    createdAt: "2025-07-10",
  },
];

const SAMPLE_TRANSACTIONS = [
  {
    id: 1,
    professionalId: 2,
    date: "2025-08-01",
    amount: 50,
    method: "Card",
    note: "Subscription renewal",
  },
  {
    id: 2,
    professionalId: 1,
    date: "2025-07-15",
    amount: 50,
    method: "Card",
    note: "First subscription",
  },
];

export default function Professionals() {
  // load from localStorage or sample
  const [professionals, setProfessionals] = useState(() => {
    try {
      const saved = localStorage.getItem("professionals");
      return saved ? JSON.parse(saved) : SAMPLE_PROFESSIONALS;
    } catch {
      return SAMPLE_PROFESSIONALS;
    }
  });

  const [transactions] = useState(SAMPLE_TRANSACTIONS);

  // UI state
  const [sidebarExpanded, setSidebarExpanded] = useState(false); // expand on hover for desktop
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false); // toggle on mobile
  const [currentSection, setCurrentSection] = useState("professionals"); // which sidebar section
  const [filter, setFilter] = useState("All"); // for Professionals cards
  const [selected, setSelected] = useState(null); // selected professional for modal
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // persist professionals changes to localStorage
    localStorage.setItem("professionals", JSON.stringify(professionals));
  }, [professionals]);

  // Derived lists
  const filteredProfessionals = professionals.filter((p) => {
    if (currentSection === "active") return p.subscriptionActive === true;
    if (currentSection === "unsubscribed") return p.subscriptionActive === false;
    // For list/manage/transactions show full list; for 'professionals' apply filter
    if (currentSection === "professionals") {
      if (filter === "All") return true;
      return p.status === filter;
    }
    return true;
  });

  // Modal open
  function openModal(prof) {
    setSelected(prof);
    setShowModal(true);
  }

  function closeModal() {
    setSelected(null);
    setShowModal(false);
  }

  // Approve professional
  function approveProfessional(id) {
    setProfessionals((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Approved", subscriptionActive: true } : p))
    );
    // update selected too
    setSelected((s) => (s && s.id === id ? { ...s, status: "Approved", subscriptionActive: true } : s));
  }

  function rejectProfessional(id) {
    setProfessionals((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Rejected" } : p)));
    setSelected((s) => (s && s.id === id ? { ...s, status: "Rejected" } : s));
  }

  function blockProfessional(id) {
    setProfessionals((prev) => prev.map((p) => (p.id === id ? { ...p, blocked: true } : p)));
  }
  function unblockProfessional(id) {
    setProfessionals((prev) => prev.map((p) => (p.id === id ? { ...p, blocked: false } : p)));
  }

  // Download CSV (Excel compatible)
  function downloadCSV(list = professionals) {
    const keys = [
      "id",
      "fullname",
      "email",
      "phone",
      "city",
      "profession",
      "status",
      "subscriptionActive",
      "blocked",
      "createdAt",
    ];
    const header = keys.join(",") + "\n";
    const csv = list
      .map((row) =>
        keys
          .map((k) => {
            let val = row[k];
            if (typeof val === "string") {
              // escape quotes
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
    a.download = "professionals-list.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // Download PDF via print approach (open new window with table and print)
  function downloadPDF(list = professionals) {
    const htmlRows = list
      .map(
        (p) =>
          `<tr>
            <td>${p.id}</td>
            <td>${p.fullname}</td>
            <td>${p.email}</td>
            <td>${p.phone}</td>
            <td>${p.city}</td>
            <td>${p.profession}</td>
            <td>${p.status}</td>
            <td>${p.subscriptionActive ? "Yes" : "No"}</td>
          </tr>`
      )
      .join("");
    const html = `
      <html>
        <head>
          <title>Professionals List</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f8b4d9; color: #4c0144; }
          </style>
        </head>
        <body>
          <h2>Professionals List</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>City</th><th>Profession</th><th>Status</th><th>Subscribed</th>
              </tr>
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
    // Ensure print dialog shows (user can choose Save as PDF)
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

  // Sidebar items
  const sidebarItems = [
    { id: "professionals", label: "Professionals" },
    { id: "active", label: "Active Professionals" },
    { id: "unsubscribed", label: "UnSubscribed Professionals" },
    { id: "list", label: "Professionals List" },
    { id: "transactions", label: "Transactions" },
    { id: "manage", label: "Manage Professionals" },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Mobile-only header with menu button */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-16 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-pink-600 text-white flex items-center justify-center font-semibold text-sm">AG</div>
          <div className="text-sm font-semibold text-pink-600">Admin Panel</div>
        </div>
        <button
          className="p-2 text-pink-600"
          onClick={() => setMobileSidebarOpen(true)}
        >
          <FaBars size={20} />
        </button>
      </header>

      {/* Left vertical bar for desktop */}
      <aside
        onMouseEnter={() => setSidebarExpanded(true)}
        onMouseLeave={() => setSidebarExpanded(false)}
        className={`hidden md:block sticky top-30 z-20 h-[calc(90vh-180px)]`}
      >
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
              <div>Total: {professionals.length}</div>
              <div>Active: {professionals.filter((p) => p.subscriptionActive).length}</div>
              <div>Requested: {professionals.filter((p) => p.status === "Requested").length}</div>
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
        {/* Section header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 sticky top-0 bg-gray-50 z-10 py-2">
          <h1 className="text-2xl font-bold text-pink-600">
            {sidebarItems.find((s) => s.id === currentSection)?.label}
          </h1>
          {currentSection === "list" && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => downloadCSV(professionals)}
                className="px-3 py-2 rounded-md bg-pink-50 text-pink-700 hover:bg-pink-100 text-sm"
              >
                Download as Excel
              </button>
              <button
                onClick={() => downloadPDF(professionals)}
                className="px-3 py-2 rounded-md bg-pink-600 text-white hover:bg-pink-700 text-sm"
              >
                Download as PDF
              </button>
            </div>
          )}
        </div>

        {/* --- PROFESSIONALS (cards with filters) --- */}
        {currentSection === "professionals" && (
          <div>
            <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-14 bg-gray-50 z-10 py-2">
              <div className="flex flex-wrap gap-2">
                {["All", "Requested", "Approved", "Rejected"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      filter === f ? "bg-pink-600 text-white" : "bg-pink-50 text-pink-700"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="text-sm text-gray-600">{filteredProfessionals.length} results</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProfessionals.map((p) => (
                <div
                  key={p.id}
                  className={`bg-white rounded-2xl p-4 shadow hover:shadow-md transition relative ${p.blocked ? "opacity-60" : ""}`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div aria-hidden>
                      <Avatar name={p.fullname} photo={p.photo} size={64} />
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{p.fullname}</div>
                          <div className="text-sm text-gray-500">{p.profession} • {p.city}</div>
                        </div>
                        <div className="text-right">
                          <div className={`px-2 py-1 rounded text-xs ${p.status === "Approved" ? "bg-green-100 text-green-700" : p.status === "Requested" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                            {p.status}
                          </div>
                          <div className="text-xs text-gray-500">{p.subscriptionActive ? "Subscribed" : "No Subscription"}</div>
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-gray-600 line-clamp-3">
                        {p.bio}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => openModal(p)}
                          className="px-3 py-1 rounded-md bg-pink-50 text-pink-700 hover:bg-pink-100 text-sm"
                        >
                          View
                        </button>
                        {p.status !== "Approved" && (
                          <button
                            onClick={() => approveProfessional(p.id)}
                            className="px-3 py-1 rounded-md bg-pink-600 text-white hover:bg-pink-700 text-sm"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- ACTIVE PROFESSIONALS --- */}
        {currentSection === "active" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProfessionals.length === 0 && <div className="text-gray-500">No active subscriptions found.</div>}
              {filteredProfessionals.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-2xl shadow">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Avatar name={p.fullname} photo={p.photo} size={56} />
                    <div>
                      <div className="font-semibold">{p.fullname}</div>
                      <div className="text-sm text-gray-500">{p.profession} • {p.city}</div>
                    </div>
                    <div className="ml-auto text-sm text-green-700">Active</div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => openModal(p)} className="px-3 py-1 rounded-md bg-pink-50 text-pink-700 text-sm">View</button>
                    <button onClick={() => blockProfessional(p.id)} className="px-3 py-1 rounded-md bg-red-50 text-red-700 text-sm">Block</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- UNSUBSCRIBED PROFESSIONALS --- */}
        {currentSection === "unsubscribed" && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProfessionals.length === 0 && <div className="text-gray-500">No unsubscribed professionals.</div>}
              {filteredProfessionals.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded-2xl shadow">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Avatar name={p.fullname} photo={p.photo} size={56} />
                    <div>
                      <div className="font-semibold">{p.fullname}</div>
                      <div className="text-sm text-gray-500">{p.profession} • {p.city}</div>
                    </div>
                    <div className="ml-auto text-sm text-gray-500">No Subscription</div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => openModal(p)} className="px-3 py-1 rounded-md bg-pink-50 text-pink-700 text-sm">View</button>
                    <button onClick={() => approveProfessional(p.id)} className="px-3 py-1 rounded-md bg-pink-600 text-white text-sm">Approve & Subscribe</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- PROFESSIONALS LIST (table) --- */}
        {currentSection === "list" && (
          <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr>
                  <th className="px-3 py-2 text-xs text-gray-500">ID</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Name</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Email</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Phone</th>
                  <th className="px-3 py-2 text-xs text-gray-500">City</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Profession</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Status</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Subscribed</th>
                  <th className="px-3 py-2 text-xs text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {professionals.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="px-3 py-2 text-sm">{p.id}</td>
                    <td className="px-3 py-2 text-sm">{p.fullname}</td>
                    <td className="px-3 py-2 text-sm">{p.email}</td>
                    <td className="px-3 py-2 text-sm">{p.phone}</td>
                    <td className="px-3 py-2 text-sm">{p.city}</td>
                    <td className="px-3 py-2 text-sm">{p.profession}</td>
                    <td className="px-3 py-2 text-sm">{p.status}</td>
                    <td className="px-3 py-2 text-sm">{p.subscriptionActive ? "Yes" : "No"}</td>
                    <td className="px-3 py-2 text-sm">
                      <button onClick={() => openModal(p)} className="px-2 py-1 rounded bg-pink-50 text-pink-700 mr-2">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- TRANSACTIONS --- */}
        {currentSection === "transactions" && (
          <div>
            <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    <th className="px-3 py-2 text-xs text-gray-500">Txn ID</th>
                    <th className="px-3 py-2 text-xs text-gray-500">Professional</th>
                    <th className="px-3 py-2 text-xs text-gray-500">Date</th>
                    <th className="px-3 py-2 text-xs text-gray-500">Amount</th>
                    <th className="px-3 py-2 text-xs text-gray-500">Method</th>
                    <th className="px-3 py-2 text-xs text-gray-500">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => {
                    const prof = professionals.find((p) => p.id === t.professionalId);
                    return (
                      <tr key={t.id} className="border-t">
                        <td className="px-3 py-2 text-sm">{t.id}</td>
                        <td className="px-3 py-2 text-sm">{prof?.fullname || "—"}</td>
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
          </div>
        )}

        {/* --- MANAGE PROFESSIONALS --- */}
        {currentSection === "manage" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {professionals.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-2xl shadow flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Avatar name={p.fullname} photo={p.photo} size={56} />
                <div className="flex-1 w-full">
                  <div className="font-semibold">{p.fullname}</div>
                  <div className="text-sm text-gray-500">{p.profession} • {p.city}</div>
                  <div className="text-xs text-gray-500 mt-1">Status: {p.status} • Subscribed: {p.subscriptionActive ? "Yes" : "No"}</div>
                </div>
                <div className="flex flex-wrap gap-2 sm:flex-col">
                  {p.blocked ? (
                    <button onClick={() => unblockProfessional(p.id)} className="px-3 py-1 rounded bg-green-50 text-green-700 text-sm">Unblock</button>
                  ) : (
                    <button onClick={() => blockProfessional(p.id)} className="px-3 py-1 rounded bg-red-50 text-red-700 text-sm">Block</button>
                  )}
                  <button onClick={() => openModal(p)} className="px-3 py-1 rounded bg-pink-50 text-pink-700 text-sm">View</button>
                </div>
              </div>
            ))}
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
                <div className="text-sm text-gray-500">{selected.profession} • {selected.city}</div>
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
                <div className={`mt-2 px-3 py-1 rounded text-sm ${selected.subscriptionActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                  {selected.subscriptionActive ? "Subscription Active" : "No Subscription"}
                </div>
                <div className="mt-2 text-xs text-gray-500">Blocked: {selected.blocked ? "Yes" : "No"}</div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <h3 className="font-semibold mb-2">Profile</h3>
                <p className="text-sm text-gray-700 mb-4">{selected.bio}</p>

                <div className="flex gap-2 flex-wrap">
                  {selected.status !== "Approved" && (
                    <button onClick={() => { approveProfessional(selected.id); }} className="px-3 py-2 rounded bg-pink-600 text-white text-sm">
                      Approve
                    </button>
                  )}
                  {selected.status !== "Rejected" && (
                    <button onClick={() => { rejectProfessional(selected.id); }} className="px-3 py-2 rounded bg-red-50 text-red-700 text-sm">
                      Reject
                    </button>
                  )}
                  {!selected.blocked ? (
                    <button onClick={() => { blockProfessional(selected.id); }} className="px-3 py-2 rounded bg-red-50 text-red-700 text-sm">
                      Block
                    </button>
                  ) : (
                    <button onClick={() => { unblockProfessional(selected.id); }} className="px-3 py-2 rounded bg-green-50 text-green-700 text-sm">
                      Unblock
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



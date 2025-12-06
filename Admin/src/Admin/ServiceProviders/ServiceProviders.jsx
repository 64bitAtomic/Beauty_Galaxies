// src/pages/ServiceProviders/ServiceProviders.jsx
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

import Sidebar from "./Sidebar";
import ServiceProviderCards from "./sections/ServiceProviderCards";
import ServiceProviderList from "./sections/ServiceProviderList";
import TransactionsTable from "./sections/TransactionsTable";
import ManageServiceProviders from "./sections/ManageServiceProviders";
import ServiceProviderModal from "./ServiceProviderModal";
import useServiceProviders from "./hooks/useServiceProvider";
import AdminReward from "./sections/AdminReward";

/**
 * ServiceProviders.jsx
 * - Main admin layout controller
 * - Handles sidebar, filters, downloads, and modal logic
 */

export default function ServiceProviders() {
  const {
    serviceProviders,
    loading,
    error,
    approveServiceProvider,
    rejectServiceProvider,
    blockServiceProvider,
    unblockServiceProvider,
  } = useServiceProviders();

  // UI states
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("serviceProviders");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Derived filtered data
  const filteredServiceProviders = serviceProviders.filter((p) => {
    if (currentSection === "active") return p.subscriptionActive === true;
    if (currentSection === "unsubscribed") return p.subscriptionActive === false;
    if (currentSection === "serviceProviders") {
      if (filter === "All") return true;
      return p.status === filter;
    }
    return true;
  });

  // Sidebar sections
  const sidebarItems = [
    { id: "serviceProviders", label: "Service Providers" },
    { id: "active", label: "Active Service Providers" },
    { id: "unsubscribed", label: "Unsubscribed Service Providers" },
    { id: "list", label: "Service Provider List" },
    { id: "transactions", label: "Transactions" },
    { id: "manage", label: "Manage Service Providers" },
    { id: "Offers" , label: "Generate Offers"  }
  ];

  // ===== Download Functions =====

  // Excel Export
  const downloadCSV = (data) => {
    if (!data.length) return alert("No data to export.");

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Service Providers");
    XLSX.writeFile(workbook, "Service_Providers.xlsx");
  };

  // PDF Export
  const downloadPDF = (data) => {
    if (!data.length) return alert("No data to export.");

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Service Providers List", 14, 20);

    const tableData = data.map((p) => [
      p.name || "N/A",
      p.email || "N/A",
      p.phone || "N/A",
      p.status || "N/A",
      p.subscriptionActive ? "Active" : "Inactive",
    ]);

    doc.autoTable({
      head: [["Name", "Email", "Phone", "Status", "Subscription"]],
      body: tableData,
      startY: 30,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [236, 72, 153] }, // pink-500
    });

    doc.save("Service_Providers.pdf");
  };

  // ===== Modal =====
  const openModal = (sp) => {
    setSelected(sp);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelected(null);
    setShowModal(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* ===== Mobile Header ===== */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-pink-600 text-white flex items-center justify-center font-semibold text-sm">
            AG
          </div>
          <div className="text-sm font-semibold text-pink-600">Admin Panel</div>
        </div>
        <button
          className="p-2 text-pink-600"
          onClick={() => setMobileSidebarOpen(true)}
        >
          <FaBars size={20} />
        </button>
      </header>

      {/* ===== Sidebar ===== */}
      <Sidebar
        sidebarExpanded={sidebarExpanded}
        setSidebarExpanded={setSidebarExpanded}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
        sidebarItems={sidebarItems}
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        counts={{
          total: serviceProviders.length,
          active: serviceProviders.filter((p) => p.subscriptionActive).length,
          requested: serviceProviders.filter((p) => p.status === "Requested").length,
        }}
      />

      {/* ===== Main Content ===== */}
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        {/* Sticky header */}
        <div className="sticky top-0 bg-gray-50 z-10 pb-3 mb-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-pink-600">
              {sidebarItems.find((s) => s.id === currentSection)?.label}
            </h1>

            {currentSection === "list" && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => downloadCSV(serviceProviders)}
                  className="px-3 py-2 rounded-md bg-pink-50 text-pink-700 hover:bg-pink-100 text-sm transition"
                >
                  Download as Excel
                </button>
                <button
                  onClick={() => downloadPDF(serviceProviders)}
                  className="px-3 py-2 rounded-md bg-pink-600 text-white hover:bg-pink-700 text-sm transition"
                >
                  Download as PDF
                </button>
              </div>
            )}
          </div>

          {currentSection === "serviceProviders" && (
            <div className="flex flex-wrap gap-2 mt-4">
              {["All", "Requested", "Approved", "Rejected"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 text-sm rounded-full border transition-all ${
                    filter === f
                      ? "bg-pink-600 text-white border-pink-600"
                      : "border-pink-300 text-pink-600 hover:bg-pink-50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ===== Sections ===== */}
        {loading && (
          <div className="text-center text-gray-500 py-4">Loading...</div>
        )}
        {error && <div className="text-center text-red-500 py-4">{error}</div>}

        {!loading && !error && (
          <>
            {currentSection === "serviceProviders" && (
              <ServiceProviderCards
                filter={filter}
                setFilter={setFilter}
                filteredServiceProviders={filteredServiceProviders}
                openModal={openModal}
                approveServiceProvider={approveServiceProvider}
              />
            )}

            {currentSection === "active" && (
              <ServiceProviderCards
                activeView
                filteredServiceProviders={filteredServiceProviders}
                openModal={openModal}
                blockServiceProvider={blockServiceProvider}
              />
            )}

            {currentSection === "unsubscribed" && (
              <ServiceProviderCards
                unsubscribedView
                filteredServiceProviders={filteredServiceProviders}
                openModal={openModal}
                approveServiceProvider={approveServiceProvider}
              />
            )}

            {currentSection === "list" && (
              <ServiceProviderList
                serviceProviders={serviceProviders}
                openModal={openModal}
              />
            )}

            {currentSection === "transactions" && (
              <TransactionsTable
                transactions={[]}
                serviceProviders={serviceProviders}
              />
            )}

            {currentSection === "manage" && (
              <ManageServiceProviders
                serviceProviders={serviceProviders}
                openModal={openModal}
                blockServiceProvider={blockServiceProvider}
                unblockServiceProvider={unblockServiceProvider}
              />
            )}
            {currentSection === "Offers" && (
              <AdminReward/>
            )}
          </>
        )}
      </main>

      {/* ===== Modal ===== */}
      {showModal && selected && (
        <ServiceProviderModal
          selected={selected}
          closeModal={closeModal}
          approveServiceProvider={approveServiceProvider}
          rejectServiceProvider={rejectServiceProvider}
          blockServiceProvider={blockServiceProvider}
          unblockServiceProvider={unblockServiceProvider}
        />
      )}
    </div>
  );
}

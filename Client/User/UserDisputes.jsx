// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import {
//   AlertCircle,
//   Send,
//   MessageCircle,
//   Clock,
// } from "lucide-react";
// import { AppContext } from "../src/context/AppContext";
// import { toast } from "react-toastify";
// import colors from "../src/utilities/theme";

// const UserDisputes = () => {
//   const [formData, setFormData] = useState({ subject: "", description: "" });
//   const { token } = useContext(AppContext);
//   const [loading, setLoading] = useState(false);
//   const [disputes, setDisputes] = useState([]);

//   // Fetch all user disputes
//   const fetchDisputes = async () => {
//     try {
//       const res = await axios.get(
//         `${import.meta.env.VITE_BACKEND_URL}/api/disputes/client`,
//         { headers: { token } }
//       );
//       setDisputes(res.data.data || []);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load disputes.");
//     }
//   };

//   useEffect(() => {
//     fetchDisputes();
//   }, []);

//   // Handle input change
//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   // Create dispute and refresh list
//   const handleCreateDispute = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_BACKEND_URL}/api/disputes/client`,
//         formData,
//         { headers: { token } }
//       );

//       if (response.data.success) {
//         toast.success("Dispute created successfully.");
//         setFormData({ subject: "", description: "" });
//         fetchDisputes();
//       } else {
//         toast.error("Failed to create dispute.");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to request dispute.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
//       {/* ---------------- Header ---------------- */}
//       <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
//         <AlertCircle className="text-red-500" /> User Disputes
//       </h1>

//       {/* ---------------- Dispute Form ---------------- */}
//       <div className="mb-8">
//         <h2 className="text-xl font-medium text-gray-700 dark:text-gray-200 mb-3">
//           Submit a New Dispute
//         </h2>

//         <form
//           onSubmit={handleCreateDispute}
//           className="space-y-4 bg-gray-50 dark:bg-gray-800 p-5 rounded-lg border border-gray-200 dark:border-gray-700"
//         >
//           <div>
//             <label className="block mb-1 text-gray-700 dark:text-gray-300">
//               Subject
//             </label>
//             <input
//               type="text"
//               name="subject"
//               placeholder="Enter dispute subject"
//               value={formData.subject}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 text-gray-700 dark:text-gray-300">
//               Description
//             </label>
//             <textarea
//               name="description"
//               placeholder="Describe your issue in detail"
//               value={formData.description}
//               onChange={handleChange}
//               required
//               rows="4"
//               className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-white font-medium transition ${
//               loading
//                 ? "bg-blue-400 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {loading ? "Submitting..." : "Submit Dispute"} <Send size={18} />
//           </button>
//         </form>
//       </div>

//       {/* ---------------- My Disputes ---------------- */}
//       <div>
//         <h2 className="text-xl font-medium text-gray-700 dark:text-gray-200 mb-3">
//           My Disputes
//         </h2>

//         {disputes.length === 0 ? (
//           <p className="text-gray-500 text-center py-6">
//             You haven’t submitted any disputes yet.
//           </p>
//         ) : (
//           <div className="space-y-4">
//             {disputes.map((d) => (
//               <div
//                 key={d.id}
//                 className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800"
//               >
//                 {/* Header */}
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
//                     {d.subject}
//                   </h3>
//                   <span
//                     className={`px-3 py-1 text-sm rounded-full ${
//                       d.status === "RESOLVED"
//                         ? "bg-green-100 text-green-700"
//                         : d.status === "REJECTED"
//                         ? "bg-red-100 text-red-700"
//                         : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {d.status}
//                   </span>
//                 </div>

//                 {/* Description */}
//                 <p className="text-gray-600 dark:text-gray-300 mb-3">
//                   {d.description}
//                 </p>

//                 {/* Admin Reply */}
//                 {d.adminReply ? (
//                   <div className="border-t pt-2 mt-2 text-sm text-gray-700 dark:text-gray-200">
//                     <div className="flex items-center gap-2">
//                       <MessageCircle size={16} className="text-blue-500" />
//                       <span className="font-medium">Admin Reply:</span>
//                     </div>
//                     <p className="ml-6 mt-1">{d.adminReply}</p>
//                   </div>
//                 ) : (
//                   <div className="flex items-center gap-2 text-gray-500 text-sm">
//                     <Clock size={16} /> Waiting for admin response...
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserDisputes;


import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import {
  AlertCircle,
  Send,
  MessageCircle,
  Clock,
  Plus,
  FileText,
  CheckCircle,
  XCircle,
  Clock4,
  Search,
  Filter,
} from "lucide-react";
import { AppContext } from "../src/context/AppContext";
import { toast } from "react-toastify";
import colors from "../src/utilities/theme";

const UserDisputes = () => {
  const [formData, setFormData] = useState({ subject: "", description: "" });
  const { token } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [disputes, setDisputes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Fetch all user disputes
  const fetchDisputes = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/disputes/client`,
        { headers: { token } }
      );
      setDisputes(res.data.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load disputes.");
    }
  };

  useEffect(() => {
    fetchDisputes();
  }, []);

  // Handle input change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Create dispute and refresh list
  const handleCreateDispute = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/disputes/client`,
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("Dispute created successfully.");
        setFormData({ subject: "", description: "" });
        setShowForm(false);
        fetchDisputes();
      } else {
        toast.error("Failed to create dispute.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to request dispute.");
    } finally {
      setLoading(false);
    }
  };

  // Filter disputes based on search and status
  const filteredDisputes = disputes.filter(dispute => {
    const matchesSearch = dispute.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dispute.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || dispute.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "RESOLVED":
        return <CheckCircle size={16} className="text-green-500" />;
      case "REJECTED":
        return <XCircle size={16} className="text-red-500" />;
      default:
        return <Clock4 size={16} className="text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "RESOLVED":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800";
      case "REJECTED":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
              <AlertCircle className="text-white" size={28} />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-pink-300 dark:to-purple-300 bg-clip-text text-transparent">
                User Disputes
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Manage and track your dispute requests
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Form and Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
                Quick Actions
              </h2>
              
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus size={20} />
                {showForm ? "Cancel Submission" : "New Dispute"}
              </button>
            </div>

            {/* Dispute Form */}
            {showForm && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="text-purple-500" size={20} />
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    Submit New Dispute
                  </h2>
                </div>

                <form onSubmit={handleCreateDispute} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's the issue about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      placeholder="Please describe your issue in detail..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none transition-all duration-200"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-white font-medium transition-all duration-200 shadow-lg ${
                      loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transform hover:-translate-y-0.5 hover:shadow-xl"
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Dispute <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="font-semibold mb-4">Dispute Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Total</span>
                  <span className="font-bold">{disputes.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Pending</span>
                  <span className="font-bold">
                    {disputes.filter(d => !d.adminReply).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Resolved</span>
                  <span className="font-bold">
                    {disputes.filter(d => d.status === "RESOLVED").length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Disputes List */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
              {/* Header with Filters */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                    <MessageCircle className="text-purple-500" size={20} />
                    My Disputes
                  </h2>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search disputes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none w-full sm:w-48"
                      />
                    </div>
                    
                    {/* Status Filter */}
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="pl-10 pr-8 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none appearance-none w-full sm:w-32"
                      >
                        <option value="ALL">All</option>
                        <option value="PENDING">Pending</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Disputes List */}
              <div className="p-6">
                {filteredDisputes.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
                    <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
                      {disputes.length === 0 ? "No disputes yet" : "No disputes match your filters"}
                    </p>
                    <p className="text-gray-400 dark:text-gray-500 text-sm">
                      {disputes.length === 0 
                        ? "Submit your first dispute to get started" 
                        : "Try adjusting your search or filters"}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredDisputes.map((dispute) => (
                      <div
                        key={dispute.id}
                        className="group p-5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 transition-all duration-200 hover:shadow-md"
                      >
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-pink-400 transition-colors">
                              {dispute.subject}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 line-clamp-2">
                              {dispute.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {getStatusIcon(dispute.status)}
                            <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(dispute.status)}`}>
                              {dispute.status}
                            </span>
                          </div>
                        </div>

                        {/* Admin Reply */}
                        {dispute.adminReply ? (
                          <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                            <div className="flex items-center gap-2 mb-2">
                              <MessageCircle size={16} className="text-green-500" />
                              <span className="font-medium text-green-800 dark:text-green-300 text-sm">
                                Admin Response
                              </span>
                            </div>
                            <p className="text-green-700 dark:text-green-400 text-sm ml-6">
                              {dispute.adminReply}
                            </p>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mt-4">
                            <Clock size={16} />
                            <span>Waiting for admin response...</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDisputes;
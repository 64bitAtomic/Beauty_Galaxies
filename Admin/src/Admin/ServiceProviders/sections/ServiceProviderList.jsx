// src/pages/ServiceProviders/components/ServiceProviderList.jsx
// import React from "react";
// import Avatar from "../Avatar";

// /**
//  * ServiceProviderList.jsx
//  * - Displays a table of all service providers
//  * - Includes key info: name, email, contact, status, subscription, etc.
//  */

// export default function ServiceProviderList({ serviceProviders, openModal }) {
//   console.log("serviceProviders", serviceProviders);
//   return (
//     <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
//       <table className="min-w-full text-sm border-collapse">
//         <thead>
//           <tr className="bg-pink-50 text-pink-700 text-left">
//             <th className="px-4 py-3 font-semibold">Provider</th>
//             <th className="px-4 py-3 font-semibold">Email</th>
//             <th className="px-4 py-3 font-semibold">Contact</th>
//             <th className="px-4 py-3 font-semibold">Location</th>
//             <th className="px-4 py-3 font-semibold">Status</th>
//             <th className="px-4 py-3 font-semibold">Subscription</th>
//             <th className="px-4 py-3 font-semibold">Joined</th>
//             <th className="px-4 py-3 font-semibold text-center">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {serviceProviders.length === 0 ? (
//             <tr>
//               <td
//                 colSpan="8"
//                 className="text-center text-gray-500 py-6 italic"
//               >
//                 No service providers available.
//               </td>
//             </tr>
//           ) : (
//             serviceProviders.map((sp) => (
//               <tr
//                 key={sp._id}
//                 className="border-b border-gray-100 hover:bg-gray-50 transition"
//               >
//                 <td className="px-4 py-3 flex items-center gap-3">
//                   <Avatar
//                     name={sp.name}
//                     image={`http://localhost:5000/uploads/${sp.profile_picture}`}
//                     size="sm"
//                     status={sp.status}
//                   />
//                   <div>
//                     <p className="font-medium text-gray-800">{sp.name}</p>
//                     <p className="text-xs text-gray-400">{sp.profession}</p>
//                   </div>
//                 </td>

//                 <td className="px-4 py-3 text-gray-700">{sp.email}</td>
//                 <td className="px-4 py-3 text-gray-700">{sp.contact_1}</td>
//                 <td className="px-4 py-3 text-gray-700">{`${sp.country}, ${sp.city}`}</td>

//                 <td className="px-4 py-3">
//                   <span
//                     className={`px-2 py-1 text-xs rounded-full ${
//                       sp.status === "Approved"
//                         ? "bg-green-100 text-green-700"
//                         : sp.status === "Requested"
//                         ? "bg-yellow-100 text-yellow-700"
//                         : sp.status === "Blocked"
//                         ? "bg-red-100 text-red-700"
//                         : "bg-gray-100 text-gray-600"
//                     }`}
//                   >
//                     {sp.status}
//                   </span>
//                 </td>

//                 <td className="px-4 py-3 text-gray-700">
//                   {sp.subscriptionActive ? (
//                     <span className="text-green-600 font-medium">Active</span>
//                   ) : (
//                     <span className="text-red-500 font-medium">Inactive</span>
//                   )}
//                 </td>

//                 <td className="px-4 py-3 text-gray-600">
//                   {new Date(sp.createdAt).toLocaleDateString()}
//                 </td>

//                 <td className="px-4 py-3 text-center">
//                   <button
//                     onClick={() => openModal(sp)}
//                     className="px-3 py-1.5 text-xs rounded-md bg-pink-50 text-pink-600 hover:bg-pink-100 transition"
//                   >
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }


// src/pages/ServiceProviders/components/ServiceProviderList.jsx
import React, { useState } from "react";
import Avatar from "../Avatar";

/**
 * Enhanced ServiceProviderList.jsx
 * - Improved table design with better visual hierarchy
 * - Added sorting functionality
 * - Enhanced status indicators
 * - Better loading and empty states
 * - Responsive improvements
 */

export default function ServiceProviderList({ serviceProviders, openModal, isLoading = false }) {
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedProviders = [...serviceProviders].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    // Handle nested fields and special cases
    if (sortField === "location") {
      aValue = `${a.country}, ${a.city}`;
      bValue = `${b.country}, ${b.city}`;
    }

    if (typeof aValue === "string") aValue = aValue.toLowerCase();
    if (typeof bValue === "string") bValue = bValue.toLowerCase();

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="ml-1 opacity-50">↕</span>;
    return <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4 mb-4">
              <div className="rounded-full bg-gray-200 h-12 w-12"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Table Header with Stats */}
      <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 sm:mb-0">
            Service Providers
            <span className="ml-2 text-sm font-medium text-gray-500 bg-white px-2 py-1 rounded-full">
              {serviceProviders.length} total
            </span>
          </h2>
          <div className="flex items-center space-x-4 text-sm">
            <span className="flex items-center text-green-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
              {serviceProviders.filter(sp => sp.status === "Approved").length} Approved
            </span>
            <span className="flex items-center text-yellow-600">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></span>
              {serviceProviders.filter(sp => sp.status === "Requested").length} Pending
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <th 
                className="px-6 py-4 font-semibold text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort("name")}
              >
                <div className="flex items-center">
                  Provider
                  <SortIcon field="name" />
                </div>
              </th>
              <th 
                className="px-6 py-4 font-semibold text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort("email")}
              >
                <div className="flex items-center">
                  Email
                  <SortIcon field="email" />
                </div>
              </th>
              <th className="px-6 py-4 font-semibold text-left">Contact</th>
              <th 
                className="px-6 py-4 font-semibold text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort("location")}
              >
                <div className="flex items-center">
                  Location
                  <SortIcon field="location" />
                </div>
              </th>
              <th 
                className="px-6 py-4 font-semibold text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort("status")}
              >
                <div className="flex items-center">
                  Status
                  <SortIcon field="status" />
                </div>
              </th>
              <th className="px-6 py-4 font-semibold text-left">Subscription</th>
              <th 
                className="px-6 py-4 font-semibold text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort("createdAt")}
              >
                <div className="flex items-center">
                  Joined
                  <SortIcon field="createdAt" />
                </div>
              </th>
              <th className="px-6 py-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {serviceProviders.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <div className="w-16 h-16 mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium text-gray-500 mb-1">No service providers found</p>
                    <p className="text-sm">Get started by adding your first service provider</p>
                  </div>
                </td>
              </tr>
            ) : (
              sortedProviders.map((sp) => (
                <tr
                  key={sp._id}
                  className="hover:bg-gradient-to-r hover:from-pink-50/50 hover:to-purple-50/50 transition-all duration-200 group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={sp.name}
                        image={`http://localhost:5000/uploads/${sp.profile_picture}`}
                        size="md"
                        status={sp.status}
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 truncate group-hover:text-pink-600 transition-colors">
                          {sp.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{sp.profession}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-gray-700 truncate max-w-[180px]" title={sp.email}>
                      {sp.email}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-gray-700 font-mono">{sp.contact_1}</div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-gray-700">
                      <div className="font-medium">{sp.city}</div>
                      <div className="text-xs text-gray-500">{sp.country}</div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          sp.status === "Approved"
                            ? "bg-green-100 text-green-800 border border-green-200"
                            : sp.status === "Requested"
                            ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                            : sp.status === "Blocked"
                            ? "bg-red-100 text-red-800 border border-red-200"
                            : "bg-gray-100 text-gray-800 border border-gray-200"
                        }`}
                      >
                        <span 
                          className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            sp.status === "Approved" ? "bg-green-500" :
                            sp.status === "Requested" ? "bg-yellow-500" :
                            sp.status === "Blocked" ? "bg-red-500" : "bg-gray-500"
                          }`}
                        ></span>
                        {sp.status}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {sp.subscriptionActive ? (
                        <>
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                          <span className="text-green-700 font-medium">Active</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                          <span className="text-gray-600">Inactive</span>
                        </>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-gray-700">
                      <div className="font-medium">
                        {new Date(sp.service_provider.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(sp.service_provider.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <button
                        onClick={() => openModal(sp)}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-pink-700 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 hover:border-pink-300 transition-all duration-200 group/btn"
                      >
                        <span>View Details</span>
                        <svg className="w-4 h-4 ml-1 transform group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      {serviceProviders.length > 0 && (
        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-gray-500">
            <div>
              Showing <span className="font-medium">{serviceProviders.length}</span> service providers
            </div>
            <div className="mt-1 sm:mt-0">
              Sorted by <span className="font-medium text-gray-700">{sortField}</span> in{" "}
              <span className="font-medium text-gray-700">
                {sortDirection === "asc" ? "ascending" : "descending"}
              </span> order
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

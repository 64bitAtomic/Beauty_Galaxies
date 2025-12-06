// src/pages/ServiceProviders/components/ManageServiceProviders.jsx
import React from "react";
import Avatar from "../Avatar";

/**
 * ManageServiceProviders.jsx
 * - Admin control panel for managing service providers
 * - Allows block, unblock, and delete actions
 */

export default function ManageServiceProviders({
  serviceProviders,
  openModal,
  blockServiceProvider,
  unblockServiceProvider,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-pink-50 text-pink-700 text-left">
            <th className="px-4 py-3 font-semibold">Provider</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Subscription</th>
            <th className="px-4 py-3 font-semibold text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {serviceProviders.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="text-center text-gray-500 py-6 italic"
              >
                No service providers found.
              </td>
            </tr>
          ) : (
            serviceProviders.map((sp) => (
              <tr
                key={sp._id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3 flex items-center gap-3">
                  <Avatar
                    name={sp.name}
                    image={sp.profileImage}
                    size="sm"
                    status={sp.status}
                  />
                  <div>
                    <p className="font-medium text-gray-800">{sp.name}</p>
                    <p className="text-xs text-gray-400">{sp.profession}</p>
                  </div>
                </td>

                <td className="px-4 py-3 text-gray-700">{sp.email}</td>

                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      sp.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : sp.status === "Blocked"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {sp.status}
                  </span>
                </td>

                <td className="px-4 py-3 text-gray-700">
                  {sp.subscriptionActive ? (
                    <span className="text-green-600 font-medium">Active</span>
                  ) : (
                    <span className="text-red-500 font-medium">Inactive</span>
                  )}
                </td>

                <td className="px-4 py-3 text-center space-x-2">
                  <button
                    onClick={() => openModal(sp)}
                    className="px-3 py-1.5 text-xs rounded-md bg-pink-50 text-pink-600 hover:bg-pink-100"
                  >
                    View
                  </button>

                  {sp.status !== "Blocked" ? (
                    <button
                      onClick={() => blockServiceProvider(sp._id)}
                      className="px-3 py-1.5 text-xs rounded-md bg-red-100 text-red-700 hover:bg-red-200"
                    >
                      Block
                    </button>
                  ) : (
                    <button
                      onClick={() => unblockServiceProvider(sp._id)}
                      className="px-3 py-1.5 text-xs rounded-md bg-green-100 text-green-700 hover:bg-green-200"
                    >
                      Unblock
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

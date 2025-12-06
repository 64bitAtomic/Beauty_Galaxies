// src/pages/ServiceProviders/components/ServiceProviderModal.jsx
import React from "react";
import { FaTimes } from "react-icons/fa";
import Avatar from "./Avatar";

/**
 * ServiceProviderModal.jsx
 * - Displays full profile details in a modal
 * - Actions: Approve, Reject, Block, Unblock
 * - Called from various sections
 */

export default function ServiceProviderModal({
  selected,
  closeModal,
  approveServiceProvider,
  rejectServiceProvider,
  blockServiceProvider,
  unblockServiceProvider,
}) {
  if (!selected) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={closeModal}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
          <div>
            <div className="font-semibold text-lg text-pink-600">
              {selected.name}
            </div>
            <div className="text-sm text-gray-500">
              {selected.profession} • {selected.city}
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left - Profile Info */}
          <div className="col-span-1 flex flex-col items-center gap-3 text-center">
            <Avatar name={selected.name} image={`http://localhost:5000/uploads/${selected.profile_picture}`} size="xl" />
            <div className="text-sm text-gray-600">{selected.email}</div>
            <div className="text-sm text-gray-600">{selected.contact_1}</div>
            <div className="text-sm text-gray-600">
              Joined: {new Date(selected.joined_at).toLocaleDateString()}
            </div>

            <div
              className={`mt-2 px-3 py-1 rounded text-sm ${
                selected.subscriptionActive
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {selected.subscriptionActive
                ? "Subscription Active"
                : "No Subscription"}
            </div>

            <div className="mt-2 text-xs text-gray-500">
              Blocked: {selected.blocked ? "Yes" : "No"}
            </div>
          </div>

          {/* Right - Details & Actions */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-semibold mb-2 text-gray-800">About</h3>
            <p className="text-sm text-gray-700 mb-4">
              {selected.tagline || "No bio provided."}
            </p>

            <div className="flex gap-2 flex-wrap">
              {selected.status !== "Approved" && (
                <button
                  onClick={() => approveServiceProvider(selected.service_provider.id)}
                  className="px-4 py-2 rounded bg-pink-600 text-white text-sm hover:bg-pink-700"
                >
                  Approve
                </button>
              )}

              {selected.status !== "Rejected" && (
                <button
                  onClick={() => rejectServiceProvider(selected.service_provider.id)}
                  className="px-4 py-2 rounded bg-red-50 text-red-700 text-sm hover:bg-red-100"
                >
                  Reject
                </button>
              )}

              {!selected.blocked ? (
                <button
                  onClick={() => blockServiceProvider(selected.service_provider.id)}
                  className="px-4 py-2 rounded bg-red-50 text-red-700 text-sm hover:bg-red-100"
                >
                  Block
                </button>
              ) : (
                <button
                  onClick={() => unblockServiceProvider(selected.service_provider.id)}
                  className="px-4 py-2 rounded bg-green-50 text-green-700 text-sm hover:bg-green-100"
                >
                  Unblock
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

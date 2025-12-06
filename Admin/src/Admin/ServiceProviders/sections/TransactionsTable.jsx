// src/pages/ServiceProviders/components/TransactionsTable.jsx
import React from "react";

/**
 * TransactionsTable.jsx
 * - Displays transactions made by or for service providers
 * - Shows provider name, amount, payment mode, date, and status
 */

export default function TransactionsTable({ transactions, serviceProviders }) {
  const getProviderName = (id) => {
    const sp = serviceProviders.find((p) => p._id === id);
    return sp ? sp.name : "Unknown";
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4 overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-pink-50 text-pink-700 text-left">
            <th className="px-4 py-3 font-semibold">Service Provider</th>
            <th className="px-4 py-3 font-semibold">Amount</th>
            <th className="px-4 py-3 font-semibold">Payment Mode</th>
            <th className="px-4 py-3 font-semibold">Date</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center text-gray-500 py-6 italic">
                No transactions available.
              </td>
            </tr>
          ) : (
            transactions.map((txn) => (
              <tr
                key={txn._id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3 text-gray-800 font-medium">
                  {getProviderName(txn.providerId)}
                </td>

                <td className="px-4 py-3 text-gray-700 font-semibold">
                  ₹{txn.amount.toLocaleString()}
                </td>

                <td className="px-4 py-3 text-gray-700">{txn.paymentMode}</td>

                <td className="px-4 py-3 text-gray-600">
                  {new Date(txn.date).toLocaleDateString()}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      txn.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : txn.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : txn.status === "Failed"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

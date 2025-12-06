// src/pages/ServiceProviders/components/Avatar.jsx
import React from "react";

/**
 * Avatar.jsx
 * - Displays profile image or fallback initials
 * - Used across all components (cards, tables, modals)
 */

export default function Avatar({ name, image, size = "md", status }) {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-base",
    lg: "w-16 h-16 text-lg",
    xl: "w-24 h-24 text-xl",
  };

  const bgColor = image
    ? "bg-transparent"
    : "bg-gradient-to-r from-pink-400 to-pink-600 text-white";

  return (
    <div className="relative inline-block">
      {image ? (
        <img
          src={image}
          alt={name}
          className={`${sizeClasses[size]} rounded-full object-cover border border-gray-200 shadow-sm`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} ${bgColor} flex items-center justify-center rounded-full font-semibold uppercase shadow-sm`}
        >
          {name ? name[0] : "?"}
        </div>
      )}

      {/* Optional status indicator */}
      {status && (
        <span
          className={`absolute bottom-0 right-0 block w-3 h-3 rounded-full border-2 border-white ${
            status === "Approved"
              ? "bg-green-500"
              : status === "Pending"
              ? "bg-yellow-400"
              : status === "Blocked"
              ? "bg-red-500"
              : "bg-gray-400"
          }`}
        />
      )}
    </div>
  );
}

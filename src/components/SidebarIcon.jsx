import React from "react";

const SidebarIcon = ({ children, active }) => (
  <div
    className={`w-10 h-10 rounded-full grid place-items-center mb-4 shadow-sm border ${
      active ? "bg-amber-400/20 text-amber-500 border-amber-200" : "bg-white text-gray-500 border-gray-200"
    }`}
  >
    {children}
  </div>
);

export default SidebarIcon;
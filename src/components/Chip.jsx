import React from "react";

const Chip = ({ children }) => (
  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 shadow-sm border border-gray-200">
    {children}
  </span>
);

export default Chip;
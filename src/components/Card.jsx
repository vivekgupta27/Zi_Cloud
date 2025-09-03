import React from "react";

const Card = ({ title, children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
    {title ? (
      <div className="px-5 pt-5 pb-3 border-b border-gray-100">
        <h3 className="text-gray-800 font-semibold">{title}</h3>
      </div>
    ) : null}
    <div className="p-5">{children}</div>
  </div>
);

export default Card;
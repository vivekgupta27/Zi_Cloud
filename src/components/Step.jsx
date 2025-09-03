import React from "react";

const Step = ({ label, active, done }) => (
  <div className="flex-1 flex flex-col items-center">
    <div className="w-full h-1 rounded-full bg-gray-200">
      <div
        className={`h-1 rounded-full ${done || active ? "bg-amber-400" : "bg-gray-200"}`}
        style={{ width: done ? "100%" : active ? "45%" : "0%" }}
      />
    </div>
    <div className={`mt-2 text-xs ${active ? "text-amber-500 font-semibold" : "text-gray-500"}`}>{label}</div>
  </div>
);

export default Step;
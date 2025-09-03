import React from "react";
import { Search } from "lucide-react";

const SearchField = ({ label, placeholder }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm text-gray-600">{label}</label>
    <div className="relative">
      <input
        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 pl-9 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
        placeholder={placeholder}
      />
      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
    </div>
  </div>
);

export default SearchField;
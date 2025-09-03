import React from "react";
import { Pencil } from "lucide-react";
import Step from "./Step";

const TopBar = () => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-3">
      <button className="w-9 h-9 grid place-items-center rounded-lg border border-gray-200 bg-white shadow-sm">⟵</button>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
        <span className="text-sm text-gray-800">Untitled List</span>
        <Pencil className="w-4 h-4 text-gray-500" />
      </div>
    </div>
    <div className="hidden md:flex items-center gap-6 w-[460px] mx-6 flex-1">
      <Step label="Who" active done />
      <Step label="What/Why" />
      <Step label="Where" />
      <Step label="When" />
    </div>
    <div className=" flex items-center gap-3">
      <button className="hidden sm:inline-flex text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 shadow-sm">Save</button>
      <button className="text-sm font-semibold px-4 py-2 rounded-lg bg-amber-400 text-gray-900 shadow">Make Campaign</button>
    </div>
  </div>
);

export default TopBar;
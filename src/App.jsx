import React from "react";

import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import ChatPanel from "./components/ChatPanel";
import FormPanel from "./components/FormPanel";

// NOTE: This component mirrors the provided screenshot closely using TailwindCSS.
// It is static/dummy UI so you can wire your logic later.
// Assumes Tailwind is configured in the project.

export default function OsloCampaignBuilder() {
  return (
    <div className="min-h-screen bg-[#faf8f6]">
      <div className="  p-4">
        <TopBar />

        <div className="grid grid-cols-12 gap-6">
          <Sidebar />

          {/* Main two-column content */}
          <div className="col-span-11 grid grid-cols-12 gap-6">
            <ChatPanel />
            <FormPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

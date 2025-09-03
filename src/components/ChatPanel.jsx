import React from "react";
import { CheckCircle2, Mic, Search } from "lucide-react";
import Card from "./Card";
import Chip from "./Chip";

const ChatPanel = () => (
  <div className="col-span-12 lg:col-span-7">
    <Card className="h-[72vh] overflow-hidden">
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">✨</span>
          <h2 className="text-xl font-semibold text-gray-800">Oslo chat</h2>
        </div>
      </div>
      <div className="px-5 space-y-5 overflow-y-auto h-[calc(72vh-148px)]">
        <div>
          <p className="text-gray-800">Hello I’m Oslo. Tell me what’s on your mind</p>
          <div className="flex items-center gap-3 mt-2">
            <Chip>
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs">✓</span>
            </Chip>
            <Chip>
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs">✓</span>
            </Chip>
          </div>
          <div className="mt-4">
            <button className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 border border-gray-200 shadow-sm text-sm">Create leads on Tech targets</button>
          </div>
        </div>
        <div>
          <p className="text-gray-800">ICP updated to target Tech Companies. If you want to specify roles, locations, or other criteria for decision-makers, please let me know</p>
          <div className="flex items-center gap-3 mt-2">
            <Chip><CheckCircle2 className="w-4 h-4" /><span className="text-xs">✓</span></Chip>
            <Chip><CheckCircle2 className="w-4 h-4" /><span className="text-xs">✓</span></Chip>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="relative"><input className="w-full bg-white border border-gray-200 rounded-2xl pl-9 pr-10 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-300" placeholder="Type a message…"/><Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"/><Mic className="w-5 h-5 text-amber-500 absolute right-3 top-1/2 -translate-y-1/2"/></div>
      </div>
    </Card>
  </div>
);

export default ChatPanel;
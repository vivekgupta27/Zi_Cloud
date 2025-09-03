import React from "react";
import { Home, Rocket, Users, Link as LinkIcon, Mail, Settings, Plus, Star } from "lucide-react";
import SidebarIcon from "./SidebarIcon";

const Sidebar = () => (
  <div className="col-span-1">
    <div className="sticky top-6 flex flex-col items-center">
<div className="w-8 h-8 sm:w-12 sm:h-12 md:w-10 md:h-10 rounded-full overflow-hidden border border-gray-200 shadow mb-6">
  <img
    src="https://i.pravatar.cc/40?img=3"
    alt="avatar"
    className="w-full h-full object-cover"
  />
</div>
      <SidebarIcon active>
        <Star className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Home className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Rocket className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Users className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <LinkIcon className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Mail className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Settings className="w-5 h-5" />
      </SidebarIcon>
      <SidebarIcon>
        <Plus className="w-5 h-5" />
      </SidebarIcon>
    </div>
  </div>
);

export default Sidebar;
import SidebarItem from "./SidebarItems";
import {
  FiBook,
  FiTarget,
  FiCalendar,
  FiStar,
  FiCheckCircle,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-[#0f1115] text-gray-300 flex flex-col border-r border-gray-800">
      {
        <ul className="space-y-2">
          <SidebarItem label="Library" icon={FiBook} active />
          <SidebarItem label="Quest" icon={FiTarget} />
          <SidebarItem label="Study Plan" icon={FiCalendar} />
        </ul>
      }
      <div className="px-6 py-5 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white">
          <span className="text-blue-500">⬡</span> CodeQuest
        </h1>
      </div>

      {
        <ul className="space-y-2">
          <SidebarItem label="Favorites" icon={FiStar} />
          <SidebarItem label="Solved Problems" icon={FiCheckCircle} />
        </ul>
      }
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
        {/* Navigation */}
        <div>
          <p className="text-xs text-gray-500 uppercase mb-3">Navigation</p>
          <ul className="space-y-2">
            <SidebarItem label="Library" active />
            <SidebarItem label="Quest" />
            <SidebarItem label="Study Plan" />
          </ul>
        </div>

        {/* My Lists */}
        <div>
          <p className="text-xs text-gray-500 uppercase mb-3">My Lists</p>
          <ul className="space-y-2">
            <SidebarItem label="Favorites" />
            <SidebarItem label="Solved Problems" />
          </ul>
        </div>
      </div>

      {
        <div>
          <SidebarItem label="Settings" icon={FiSettings} />
          <SidebarItem label="Logout" icon={FiLogOut} danger />
        </div>
      }
      <div className="px-4 py-4 border-t border-gray-800 space-y-3">
        <SidebarItem label="Settings" />
        <SidebarItem label="Logout" danger />

        <div className="mt-4 bg-[#151922] rounded-lg p-3 text-sm text-gray-400">
          <p className="text-white font-medium">Pro Status</p>
          <p className="text-xs mt-1">
            You're in the top 5% this month. Keep it up!
          </p>
        </div>
      </div>
    </aside>
  );
}

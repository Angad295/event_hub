import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function CodingLayout() {
  return (
    <div className="flex h-screen text-white bg-[#0b0d12]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main coding area */}
      <main className="flex-1 bg-[#0b0d12] overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

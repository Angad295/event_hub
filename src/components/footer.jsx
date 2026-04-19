import { useLocation } from "react-router-dom";
export default function Footer() {
  const location = useLocation();
  const isCoding = location.pathname.startsWith("/coding");
  return (
    <footer
      className={` px-6 py-4 flex justify-center bottom-0 w-full  ${
        isCoding
          ? "bg-[#0b0d12] text-gray-400 border-t border-gray-800"
          : "bg-white text-black shadow-md border-t border-gray-200"
      }`}
    >
      <p>&copy; 2024 Event Hub. All rights reserved.</p>
    </footer>
  );
}

import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import menu from "../assets/menu.svg";
export default function Navbar() {
  const location = useLocation();
  const isCoding = location.pathname.startsWith("/coding");
  return (
    <nav
      className={` px-6 py-4 sticky top-0  z-50 ${
        isCoding
          ? "bg-[#0b0d12] text-gray-200 border-b border-gray-800"
          : "bg-white text-black shadow-md"
      }`}
    >
      <h1 className="text-xl font-bold">Event Hub</h1>

      <ul className="flex space-x-6">
        <li className="cursor-pointer hover:text-gray-300 ">
          <Link to="/">
            <img
              src={menu}
              alt="Home"
              className="w-4 h-4 mr-2 inline-block group-hover:opacity-70"
            />
            Home
          </Link>
        </li>
        <li className="cursor-pointer hover:text-gray-300 ">
          <Link to="/esports">
            <img
              src={menu}
              alt="Esports"
              className="w-4 h-4 mr-2 inline-block group-hover:opacity-70"
            />
            Esports
          </Link>
        </li>
        <li className="cursor-pointer hover:text-gray-300">
          <Link to="/sports">
            <img
              src={menu}
              alt="Sports"
              className="w-4 h-4 mr-2 inline-block group-hover:opacity-70"
            />
            Sports
          </Link>
        </li>
        <li className="cursor-pointer hover:text-gray-300">
          <Link to="/coding">
            <img
              src={menu}
              alt="Coding"
              className="w-4 h-4 mr-2 inline-block group-hover:opacity-70"
            />
            Coding
          </Link>
        </li>
        <li className="cursor-pointer hover:text-gray-300">
          <Link to="/fest">
            <img
              src={menu}
              alt="Fest"
              className="w-4 h-4 mr-2 inline-block group-hover:opacity-70"
            />
            Fest
          </Link>
        </li>
      </ul>
    </nav>
  );
}

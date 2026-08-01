import { NavLink } from "react-router-dom";
import { FaHome, FaPlusSquare, FaUserCircle } from "react-icons/fa";

export default function Sidebar() {
  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 h-screen border-r bg-white p-6 fixed">
      <h1 className="text-3xl font-bold mb-10">InstaApp</h1>

      <nav className="space-y-2">
        <NavLink to="/home" className={menuClass}>
          <FaHome size={22} />
          Home
        </NavLink>

        <NavLink to="/create-post" className={menuClass}>
          <FaPlusSquare size={22} />
          Create
        </NavLink>

        <NavLink to="/profile" className={menuClass}>
          <FaUserCircle size={22} />
          Profile
        </NavLink>
      </nav>
    </aside>
  );
}

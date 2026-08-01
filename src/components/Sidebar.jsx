import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaPlusSquare,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import Swal from "sweetalert2";

import authService from "../services/authService";

export default function Sidebar() {
  const navigate = useNavigate();

  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-100"
    }`;

  const handleLogout = async () => {
    const confirm = await Swal.fire({
      icon: "warning",
      title: "Keluar akun?",
      text: "Kamu perlu login kembali untuk mengakses akun ini.",
      showCancelButton: true,
      confirmButtonText: "Keluar",
      cancelButtonText: "Batal",
      confirmButtonColor: "#dc2626",
    });

    if (!confirm.isConfirmed) return;

    try {
      await authService.logout();
    } catch (error) {
      console.error(error);
    } finally {
      sessionStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/");
    }
  };

  return (
    <aside className="w-64 h-screen border-r bg-white p-6 fixed flex flex-col">
      <h1 className="text-3xl font-bold mb-10">InstaApp</h1>

      <nav className="space-y-2 flex-1">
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

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
      >
        <FaSignOutAlt size={22} />
        Logout
      </button>
    </aside>
  );
}

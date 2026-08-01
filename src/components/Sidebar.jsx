import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaPlusSquare, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import Swal from "sweetalert2";

import authService from "../services/authService";

export default function Sidebar() {
  const navigate = useNavigate();

  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
      isActive
        ? "bg-indigo-50 text-indigo-600 font-semibold"
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
    }`;

  const handleLogout = async () => {
    const confirm = await Swal.fire({
      icon: "warning",
      title: "Keluar akun?",
      text: "Kamu perlu login kembali untuk mengakses akun ini.",
      showCancelButton: true,
      confirmButtonText: "Keluar",
      cancelButtonText: "Batal",
      confirmButtonColor: "#fb7185",
      cancelButtonColor: "#e2e8f0",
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
    <aside className="w-64 h-screen border-r border-slate-200 bg-white p-6 fixed flex flex-col">
      <h1 className="text-2xl font-bold mb-10 text-slate-800 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
        InstaApp
      </h1>

      <nav className="space-y-1 flex-1">
        <NavLink to="/home" className={menuClass}>
          <FaHome size={20} />
          Home
        </NavLink>

        <NavLink to="/create-post" className={menuClass}>
          <FaPlusSquare size={20} />
          Create
        </NavLink>

        <NavLink to="/profile" className={menuClass}>
          <FaUserCircle size={20} />
          Profile
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-rose-400 hover:bg-rose-50 hover:text-rose-500 transition"
      >
        <FaSignOutAlt size={20} />
        Logout
      </button>
    </aside>
  );
}



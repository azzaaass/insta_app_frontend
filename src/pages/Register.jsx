import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

import authService from "../services/authService";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.password_confirmation) {
            Swal.fire({
                icon: "warning",
                title: "Password tidak cocok",
                text: "Pastikan konfirmasi password sama dengan password.",
            });
            return;
        }

        setLoading(true);

        try {
            await authService.register(form);

            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Akun berhasil dibuat. Silakan login.",
                timer: 1500,
                showConfirmButton: false,
            });

            navigate("/");
        } catch (error) {
            const errors = error.response?.data?.errors;
            const firstError = errors
                ? Object.values(errors)[0]?.[0]
                : null;

            Swal.fire({
                icon: "error",
                title: "Register gagal",
                text:
                    firstError ??
                    error.response?.data?.message ??
                    "Terjadi kesalahan.",
            });
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 mt-1 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition";

    const labelClass = "text-sm font-medium text-slate-600";

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 shadow-sm rounded-2xl p-8 w-full max-w-sm"
            >
                <div className="flex flex-col items-center mb-8">
                    <span className="w-3 h-3 rounded-full bg-indigo-400 mb-3" />

                    <h1 className="text-2xl font-bold text-slate-800">
                        Buat akun baru
                    </h1>

                    <p className="text-sm text-slate-400 mt-1">
                        Gabung dan mulai berbagi momenmu
                    </p>
                </div>

                <div className="mb-4">
                    <label className={labelClass}>Nama lengkap</label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Masukkan nama lengkap"
                    />
                </div>

                <div className="mb-4">
                    <label className={labelClass}>Username</label>

                    <input
                        type="text"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Masukkan username"
                    />
                </div>

                <div className="mb-4">
                    <label className={labelClass}>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Masukkan email"
                    />
                </div>

                <div className="mb-4">
                    <label className={labelClass}>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Masukkan password"
                    />
                </div>

                <div className="mb-6">
                    <label className={labelClass}>Konfirmasi password</label>

                    <input
                        type="password"
                        name="password_confirmation"
                        value={form.password_confirmation}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Ulangi password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-500 text-white font-medium rounded-lg py-2.5 hover:bg-indigo-600 disabled:bg-indigo-300 disabled:cursor-not-allowed transition"
                >
                    {loading ? "Memproses..." : "Register"}
                </button>

                <p className="text-center mt-5 text-sm text-slate-500">
                    Sudah punya akun?{" "}
                    <Link
                        to="/"
                        className="text-indigo-500 font-medium hover:text-indigo-600"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
}
    
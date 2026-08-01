import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

import authService from "../services/authService";

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        login: "",
        password: "",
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

        setLoading(true);

        try {
            const response = await authService.login(form);

            sessionStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Login berhasil.",
                timer: 1200,
                showConfirmButton: false,
            });

            navigate("/home");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Login gagal",
                text:
                    error.response?.data?.message ??
                    "Terjadi kesalahan.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 shadow-sm rounded-2xl p-8 w-full max-w-sm"
            >
                <div className="flex flex-col items-center mb-8">
                    <span className="w-3 h-3 rounded-full bg-indigo-400 mb-3" />

                    <h1 className="text-2xl font-bold text-slate-800">
                        Masuk ke InstaApp
                    </h1>

                    <p className="text-sm text-slate-400 mt-1">
                        Senang bertemu kamu lagi
                    </p>
                </div>

                <div className="mb-4">
                    <label className="text-sm font-medium text-slate-600">
                        Email/username
                    </label>

                    <input
                        type="text"
                        name="login"
                        value={form.login}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 mt-1 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition"
                        placeholder="Masukkan email atau username"
                    />
                </div>

                <div className="mb-6">
                    <label className="text-sm font-medium text-slate-600">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 mt-1 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition"
                        placeholder="Masukkan password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-500 text-white font-medium rounded-lg py-2.5 hover:bg-indigo-600 disabled:bg-indigo-300 disabled:cursor-not-allowed transition"
                >
                    {loading ? "Memproses..." : "Login"}
                </button>

                <p className="text-center mt-5 text-sm text-slate-500">
                    Belum punya akun?{" "}
                    <Link
                        to="/register"
                        className="text-indigo-500 font-medium hover:text-indigo-600"
                    >
                        Register
                    </Link>
                </p>

            </form>

        </div>
    );
}

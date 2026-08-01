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

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow rounded-lg p-6 w-full max-w-sm"
            >
                <h1 className="text-2xl font-bold mb-6 text-center">
                    Register
                </h1>

                <div className="mb-4">
                    <label>Nama lengkap</label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Masukkan nama lengkap"
                    />
                </div>

                <div className="mb-4">
                    <label>Username</label>

                    <input
                        type="text"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Masukkan username"
                    />
                </div>

                <div className="mb-4">
                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Masukkan email"
                    />
                </div>

                <div className="mb-4">
                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Masukkan password"
                    />
                </div>

                <div className="mb-5">
                    <label>Konfirmasi password</label>

                    <input
                        type="password"
                        name="password_confirmation"
                        value={form.password_confirmation}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Ulangi password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
                >
                    {loading ? "Loading..." : "Register"}
                </button>

                <p className="text-center mt-4 text-sm">
                    Sudah punya akun?{" "}
                    <Link
                        to="/"
                        className="text-blue-600"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
}

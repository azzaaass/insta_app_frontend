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
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow rounded-lg p-6 w-full max-w-sm"
            >
                <h1 className="text-2xl font-bold mb-6 text-center">
                    Login
                </h1>

                <div className="mb-4">
                    <label>Email/username</label>

                    <input
                        type="text"
                        name="login"
                        value={form.login}
                        onChange={handleChange}
                        className="w-full border rounded p-2 mt-1"
                        placeholder="Masukkan email atau username"
                    />
                </div>

                <div className="mb-5">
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

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
                >
                    {loading ? "Loading..." : "Login"}
                </button>

                <p className="text-center mt-4 text-sm">
                    Belum punya akun?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600"
                    >
                        Register
                    </Link>
                </p>

            </form>

        </div>
    );
}
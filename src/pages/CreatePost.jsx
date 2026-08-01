import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaImage, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";

import MainLayout from "../layouts/MainLayout";
import postService from "../services/postService";

export default function CreatePost() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [caption, setCaption] = useState("");
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const handleFile = (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            Swal.fire({
                icon: "error",
                title: "File tidak didukung",
                text: "Silakan pilih file gambar (JPG, PNG, dll).",
            });
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleChangeFile = (e) => {
        handleFile(e.target.files[0]);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragActive(false);
        handleFile(e.dataTransfer.files[0]);
    };

    const handleRemoveImage = () => {
        setImage(null);
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            Swal.fire({
                icon: "warning",
                title: "Gambar wajib diisi",
                text: "Pilih gambar untuk diunggah terlebih dahulu.",
            });
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("image", image);
            formData.append("caption", caption);

            await postService.createPost(formData);

            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Postingan berhasil dibuat.",
                timer: 1200,
                showConfirmButton: false,
            });

            navigate("/home");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Gagal membuat postingan",
                text: error.response?.data?.message ?? "Terjadi kesalahan.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            <div className="max-w-xl mx-auto">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
                >
                    <div className="p-4 border-b border-slate-100">
                        <h1 className="text-xl font-bold text-center text-slate-800">
                            Buat Postingan Baru
                        </h1>
                    </div>

                    <div className="p-6">
                        {/* Image upload / preview */}
                        {preview ? (
                            <div className="relative">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="w-full aspect-square object-cover rounded-xl border border-slate-200"
                                />

                                <button
                                    type="button"
                                    onClick={handleRemoveImage}
                                    className="absolute top-3 right-3 bg-slate-900/60 text-white rounded-full p-2 hover:bg-slate-900/80 transition"
                                >
                                    <FaTimes />
                                </button>
                            </div>
                        ) : (
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragActive(true);
                                }}
                                onDragLeave={() => setDragActive(false)}
                                onDrop={handleDrop}
                                className={`w-full aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition ${
                                    dragActive
                                        ? "border-indigo-300 bg-indigo-50"
                                        : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                                }`}
                            >
                                <FaImage className="text-4xl text-slate-300" />

                                <p className="text-sm text-slate-400 text-center px-4">
                                    Klik untuk memilih gambar
                                    <br />
                                    atau seret gambar ke sini
                                </p>
                            </div>
                        )}

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleChangeFile}
                            className="hidden"
                        />

                        {/* Caption */}
                        <div className="mt-5">
                            <label className="text-sm font-medium text-slate-600">
                                Caption
                            </label>

                            <textarea
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                placeholder="Tulis caption..."
                                rows={4}
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 mt-1 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition resize-none"
                            />
                        </div>
                    </div>

                    <div className="p-4 border-t border-slate-100 flex gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/home")}
                            className="flex-1 border border-slate-200 text-slate-600 rounded-lg py-2 hover:bg-slate-50 transition"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-indigo-500 text-white font-medium rounded-lg py-2 hover:bg-indigo-600 disabled:bg-indigo-300 disabled:cursor-not-allowed transition"
                        >
                            {loading ? "Mengunggah..." : "Bagikan"}
                        </button>
                    </div>
                </form>
            </div>
        </MainLayout>
    );
}

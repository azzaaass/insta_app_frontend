import { useEffect, useState } from "react";
import { FaHeart, FaComment, FaRegImages, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

import MainLayout from "../layouts/MainLayout";
import userService from "../services/userService";
import postService from "../services/postService";
import CommentModal from "../components/feed/CommentModal";
import Skeleton from "../components/Skeleton";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);

            const meResponse = await userService.getMe();
            const me = meResponse.data;

            setUser(me);

            const postsResponse = await userService.getUserPosts(me.id);
            setPosts(postsResponse.data.data);
        } catch (error) {
            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Gagal memuat profil",
                text: error.response?.data?.message ?? "Terjadi kesalahan.",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePost = async (e, post) => {
        e.stopPropagation();

        const confirm = await Swal.fire({
            icon: "warning",
            title: "Hapus postingan?",
            text: "Postingan yang sudah dihapus tidak bisa dikembalikan.",
            showCancelButton: true,
            confirmButtonText: "Hapus",
            cancelButtonText: "Batal",
            confirmButtonColor: "#fb7185",
            cancelButtonColor: "#e2e8f0",
        });

        if (!confirm.isConfirmed) return;

        try {
            setDeletingId(post.id);

            await postService.deletePost(post.id);

            setPosts((prev) => prev.filter((p) => p.id !== post.id));

            if (selectedPost?.id === post.id) {
                setSelectedPost(null);
            }

            Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Postingan telah dihapus.",
                timer: 1200,
                showConfirmButton: false,
            });
        } catch (error) {
            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Gagal menghapus",
                text: error.response?.data?.message ?? "Terjadi kesalahan.",
            });
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return (
            <MainLayout>
                <div className="max-w-3xl mx-auto">
                    {/* Header skeleton */}
                    <div className="flex items-center gap-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-8 mb-8">
                        <Skeleton className="w-28 h-28 rounded-full flex-shrink-0" />

                        <div className="space-y-3 flex-1">
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-4 w-48" />
                            <Skeleton className="h-4 w-24 mt-2" />
                        </div>
                    </div>

                    {/* Grid skeleton */}
                    <div className="grid grid-cols-3 gap-1">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Skeleton key={i} className="aspect-square rounded-none" />
                        ))}
                    </div>
                </div>
            </MainLayout>
        );
    }

    if (!user) {
        return (
            <MainLayout>
                <p className="text-slate-400">Data profil tidak ditemukan.</p>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-8 mb-8">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center text-4xl font-semibold flex-shrink-0">
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">{user.username}</h1>

                        <p className="text-slate-500 mt-1">{user.name}</p>

                        <p className="text-slate-400 text-sm mt-1">{user.email}</p>

                        <div className="flex gap-6 mt-4">
                            <div>
                                <span className="font-bold text-slate-800">{posts.length}</span>{" "}
                                <span className="text-slate-500">postingan</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Posts grid */}
                {posts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-slate-300 border-t border-slate-200">
                        <FaRegImages className="text-5xl mb-4" />
                        <p className="text-slate-400">Belum ada postingan.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-1 rounded-2xl overflow-hidden">
                        {posts.map((post) => (
                            <div
                                key={post.id}
                                onClick={() => setSelectedPost(post)}
                                className="relative group aspect-square overflow-hidden cursor-pointer"
                            >
                                <img
                                    src={post.image}
                                    alt={post.caption}
                                    className="w-full h-full object-cover"
                                />

                                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center gap-6 text-white opacity-0 group-hover:opacity-100 transition">
                                    <div className="flex items-center gap-2 font-semibold">
                                        <FaHeart />
                                        <span>{post.likes_count}</span>
                                    </div>

                                    <div className="flex items-center gap-2 font-semibold">
                                        <FaComment />
                                        <span>{post.comments_count}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={(e) => handleDeletePost(e, post)}
                                    disabled={deletingId === post.id}
                                    title="Hapus postingan"
                                    className="absolute top-2 right-2 bg-slate-900/60 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 hover:bg-rose-500 transition disabled:opacity-60"
                                >
                                    <FaTrash size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <CommentModal
                open={!!selectedPost}
                post={selectedPost}
                onClose={() => setSelectedPost(null)}
            />
        </MainLayout>
    );
}

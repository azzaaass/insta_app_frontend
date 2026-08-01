import { useEffect, useState } from "react";
import commentService from "../../services/commentService";
import Skeleton from "../Skeleton";

export default function CommentModal({ open, onClose, post }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (open) {
      loadComments();
    }
  }, [open]);

  const loadComments = async () => {
    try {
      setLoading(true);

      const response = await commentService.getComments(post.id);

      setComments(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const submitComment = async () => {
    if (!comment.trim()) return;

    try {
      setSending(true);

      const response = await commentService.createComment(post.id, {
        comment: comment,
      });

      // Jika backend mengembalikan data komentar baru
      if (response.data.data) {
        setComments((prev) => [...prev, response.data.data]);
      } else {
        // fallback reload
        await loadComments();
      }

      setComment("");
    } catch (error) {
      console.error(error);
    } finally {
      setSending(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus komentar?");

    if (!confirmDelete) return;

    try {
      await commentService.deleteComment(commentId);

      setComments((prevComments) =>
        prevComments.filter((comment) => comment.id !== commentId),
      );
    } catch (error) {
      console.error(error);

      alert("Gagal menghapus komentar.");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl overflow-hidden w-[1100px] h-[700px] flex shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ================= LEFT ================= */}

        <div className="w-[65%] bg-slate-900 flex items-center justify-center">
          <img
            src={post.image}
            alt={post.caption}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* ================= RIGHT ================= */}

        <div className="w-[35%] flex flex-col bg-white">
          {/* HEADER */}

          <div className="flex items-center justify-between border-b border-slate-100 p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center font-semibold">
                {post.user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="font-semibold text-slate-800">{post.user.username}</p>

                <p className="text-sm text-slate-400">{post.user.name}</p>
                <p className="text-sm text-slate-800">{post.caption}</p>
              </div>
            </div>

            <button onClick={onClose} className="text-xl text-slate-400 hover:text-slate-600 transition">
              ✕
            </button>
          </div>

          {/* BODY */}

          <div className="flex-1 overflow-y-auto">
            {/* Caption */}
{/* 
            <div className="flex gap-3 p-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center font-semibold flex-shrink-0">
                {post.user.name.charAt(0).toUpperCase()}
              </div>

              <div className="text-slate-600">
                <span className="font-semibold text-slate-800 mr-2">{post.user.username}</span>

                <span>{post.caption}</span>
              </div>
            </div> */}

            {/* Komentar */}

            <div className="p-4 space-y-5">
              {loading ? (
                <div className="space-y-5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-3">
                      <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />

                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-3 w-full" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : comments.length === 0 ? (
                <p className="text-center text-slate-400">Belum ada komentar.</p>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="flex justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center font-semibold flex-shrink-0">
                        {comment.user.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="text-slate-600">
                        <span className="font-semibold text-slate-800 mr-2">
                          {comment.user.username}
                        </span>

                        <span>{comment.comment}</span>
                      </div>
                    </div>

                    {(currentUser.id === comment.user.id ||
                      currentUser.id === post.user.id) && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-rose-400 hover:text-rose-500 text-sm flex-shrink-0"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* FOOTER */}

          <div className="border-t border-slate-100 p-4 flex gap-3">
            <input
              type="text"
              placeholder="Tulis komentar..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  submitComment();
                }
              }}
              className="flex-1 border border-slate-200 bg-slate-50 rounded-lg px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition"
            />

            <button
              onClick={submitComment}
              disabled={sending}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-5 rounded-lg disabled:bg-indigo-300 transition"
            >
              {sending ? "Mengirim..." : "Kirim"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import commentService from "../../services/commentService";

export default function CommentModal({ open, onClose, post }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user"));
  console.log(currentUser);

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
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl overflow-hidden w-[1100px] h-[700px] flex"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ================= LEFT ================= */}

        <div className="w-[65%] bg-black flex items-center justify-center">
          <img
            src={post.image}
            alt={post.caption}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* ================= RIGHT ================= */}

        <div className="w-[35%] flex flex-col">
          {/* HEADER */}

          <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold">
                {post.user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="font-semibold">{post.user.username}</p>

                <p className="text-sm text-gray-500">{post.user.name}</p>
              </div>
            </div>

            <button onClick={onClose} className="text-xl hover:text-gray-500">
              ✕
            </button>
          </div>

          {/* BODY */}

          <div className="flex-1 overflow-y-auto">
            {/* Caption */}

            <div className="flex gap-3 p-4 border-b">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold flex-shrink-0">
                {post.user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <span className="font-semibold mr-2">{post.user.username}</span>

                <span>{post.caption}</span>
              </div>
            </div>

            {/* Komentar */}

            <div className="p-4 space-y-5">
              {loading ? (
                <p className="text-gray-500">Loading komentar...</p>
              ) : comments.length === 0 ? (
                <p className="text-center text-gray-500">Belum ada komentar.</p>
              ) : (
                comments.map((comment) => (
                  //   <div key={comment.id} className="flex gap-3">
                  //     <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold flex-shrink-0">
                  //       {comment.user.name.charAt(0).toUpperCase()}
                  //     </div>

                  //     <div>
                  //       <span className="font-semibold mr-2">
                  //         {comment.user.username}
                  //       </span>

                  //       <span>{comment.comment}</span>
                  //     </div>
                  //   </div>

                  <div key={comment.id} className="flex justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold flex-shrink-0">
                        {comment.user.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <span className="font-semibold mr-2">
                          {comment.user.username}
                        </span>

                        <span>{comment.comment}</span>
                      </div>
                    </div>

                    {(currentUser.id === comment.user.id ||
                      currentUser.id === post.user.id) && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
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

          <div className="border-t p-4 flex gap-3">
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
              className="flex-1 border rounded-lg px-4 py-2 outline-none"
            />

            <button
              onClick={submitComment}
              disabled={sending}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 rounded-lg disabled:bg-gray-400"
            >
              {sending ? "Mengirim..." : "Kirim"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

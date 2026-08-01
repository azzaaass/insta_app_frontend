import { useState } from "react";
import { FaHeart, FaRegHeart, FaRegComment, FaEllipsisH } from "react-icons/fa";

import CommentModal from "./CommentModal";

export default function PostCard({ post, onLike }) {
  const [openComment, setOpenComment] = useState(false);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center font-semibold">
              {post.user.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="font-semibold text-slate-800">{post.user.username}</p>

              <p className="text-xs text-slate-400">{post.user.name}</p>
            </div>
          </div>

          <button className="text-slate-400 hover:text-slate-600 transition">
            <FaEllipsisH />
          </button>
        </div>

        {/* Image */}
        <img
          src={post.image}
          alt={post.caption}
          className="w-full aspect-square object-cover"
        />

        {/* Action */}
        <div className="p-4">
          <div className="flex gap-5 mb-3">
            {/* Like */}
            <button
              onClick={() => onLike(post.id)}
              className="flex items-center gap-2 text-slate-500 hover:text-rose-400 transition"
            >
              {post.is_liked ? (
                <FaHeart className="text-rose-400 text-2xl" />
              ) : (
                <FaRegHeart className="text-2xl" />
              )}

              <span>{post.likes_count}</span>
            </button>

            {/* Comment */}
            <button
              onClick={() => setOpenComment(true)}
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition"
            >
              <FaRegComment className="text-2xl" />

              <span>{post.comments_count}</span>
            </button>
          </div>

          {/* Caption */}
          <p className="text-sm leading-6 text-slate-600">
            <span className="font-semibold text-slate-800">{post.user.username}</span>{" "}
            {post.caption}
          </p>
        </div>
      </div>

      <CommentModal
        open={openComment}
        post={post}
        onClose={() => setOpenComment(false)}
      />
    </>
  );
}

import { useState } from "react";
import { FaHeart, FaRegHeart, FaRegComment, FaEllipsisH } from "react-icons/fa";

import CommentModal from "./CommentModal";

export default function PostCard({ post, onLike }) {
  const [openComment, setOpenComment] = useState(false);

  return (
    <>
      <div className="bg-white border rounded-xl overflow-hidden shadow-sm max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold">
              {post.user.name.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="font-semibold">{post.user.username}</p>

              <p className="text-xs text-gray-500">{post.user.name}</p>
            </div>
          </div>

          <button>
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
              className="flex items-center gap-2 hover:text-red-500 transition"
            >
              {post.is_liked ? (
                <FaHeart className="text-red-500 text-2xl" />
              ) : (
                <FaRegHeart className="text-2xl" />
              )}

              <span>{post.likes_count}</span>
            </button>

            {/* Comment */}
            <button
              onClick={() => setOpenComment(true)}
              className="flex items-center gap-2 hover:text-blue-500 transition"
            >
              <FaRegComment className="text-2xl" />

              <span>{post.comments_count}</span>
            </button>
          </div>

          {/* Caption */}
          <p className="text-sm leading-6">
            <span className="font-semibold">{post.user.username}</span>{" "}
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

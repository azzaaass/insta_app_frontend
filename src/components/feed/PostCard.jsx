import { FaHeart, FaRegComment } from "react-icons/fa";

export default function PostCard({ post }) {
    return (
        <div className="border rounded-lg bg-white">

            <div className="flex items-center gap-3 p-4">

                <div className="w-10 h-10 rounded-full bg-gray-300"></div>

                <span className="font-semibold">
                    {post.username}
                </span>

            </div>

            <img
                src={post.image}
                alt=""
                className="w-full"
            />

            <div className="p-4">

                <div className="flex gap-6 text-xl">

                    <div className="flex items-center gap-2">
                        <FaHeart />
                        {post.likes}
                    </div>

                    <div className="flex items-center gap-2">
                        <FaRegComment />
                        {post.comments}
                    </div>

                </div>

                <p className="mt-3">
                    {post.caption}
                </p>

            </div>

        </div>
    );
}
import { useEffect, useState } from "react";
import postService from "../../services/postService";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export default function Feed() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const response = await postService.getPosts();
            setPosts(response.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleLike = async (postId) => {
    try {
        const response = await postService.toggleLike(postId);

        setPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id !== postId) return post;

                return {
                    ...post,
                    is_liked: response.data.liked,
                    likes_count: response.data.likes_count,
                };
            })
        );

    } catch (error) {
        console.error(error);
    }
};

    if (loading) {
        return (
            <div className="space-y-8">
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm max-w-xl mx-auto p-10 text-center text-slate-400">
                Belum ada postingan di feed.
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleToggleLike}
                />
            ))}
        </div>
    );
}
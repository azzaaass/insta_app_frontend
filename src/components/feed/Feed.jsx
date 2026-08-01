import PostCard from "./PostCard";

const dummyPosts = [
    {
        id: 1,
        username: "Azza",
        image: "https://picsum.photos/600/600?1",
        caption: "Postingan pertama",
        likes: 15,
        comments: 4,
    },
    {
        id: 2,
        username: "Budi",
        image: "https://picsum.photos/600/600?2",
        caption: "Halo semuanya",
        likes: 30,
        comments: 10,
    },
];

export default function Feed() {
    return (
        <div className="space-y-10">
            {dummyPosts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                />
            ))}
        </div>
    );
}
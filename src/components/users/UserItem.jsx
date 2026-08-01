export default function UserItem({ user }) {
    return (
        <div className="flex items-center gap-3 py-3 border-b last:border-none">

            <div className="w-10 h-10 rounded-full bg-gray-300"></div>

            <span>{user.name}</span>

        </div>
    );
}
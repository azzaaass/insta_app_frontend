export default function UserItem({ user }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b last:border-none">
      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
        {user.name.charAt(0).toUpperCase()}
      </div>

      <div>
        <p className="font-semibold">{user.username}</p>

        <p className="text-gray-500 text-sm">{user.name}</p>
      </div>
    </div>
  );
}
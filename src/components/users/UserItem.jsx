export default function UserItem({ user }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-none">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-500 flex items-center justify-center font-semibold">
        {user.name.charAt(0).toUpperCase()}
      </div>

      <div>
        <p className="font-semibold text-slate-800">{user.username}</p>

        <p className="text-slate-400 text-sm">{user.name}</p>
      </div>
    </div>
  );
}

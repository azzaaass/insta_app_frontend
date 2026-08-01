import { useEffect, useState } from "react";

import userService from "../../services/userService";
import UserItem from "./UserItem";
import UserItemSkeleton from "./UserItemSkeleton";

export default function UserList() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {

            const response = await userService.getUsers();

            setUsers(response.data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
                <div className="font-bold text-lg mb-4 text-slate-800">
                    Pengguna
                </div>

                <UserItemSkeleton />
                <UserItemSkeleton />
                <UserItemSkeleton />
            </div>
        );
    }

    return (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">

            <h2 className="font-bold text-lg mb-4 text-slate-800">
                Pengguna
            </h2>

            {users.length === 0 ? (
                <p className="text-sm text-slate-400">Belum ada pengguna lain.</p>
            ) : (
                users.map((user) => (
                    <UserItem
                        key={user.id}
                        user={user}
                    />
                ))
            )}

        </div>
    );
}

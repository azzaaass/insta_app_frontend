import { useEffect, useState } from "react";

import userService from "../../services/userService";
import UserItem from "./UserItem";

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
            <div className="bg-white border rounded-lg p-5">
                Loading...
            </div>
        );
    }

    return (
        <div className="bg-white border rounded-lg p-5">

            <h2 className="font-bold text-lg mb-4">
                Pengguna
            </h2>

            {users.map((user) => (
                <UserItem
                    key={user.id}
                    user={user}
                />
            ))}

        </div>
    );
}
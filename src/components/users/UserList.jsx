import UserItem from "./UserItem";

const dummyUsers = [
    {
        id: 1,
        name: "Azza",
    },
    {
        id: 2,
        name: "Budi",
    },
    {
        id: 3,
        name: "Citra",
    },
    {
        id: 4,
        name: "Deni",
    },
];

export default function UserList() {
    return (
        <div className="bg-white border rounded-lg p-5">

            <h2 className="font-bold text-lg mb-4">
                Pengguna
            </h2>

            {dummyUsers.map((user) => (
                <UserItem
                    key={user.id}
                    user={user}
                />
            ))}

        </div>
    );
}
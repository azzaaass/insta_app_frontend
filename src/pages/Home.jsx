import MainLayout from "../layouts/MainLayout";
import Feed from "../components/feed/Feed";
import UserList from "../components/users/UserList";

export default function Home() {
    return (
        <MainLayout>
            <div className="flex gap-8">

                <div className="flex-1">
                    <Feed />
                </div>

                <div className="w-80">
                    <UserList />
                </div>

            </div>
        </MainLayout>
    );
}
import MainLayout from "../layouts/MainLayout";
import Feed from "../components/feed/Feed";
import UserList from "../components/users/UserList";

export default function Home() {
    return (
        <MainLayout>
            <div className="flex gap-8 max-w-5xl mx-auto">

                <div className="flex-1">
                    <Feed />
                </div>

                <div className="w-80 hidden lg:block">
                    <UserList />
                </div>

            </div>
        </MainLayout>
    );
}
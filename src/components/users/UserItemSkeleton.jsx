import Skeleton from "../Skeleton";

export default function UserItemSkeleton() {
    return (
        <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-none">
            <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />

            <div className="space-y-2 flex-1">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
            </div>
        </div>
    );
}

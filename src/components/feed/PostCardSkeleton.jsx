import Skeleton from "../Skeleton";

export default function PostCardSkeleton() {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm max-w-xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-3 p-4">
                <Skeleton className="w-10 h-10 rounded-full" />

                <div className="space-y-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </div>

            {/* Image */}
            <Skeleton className="w-full aspect-square rounded-none" />

            {/* Actions + caption */}
            <div className="p-4 space-y-4">
                <div className="flex gap-5">
                    <Skeleton className="h-6 w-10" />
                    <Skeleton className="h-6 w-10" />
                </div>

                <div className="space-y-2">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                </div>
            </div>
        </div>
    );
}

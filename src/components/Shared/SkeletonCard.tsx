import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Square image area */}
      <Skeleton className="aspect-square w-full rounded-none bg-secondary/40" />
      {/* Content */}
      <div className="p-3 space-y-2">
        <Skeleton className="h-4 w-3/4 bg-secondary/40" />
        <Skeleton className="h-3 w-1/2 bg-secondary/40" />
        <div className="flex gap-1 pt-1">
          <Skeleton className="h-5 w-12 rounded-full bg-secondary/40" />
          <Skeleton className="h-5 w-16 rounded-full bg-secondary/40" />
          <Skeleton className="h-5 w-10 rounded-full bg-secondary/40" />
        </div>
      </div>
    </div>
  );
}

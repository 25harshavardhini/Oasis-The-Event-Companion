import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonDashboard() {
  return (
    <div className="w-full max-w-2xl space-y-6">
      <div className="flex justify-between items-center py-4 mb-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 rounded-lg bg-surface" />
          <Skeleton className="h-4 w-32 rounded-lg bg-surface/50" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full bg-surface" />
      </div>

      <div className="p-6 rounded-2xl border border-[#30363D]/40 bg-surface/30 space-y-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2 w-1/2">
            <Skeleton className="h-6 w-full rounded-lg bg-surface" />
            <Skeleton className="h-4 w-2/3 rounded-lg bg-surface/50" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full bg-surface" />
        </div>
        
        <div className="p-6 rounded-xl border border-primary/10 bg-surface/20 space-y-4">
           <Skeleton className="h-4 w-24 bg-surface" />
           <div className="flex justify-between items-end">
              <div className="space-y-2 w-2/3">
                <Skeleton className="h-10 w-full bg-surface" />
                <Skeleton className="h-4 w-1/2 bg-surface/50" />
              </div>
              <Skeleton className="h-12 w-12 rounded-xl bg-surface" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-12 w-full rounded-xl bg-surface/50" />
        <Skeleton className="h-12 w-full rounded-xl bg-surface/50" />
      </div>
    </div>
  );
}

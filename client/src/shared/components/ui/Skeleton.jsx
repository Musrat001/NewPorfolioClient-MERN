export const Skeleton = ({ className = 'h-4 w-full', rounded = 'rounded-lg' }) => {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200/80 dark:bg-zinc-800/80 ${rounded} ${className}`}
    />
  );
};

export const SkeletonCard = () => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading content"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-[#222736] dark:bg-[#12151c]"
    >
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 shrink-0" rounded="rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-5/6" />
      </div>
    </div>
  );
};

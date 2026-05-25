export const SkeletonCard = () => (
  <div className="glass-card p-5 animate-pulse">
    <div className="flex items-start gap-3 mb-4">
      <div className="w-10 h-10 rounded-xl skeleton" />
      <div className="flex-1 space-y-2">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-3 skeleton rounded w-1/2" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-3 skeleton rounded w-full" />
      <div className="h-3 skeleton rounded w-5/6" />
    </div>
    <div className="flex gap-2 mt-4">
      <div className="h-6 w-16 skeleton rounded-full" />
      <div className="h-6 w-16 skeleton rounded-full" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="glass-card overflow-hidden animate-pulse">
    <div className="p-4 border-b border-dark-700">
      <div className="h-5 skeleton rounded w-1/4" />
    </div>
    <div className="divide-y divide-dark-700/50">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4">
          <div className="w-8 h-8 rounded-full skeleton" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3.5 skeleton rounded w-1/3" />
            <div className="h-3 skeleton rounded w-1/4" />
          </div>
          <div className="h-6 w-16 skeleton rounded-full" />
          <div className="h-8 w-8 skeleton rounded-lg" />
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonStats = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="glass-card p-5">
        <div className="h-4 skeleton rounded w-1/2 mb-3" />
        <div className="h-8 skeleton rounded w-3/4 mb-2" />
        <div className="h-3 skeleton rounded w-1/3" />
      </div>
    ))}
  </div>
);

export const SkeletonNewsCard = () => (
  <div className="glass-card overflow-hidden animate-pulse">
    <div className="h-40 skeleton w-full" />
    <div className="p-4 space-y-3">
      <div className="h-4 skeleton rounded w-full" />
      <div className="h-4 skeleton rounded w-5/6" />
      <div className="h-3 skeleton rounded w-1/3" />
    </div>
  </div>
);

export const SkeletonProfile = () => (
  <div className="glass-card p-6 animate-pulse">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-16 h-16 rounded-full skeleton" />
      <div className="space-y-2">
        <div className="h-5 skeleton rounded w-32" />
        <div className="h-4 skeleton rounded w-24" />
      </div>
    </div>
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-10 skeleton rounded-xl" />
      ))}
    </div>
  </div>
);

import React from 'react';
export const SkeletonLoader = React.memo(({ type = 'table', rows = 5 }) => {
  if (type === 'cards') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="bg-slate-200 h-32 rounded-3xl" />
        ))}
      </div>
    );
  }
  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-4 animate-pulse">
      <div className="h-6 bg-slate-200 rounded-xl w-1/4" />
      <div className="space-y-3 pt-2">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="h-10 bg-slate-100 rounded-xl w-full" />
        ))}
      </div>
    </div>
  );
});
export default SkeletonLoader;
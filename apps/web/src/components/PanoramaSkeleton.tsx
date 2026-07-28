import React from 'react';

export const PanoramaSkeleton: React.FC = () => {
  return (
    <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl overflow-hidden animate-pulse flex flex-col justify-between h-[360px]">
      <div>
        <div className="h-48 bg-slate-700/50 w-full" />
        <div className="p-4 space-y-3">
          <div className="h-4 bg-slate-700/60 rounded w-3/4" />
          <div className="space-y-1.5">
            <div className="h-3 bg-slate-700/40 rounded w-full" />
            <div className="h-3 bg-slate-700/40 rounded w-5/6" />
          </div>
          <div className="pt-2 border-t border-slate-700/40 space-y-2">
            <div className="h-3 bg-slate-700/40 rounded w-1/2" />
            <div className="h-3 bg-slate-700/40 rounded w-2/3" />
          </div>
        </div>
      </div>
      <div className="p-4 pt-0">
        <div className="h-8 bg-slate-700/40 rounded-xl w-full" />
      </div>
    </div>
  );
};

export const PanoramaSkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <PanoramaSkeleton key={idx} />
      ))}
    </div>
  );
};

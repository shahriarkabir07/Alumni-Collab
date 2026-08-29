import React from 'react';

export const CardSkeleton: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm animate-pulse">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
      </div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
      <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
    </div>
    <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
      <div className="h-7 bg-slate-200 dark:bg-slate-800 rounded-full w-16" />
      <div className="h-7 bg-slate-200 dark:bg-slate-800 rounded-full w-20" />
    </div>
  </div>
);

export const EventCardSkeleton: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm animate-pulse">
    <div className="h-48 bg-slate-200 dark:bg-slate-800 w-full" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-4/5" />
      <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
      <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
        <div className="h-9 bg-slate-200 dark:bg-slate-800 rounded-xl w-24" />
      </div>
    </div>
  </div>
);

export const TableRowSkeleton: React.FC = () => (
  <div className="flex items-center gap-4 py-4 px-6 border-b border-slate-100 dark:border-slate-800 animate-pulse">
    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
    </div>
    <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-20" />
    <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-16" />
  </div>
);

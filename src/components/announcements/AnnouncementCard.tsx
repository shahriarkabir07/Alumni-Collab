import React from 'react';
import { Pin, Calendar, User, Trash2, Edit2, Megaphone } from 'lucide-react';
import { AnnouncementItem } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface AnnouncementCardProps {
  announcement: AnnouncementItem;
  onEdit?: (announcement: AnnouncementItem) => void;
  onDelete?: (announcement: AnnouncementItem) => void;
}

export const AnnouncementCard: React.FC<AnnouncementCardProps> = ({
  announcement,
  onEdit,
  onDelete,
}) => {
  const { user } = useAuth();
  const canManage = user?.id === announcement.authorId || user?.role === 'admin';

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'Important':
        return 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800';
      case 'Career':
        return 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
      case 'Academic':
        return 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'Campus':
        return 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      default:
        return 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800';
    }
  };

  return (
    <div className={`rounded-3xl bg-white dark:bg-slate-900 border p-6 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden space-y-4 ${
      announcement.isPinned
        ? 'border-indigo-300 dark:border-indigo-800 ring-1 ring-indigo-500/20'
        : 'border-slate-200 dark:border-slate-800'
    }`}>
      {announcement.isPinned && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-bl-xl flex items-center gap-1">
          <Pin className="w-3 h-3" /> Pinned Notice
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getCategoryBadge(announcement.category)}`}>
              {announcement.category}
            </span>
            <span className="text-xs text-slate-400">
              {new Date(announcement.createdAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {announcement.title}
          </h3>
        </div>

        {canManage && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                onClick={() => onEdit(announcement)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Edit announcement"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(announcement)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                title="Delete announcement"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
        {announcement.content}
      </p>

      {/* Author signature footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-[10px]">
            <Megaphone className="w-3 h-3" />
          </div>
          <span>Published by <strong>{announcement.authorName}</strong> ({announcement.authorRole})</span>
        </div>
      </div>
    </div>
  );
};

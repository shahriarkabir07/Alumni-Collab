import React, { useState, useEffect } from 'react';
import { 
  Megaphone, 
  Search, 
  Plus, 
  Pin, 
  Filter 
} from 'lucide-react';
import { AnnouncementItem } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AnnouncementCard } from '../components/announcements/AnnouncementCard';
import { CreateAnnouncementModal } from '../components/announcements/CreateAnnouncementModal';
import { useToast } from '../context/ToastContext';

export const AnnouncementsPage: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<AnnouncementItem | null>(null);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const res = await api.announcements.getAll({
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
        search: search.trim() || undefined,
      });
      setAnnouncements(res.announcements);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, [categoryFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAnnouncements();
  };

  const handleDelete = async (item: AnnouncementItem) => {
    if (!confirm(`Are you sure you want to delete "${item.title}"?`)) return;
    try {
      await api.announcements.delete(item.id);
      success('Announcement removed.');
      fetchAnnouncements();
    } catch (err: any) {
      error(err.message || 'Failed to delete announcement');
    }
  };

  const canPost = user && (user.role === 'admin' || user.role === 'teacher');

  const pinned = announcements.filter(a => a.isPinned);
  const unpinned = announcements.filter(a => !a.isPinned);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-rose-200">
            Official University Notices
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Department Announcements
          </h1>
          <p className="text-sm text-rose-200 max-w-xl">
            Stay up to date with official academic schedules, research grant opportunities, scholarship announcements, and university milestone celebrations.
          </p>
        </div>

        {canPost && (
          <button
            onClick={() => {
              setEditingAnnouncement(null);
              setIsModalOpen(true);
            }}
            className="px-5 py-3 rounded-2xl font-bold text-xs bg-white text-slate-900 hover:bg-rose-50 active:scale-95 shadow-xl transition flex items-center gap-2 self-start md:self-auto flex-shrink-0"
          >
            <Plus className="w-4 h-4 text-rose-600" />
            Post Notice
          </button>
        )}
      </div>

      {/* Category Pills & Search */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
          {['all', 'Important', 'Academic', 'Career', 'Campus', 'Events', 'General'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                categoryFilter === cat
                  ? 'bg-rose-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'all' ? 'All Notices' : cat}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search announcements by keywords or title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 active:scale-95 transition shadow-xs"
          >
            Search
          </button>
        </form>
      </div>

      {/* Announcements Stream */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-44 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : announcements.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <Megaphone className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No announcements found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Check back later for university news and updates.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Pinned section */}
          {pinned.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <Pin className="w-3.5 h-3.5" /> Pinned Notices
              </h3>
              <div className="space-y-4">
                {pinned.map(item => (
                  <AnnouncementCard
                    key={item.id}
                    announcement={item}
                    onEdit={a => {
                      setEditingAnnouncement(a);
                      setIsModalOpen(true);
                    }}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Regular stream */}
          <div className="space-y-4">
            {unpinned.map(item => (
              <AnnouncementCard
                key={item.id}
                announcement={item}
                onEdit={a => {
                  setEditingAnnouncement(a);
                  setIsModalOpen(true);
                }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      <CreateAnnouncementModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        announcementToEdit={editingAnnouncement}
        onSaved={fetchAnnouncements}
      />
    </div>
  );
};

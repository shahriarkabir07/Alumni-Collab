import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { AnnouncementItem } from '../../types';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Megaphone, Pin } from 'lucide-react';

interface CreateAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  announcementToEdit?: AnnouncementItem | null;
  onSaved: () => void;
}

export const CreateAnnouncementModal: React.FC<CreateAnnouncementModalProps> = ({
  isOpen,
  onClose,
  announcementToEdit,
  onSaved,
}) => {
  const { success, error } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General' as AnnouncementItem['category'],
    isPinned: false,
  });

  useEffect(() => {
    if (announcementToEdit) {
      setFormData({
        title: announcementToEdit.title,
        content: announcementToEdit.content,
        category: announcementToEdit.category,
        isPinned: announcementToEdit.isPinned,
      });
    } else {
      setFormData({
        title: '',
        content: '',
        category: 'General',
        isPinned: false,
      });
    }
  }, [announcementToEdit, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      error('Title and message are required.');
      return;
    }

    setLoading(true);
    try {
      if (announcementToEdit) {
        await api.announcements.update(announcementToEdit.id, formData);
        success('Announcement updated!', 'Saved');
      } else {
        await api.announcements.create(formData);
        success('Announcement broadcasted to all members!', 'Published');
      }
      onSaved();
      onClose();
    } catch (err: any) {
      error(err.message || 'Failed to save announcement.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={announcementToEdit ? 'Edit Department Announcement' : 'Post Official Announcement'}
      description="Broadcast official academic notices, events, and opportunities to students and alumni."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Announcement Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Call for Proposals: 2026 Alumni Research Grant"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category
            </label>
            <select
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Academic">Academic & Grants</option>
              <option value="Career">Career & Opportunities</option>
              <option value="Campus">Campus News</option>
              <option value="Important">Important / Urgent</option>
              <option value="Events">Events & Conferences</option>
              <option value="General">General</option>
            </select>
          </div>

          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={formData.isPinned}
                onChange={e => setFormData({ ...formData, isPinned: e.target.checked })}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="flex items-center gap-1">
                <Pin className="w-3.5 h-3.5 text-indigo-500" />
                Pin to top of feed
              </span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Announcement Body *
          </label>
          <textarea
            required
            rows={5}
            value={formData.content}
            onChange={e => setFormData({ ...formData, content: e.target.value })}
            placeholder="Write official announcement details, deadlines, links, and contact info..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition shadow-md"
          >
            {loading ? 'Publishing...' : announcementToEdit ? 'Save Changes' : 'Broadcast Notice'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { User } from '../../types';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Sparkles, Briefcase, GraduationCap, Send } from 'lucide-react';

interface MentorshipRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  mentor: User | null;
  onSuccess: () => void;
}

export const MentorshipRequestModal: React.FC<MentorshipRequestModalProps> = ({
  isOpen,
  onClose,
  mentor,
  onSuccess,
}) => {
  const { success, error } = useToast();
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [preferredSchedule, setPreferredSchedule] = useState('Flexible / Weekday evenings');
  const [loading, setLoading] = useState(false);

  if (!mentor) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic || !message) {
      error('Please specify what you would like mentorship on, along with an intro message.');
      return;
    }

    setLoading(true);
    try {
      await api.mentorship.sendRequest({
        mentorId: mentor.id,
        topic: topic.trim(),
        message: message.trim(),
        preferredSchedule,
      });

      success(`Your mentorship request was sent to ${mentor.name}!`, 'Request Dispatched');
      onSuccess();
      onClose();
      setTopic('');
      setMessage('');
    } catch (err: any) {
      error(err.message || 'Failed to submit mentorship request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request 1-on-1 Mentorship"
      description={`Reach out to ${mentor.name} for career advice, technical coaching, or graduate studies guidance.`}
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Mentor Preview Mini Card */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-center gap-3.5">
          <img
            src={mentor.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
            alt={mentor.name}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{mentor.name}</h4>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
              {mentor.profile?.currentPosition ? `${mentor.profile.currentPosition}` : mentor.profile?.headline}
              {mentor.profile?.company && ` @ ${mentor.profile.company}`}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Department: {mentor.profile?.department}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Mentorship Topic / Focus Area *
            </label>
            <input
              type="text"
              required
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Software Engineering Career Path, Resume Review & System Design"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Preferred Cadence & Availability
            </label>
            <select
              value={preferredSchedule}
              onChange={e => setPreferredSchedule(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Flexible / Weekday evenings">Flexible / Weekday evenings</option>
              <option value="Weekend mornings (30 min call)">Weekend mornings (30 min call)</option>
              <option value="Bi-weekly 45 min check-in">Bi-weekly 45 min check-in</option>
              <option value="Asynchronous messaging / Email advice">Asynchronous messaging / Email advice</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Introduction & Goals *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Introduce yourself, your current studies or goals, and what specific questions you'd love advice on..."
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
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition shadow-md flex items-center gap-2"
            >
              {loading ? 'Submitting...' : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Send Mentorship Request
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

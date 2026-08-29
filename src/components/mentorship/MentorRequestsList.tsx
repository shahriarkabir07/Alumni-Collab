import React, { useState } from 'react';
import { MentorshipRequestItem } from '../../types';
import { api } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  User as UserIcon,
  Check
} from 'lucide-react';
import { getPersonAvatar } from '../../utils/avatarUtils';

interface MentorRequestsListProps {
  requests: MentorshipRequestItem[];
  onRefresh: () => void;
}

export const MentorRequestsList: React.FC<MentorRequestsListProps> = ({
  requests,
  onRefresh,
}) => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [activeFeedbackId, setActiveFeedbackId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const handleUpdateStatus = async (id: string, status: string, customFeedback?: string) => {
    setSubmittingId(id);
    try {
      await api.mentorship.updateStatus(id, {
        status,
        feedback: customFeedback || feedbackText || undefined,
      });
      success(`Mentorship request marked as ${status}!`, 'Updated');
      setActiveFeedbackId(null);
      setFeedbackText('');
      onRefresh();
    } catch (err: any) {
      error(err.message || 'Failed to update mentorship status.');
    } finally {
      setSubmittingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Accepted':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3 h-3" /> Accepted
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            <XCircle className="w-3 h-3" /> Declined
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
            <Check className="w-3 h-3" /> Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
            <Clock className="w-3 h-3" /> Pending Review
          </span>
        );
    }
  };

  if (requests.length === 0) {
    return (
      <div className="text-center py-12 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
        <Sparkles className="w-8 h-8 text-indigo-400 mx-auto" />
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">No mentorship requests right now</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          {user?.role === 'alumni' || user?.role === 'teacher'
            ? 'When students submit mentorship requests matching your profile, they will appear here for review.'
            : 'You have not submitted any mentorship requests yet. Browse the mentor list to connect!'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map(req => {
        const isMentor = user?.id === req.mentorId;
        const otherPerson = isMentor ? req.student : req.mentor;

        return (
          <div
            key={req.id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4"
          >
            {/* Top Bar: Other Person Info & Status Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={getPersonAvatar(otherPerson?.profile?.avatar, otherPerson?.name, otherPerson?.role, otherPerson?.id)}
                  alt={otherPerson?.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {otherPerson?.name || 'University Member'}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isMentor ? 'Student Requester' : 'Alumni Mentor'} • {otherPerson?.profile?.department}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {getStatusBadge(req.status)}
                <span className="text-[11px] text-slate-400">
                  {new Date(req.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Request Content */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Topic</h5>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {req.topic}
              </p>

              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-1">Message</h5>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-700/60">
                "{req.message}"
              </p>

              {req.preferredSchedule && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Cadence: <strong>{req.preferredSchedule}</strong></span>
                </div>
              )}

              {req.feedback && (
                <div className="mt-2 p-3 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200">
                  <strong>Mentor Note:</strong> {req.feedback}
                </div>
              )}
            </div>

            {/* Mentor Actions when Pending */}
            {isMentor && req.status === 'Pending' && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                {activeFeedbackId === req.id ? (
                  <div className="w-full space-y-2">
                    <input
                      type="text"
                      value={feedbackText}
                      onChange={e => setFeedbackText(e.target.value)}
                      placeholder="Optional note / meeting schedule link..."
                      className="w-full px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setActiveFeedbackId(null)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(req.id, 'Accepted')}
                        disabled={submittingId === req.id}
                        className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm"
                      >
                        Confirm Acceptance
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(req.id, 'Rejected')}
                      disabled={submittingId === req.id}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-800 transition"
                    >
                      Decline Request
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setActiveFeedbackId(req.id);
                          setFeedbackText('');
                        }}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-sm transition"
                      >
                        Accept with Note
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(req.id, 'Accepted', 'Looking forward to working with you!')}
                        disabled={submittingId === req.id}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-sm transition"
                      >
                        Quick Accept
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Mark as completed action */}
            {req.status === 'Accepted' && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => handleUpdateStatus(req.id, 'Completed')}
                  disabled={submittingId === req.id}
                  className="px-4 py-1.5 rounded-xl text-xs font-semibold text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40 border border-purple-200 dark:border-purple-800 transition"
                >
                  Mark Mentorship Completed
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

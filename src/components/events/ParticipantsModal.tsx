import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { EventItem, User } from '../../types';
import { api } from '../../services/api';
import { Users, Mail, GraduationCap, Briefcase } from 'lucide-react';

interface ParticipantsModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventItem | null;
}

export const ParticipantsModal: React.FC<ParticipantsModalProps> = ({
  isOpen,
  onClose,
  event,
}) => {
  const [participants, setParticipants] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen || !event) return;
    const fetchParticipants = async () => {
      setLoading(true);
      try {
        const res = await api.events.getParticipants(event.id);
        setParticipants(res.participants);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchParticipants();
  }, [isOpen, event]);

  if (!event) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Registered Attendees"
      description={`Members registered for "${event.title}" (${participants.length} / ${event.capacity})`}
      maxWidth="md"
    >
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {loading ? (
          <div className="py-8 text-center text-xs text-slate-400">Loading attendees list...</div>
        ) : participants.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No members registered yet. Be the first to RSVP!
          </div>
        ) : (
          participants.map(p => (
            <div
              key={p.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
                  alt={p.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{p.name}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    {p.role === 'alumni' && <Briefcase className="w-3 h-3 text-indigo-500" />}
                    {p.role === 'student' && <GraduationCap className="w-3 h-3 text-blue-500" />}
                    <span className="capitalize">{p.role}</span> • {p.profile?.department}
                  </p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-semibold">
                Confirmed
              </span>
            </div>
          ))
        )}
      </div>
    </Modal>
  );
};

import React from 'react';
import { Modal } from '../common/Modal';
import { EventItem } from '../../types';
import { Calendar, Clock, MapPin, Users, Tag, Share2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

interface EventDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventItem | null;
  isRegistered: boolean;
  onRegisterToggle: (event: EventItem) => void;
  onViewParticipants?: (event: EventItem) => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({
  isOpen,
  onClose,
  event,
  isRegistered,
  onRegisterToggle,
  onViewParticipants,
}) => {
  const { user } = useAuth();
  const { success } = useToast();

  if (!event) return null;

  const isFull = event.registeredCount >= event.capacity && !isRegistered;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    success('Event link copied to clipboard!', 'Shared');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl">
      <div className="space-y-6">
        {/* Banner image */}
        <div className="relative h-60 -mt-6 -mx-6 rounded-t-2xl overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-4 left-4">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white">
              {event.category}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-indigo-600 text-white backdrop-blur-md transition-colors"
              title="Share event link"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-2xl font-bold text-white leading-tight drop-shadow-md">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Date, Time, Location & Host Specs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Date & Time</p>
              <p>{event.date} • {event.time}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="truncate">
              <p className="font-semibold text-slate-900 dark:text-white">Location / Venue</p>
              <p className="truncate">{event.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Capacity</p>
              <p>{event.registeredCount} / {event.capacity} Registered</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Organized By</p>
              <p>{event.organizerName}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">About this Event</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
            {event.description}
          </p>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Topics & Tags</h4>
          <div className="flex flex-wrap gap-2">
            {event.tags.map(tag => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          {onViewParticipants && (
            <button
              onClick={() => {
                onClose();
                onViewParticipants(event);
              }}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1.5"
            >
              <Users className="w-4 h-4" />
              View Attendee List ({event.registeredCount})
            </button>
          )}

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Close
            </button>

            {user ? (
              <button
                onClick={() => onRegisterToggle(event)}
                disabled={isFull && !isRegistered}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-md ${
                  isRegistered
                    ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100'
                    : isFull
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                }`}
              >
                {isRegistered ? 'Cancel RSVP' : isFull ? 'Event Full' : 'Confirm RSVP'}
              </button>
            ) : (
              <span className="text-xs text-slate-400">Please sign in to RSVP</span>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

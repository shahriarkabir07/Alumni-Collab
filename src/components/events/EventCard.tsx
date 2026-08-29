import React from 'react';
import { Calendar, MapPin, Users, Clock, Edit2, Trash2 } from 'lucide-react';
import { EventItem } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface EventCardProps {
  event: EventItem;
  isRegistered?: boolean;
  onViewDetails: (event: EventItem) => void;
  onRegisterToggle: (event: EventItem) => void;
  onEdit?: (event: EventItem) => void;
  onDelete?: (event: EventItem) => void;
  onViewParticipants?: (event: EventItem) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  isRegistered,
  onViewDetails,
  onRegisterToggle,
  onEdit,
  onDelete,
  onViewParticipants,
}) => {
  const { user } = useAuth();
  const isOrganizer = user?.id === event.organizerId || user?.role === 'admin';
  const isFull = event.registeredCount >= event.capacity && !isRegistered;

  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Event Image */}
        <div className="relative h-48 sm:h-52 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white">
              {event.category}
            </span>
            {isRegistered && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white flex items-center gap-1">
                ✓ Registered
              </span>
            )}
          </div>

          {/* Organizer action buttons */}
          {isOrganizer && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              {onEdit && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onEdit(event);
                  }}
                  className="p-1.5 rounded-lg bg-slate-900/80 hover:bg-indigo-600 text-white backdrop-blur-md transition-colors"
                  title="Edit event"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    onDelete(event);
                  }}
                  className="p-1.5 rounded-lg bg-slate-900/80 hover:bg-rose-600 text-white backdrop-blur-md transition-colors"
                  title="Delete event"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Date & Time pill bottom */}
          <div className="absolute bottom-3 left-3 text-white flex items-center gap-2 text-xs font-medium">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-300" />
              {event.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-300" />
              {event.time}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>

          <h3
            onClick={() => onViewDetails(event)}
            className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1 cursor-pointer"
          >
            {event.title}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {event.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {event.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        {/* Capacity / Attendees */}
        <div 
          onClick={() => onViewParticipants?.(event)}
          className={`flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 ${onViewParticipants ? 'cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400' : ''}`}
        >
          <Users className="w-4 h-4 text-slate-400" />
          <span className="font-medium">{event.registeredCount} / {event.capacity} seats</span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewDetails(event)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Details
          </button>

          {user ? (
            <button
              onClick={() => onRegisterToggle(event)}
              disabled={isFull && !isRegistered}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                isRegistered
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100'
                  : isFull
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
              }`}
            >
              {isRegistered ? 'Cancel RSVP' : isFull ? 'Event Full' : 'RSVP Now'}
            </button>
          ) : (
            <button
              onClick={() => onViewDetails(event)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
            >
              View & RSVP
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Search, 
  Plus, 
  Filter, 
  Users, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { EventItem } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { EventCard } from '../components/events/EventCard';
import { EventDetailsModal } from '../components/events/EventDetailsModal';
import { CreateEditEventModal } from '../components/events/CreateEditEventModal';
import { ParticipantsModal } from '../components/events/ParticipantsModal';

interface EventsPageProps {
  onSelectEvent?: (event: EventItem) => void;
}

export const EventsPage: React.FC<EventsPageProps> = () => {
  const { user } = useAuth();
  const { success, error } = useToast();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusTab, setStatusTab] = useState<'upcoming' | 'past' | 'my-events'>('upcoming');

  // Modals state
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isCreateEditOpen, setIsCreateEditOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);
  const [participantsEvent, setParticipantsEvent] = useState<EventItem | null>(null);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.events.getAll({
        category: categoryFilter !== 'all' ? categoryFilter : undefined,
        status: statusTab === 'past' ? 'past' : statusTab === 'upcoming' ? 'upcoming' : undefined,
        search: search.trim() || undefined,
      });

      let filtered = res.events;
      if (statusTab === 'my-events' && user) {
        filtered = filtered.filter(e => user.registeredEventIds?.includes(e.id) || e.organizerId === user.id);
      }

      setEvents(filtered);
    } catch (err: any) {
      console.error(err);
      error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [categoryFilter, statusTab]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEvents();
  };

  const handleRegisterToggle = async (event: EventItem) => {
    if (!user) {
      error('Please sign in to register for university events.');
      return;
    }

    const isRegistered = user.registeredEventIds?.includes(event.id);

    try {
      if (isRegistered) {
        await api.events.unregister(event.id);
        success('Registration cancelled.', 'Event Updated');
      } else {
        await api.events.register(event.id);
        success('You are registered for this event!', 'RSVP Confirmed');
      }
      fetchEvents();
    } catch (err: any) {
      error(err.message || 'Failed to update registration');
    }
  };

  const handleDeleteEvent = async (event: EventItem) => {
    if (!confirm(`Are you sure you want to delete "${event.title}"?`)) return;
    try {
      await api.events.delete(event.id);
      success('Event deleted successfully.');
      fetchEvents();
    } catch (err: any) {
      error(err.message || 'Failed to delete event');
    }
  };

  const canCreateEvent = user && (user.role === 'admin' || user.role === 'alumni' || user.role === 'teacher');

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-indigo-100">
            University Gatherings & Seminars
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Events & Campus Summits
          </h1>
          <p className="text-sm text-indigo-200 max-w-xl">
            Explore live keynote lectures, alumni networking dinners, career development workshops, and class reunions.
          </p>
        </div>

        {canCreateEvent && (
          <button
            onClick={() => {
              setEventToEdit(null);
              setIsCreateEditOpen(true);
            }}
            className="px-5 py-3 rounded-2xl font-bold text-xs bg-white text-indigo-950 hover:bg-indigo-50 active:scale-95 shadow-xl transition flex items-center gap-2 self-start md:self-auto flex-shrink-0"
          >
            <Plus className="w-4 h-4 text-indigo-600" />
            Host New Event
          </button>
        )}
      </div>

      {/* Tabs & Search Filter */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            {[
              { id: 'upcoming', label: 'Upcoming Events' },
              { id: 'past', label: 'Past Archives' },
              { id: 'my-events', label: 'My Registered Events' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStatusTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  statusTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500 dark:text-slate-400">Category:</span>
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs"
            >
              <option value="all">All Categories</option>
              <option value="Networking">Networking</option>
              <option value="Career">Career</option>
              <option value="Academic">Academic</option>
              <option value="Workshop">Workshop</option>
              <option value="Reunion">Reunion</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search events by title, venue, or keywords..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-xs"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-80 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No events found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            There are no events matching your criteria in this section.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => {
            const isRegistered = user?.registeredEventIds?.includes(event.id);
            return (
              <EventCard
                key={event.id}
                event={event}
                isRegistered={isRegistered}
                onViewDetails={ev => {
                  setSelectedEvent(ev);
                  setIsDetailsOpen(true);
                }}
                onRegisterToggle={handleRegisterToggle}
                onEdit={ev => {
                  setEventToEdit(ev);
                  setIsCreateEditOpen(true);
                }}
                onDelete={handleDeleteEvent}
                onViewParticipants={ev => {
                  setParticipantsEvent(ev);
                  setIsParticipantsOpen(true);
                }}
              />
            );
          })}
        </div>
      )}

      {/* Event Details Modal */}
      <EventDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        event={selectedEvent}
        isRegistered={user ? user.registeredEventIds?.includes(selectedEvent?.id || '') || false : false}
        onRegisterToggle={handleRegisterToggle}
        onViewParticipants={ev => {
          setParticipantsEvent(ev);
          setIsParticipantsOpen(true);
        }}
      />

      {/* Create / Edit Event Modal */}
      <CreateEditEventModal
        isOpen={isCreateEditOpen}
        onClose={() => setIsCreateEditOpen(false)}
        eventToEdit={eventToEdit}
        onSaved={fetchEvents}
      />

      {/* Attendee / Participants Modal */}
      <ParticipantsModal
        isOpen={isParticipantsOpen}
        onClose={() => setIsParticipantsOpen(false)}
        event={participantsEvent}
      />
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  Megaphone, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Plus,
  Compass,
  Briefcase,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { CountUp } from '../components/common/CountUp';
import { 
  AdminStats, 
  EventItem, 
  AnnouncementItem, 
  MentorshipRequestItem, 
  DiscussionPostItem,
  User
} from '../types';
import { EventCard } from '../components/events/EventCard';
import { DiscussionCard } from '../components/discussions/DiscussionCard';
import { AnnouncementCard } from '../components/announcements/AnnouncementCard';

interface DashboardPageProps {
  onNavigate: (view: string) => void;
  onSelectEvent: (event: EventItem) => void;
  onSelectUser: (user: User) => void;
  onRequestMentorship: (mentor: User) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigate,
  onSelectEvent,
  onSelectUser,
  onRequestMentorship,
}) => {
  const { user } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<EventItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [mentorshipRequests, setMentorshipRequests] = useState<MentorshipRequestItem[]>([]);
  const [recentPosts, setRecentPosts] = useState<DiscussionPostItem[]>([]);
  const [featuredMentors, setFeaturedMentors] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [statsRes, eventsRes, announcementsRes, requestsRes, postsRes, mentorsRes] = await Promise.allSettled([
          api.admin.getStats(),
          api.events.getAll({ limit: 4, status: 'upcoming' }),
          api.announcements.getAll({ limit: 3 }),
          api.mentorship.getMyRequests(),
          api.posts.getAll({ limit: 3 }),
          api.users.getMentors({ limit: 4 }),
        ]);

        if (statsRes.status === 'fulfilled') setStats(statsRes.value.stats);
        if (eventsRes.status === 'fulfilled') setUpcomingEvents(eventsRes.value.events);
        if (announcementsRes.status === 'fulfilled') setAnnouncements(announcementsRes.value.announcements);
        if (requestsRes.status === 'fulfilled') setMentorshipRequests(requestsRes.value.requests);
        if (postsRes.status === 'fulfilled') setRecentPosts(postsRes.value.posts);
        if (mentorsRes.status === 'fulfilled') setFeaturedMentors(mentorsRes.value.mentors);
      } catch (err) {
        console.error('Error loading dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const role = user?.role || 'student';

  const pendingMentorshipCount = mentorshipRequests.filter(r => r.status === 'Pending').length;
  const acceptedMentorshipCount = mentorshipRequests.filter(r => r.status === 'Accepted').length;

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-xl"
      >
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-indigo-100">
                {role.toUpperCase()} PORTAL
              </span>
              <span className="text-xs text-indigo-200">
                {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.name || 'Scholar'}! 👋
            </h1>
            <p className="text-sm text-indigo-200 max-w-xl">
              {role === 'student' && 'Explore industry mentors, join upcoming campus summits, and ask questions in the discussion board.'}
              {role === 'alumni' && 'Manage your student mentorship requests, connect with fellow graduates, and share career advice.'}
              {role === 'teacher' && 'Broadcast official academic notices, coordinate departmental seminars, and monitor student-alumni matches.'}
              {role === 'admin' && 'Monitor university analytics, oversee user roles, moderate events, and broadcast system bulletins.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('directory')}
              className="px-4 py-2.5 rounded-xl font-bold text-xs bg-white text-indigo-900 hover:bg-indigo-50 shadow-md active:scale-95 transition flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-indigo-600" />
              Explore Network
            </button>
            <button
              onClick={() => onNavigate('discussions')}
              className="px-4 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white active:scale-95 transition flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4 text-indigo-200" />
              Community Forum
            </button>
          </div>
        </div>
      </motion.div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Network</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.totalUsers || 24} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Alumni, Students & Faculty</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {role === 'alumni' ? 'Mentorship Requests' : 'Active Mentorships'}
            </span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            <CountUp end={role === 'alumni' ? pendingMentorshipCount : stats?.mentorship?.total || 8} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {role === 'alumni' ? `${pendingMentorshipCount} pending review` : `${acceptedMentorshipCount} ongoing matches`}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Campus Events</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.eventsCount || 6} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Summits & workshops</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Forum Threads</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.postsCount || 12} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Peer discussions</p>
        </div>
      </div>

      {/* Main Content Grid: Left 2 Cols (Events & Mentors), Right 1 Col (Announcements & Discussions) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8/12) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Mentorship Section (Tailored for Role) */}
          {role === 'student' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    Featured Alumni Mentors
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Connect with industry leaders in machine learning, software, and product
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('mentorship')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  View all mentors <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredMentors.slice(0, 2).map(mentor => (
                  <div
                    key={mentor.id}
                    className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={mentor.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
                        alt={mentor.name}
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                      />
                      <div className="flex-1 min-w-0">
                        <h4
                          onClick={() => onSelectUser(mentor)}
                          className="text-sm font-bold text-slate-900 dark:text-white truncate cursor-pointer hover:text-indigo-600"
                        >
                          {mentor.name}
                        </h4>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium truncate">
                          {mentor.profile?.currentPosition || mentor.profile?.headline}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">@{mentor.profile?.company}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {mentor.profile?.bio}
                    </p>

                    <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => onSelectUser(mentor)}
                        className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => onRequestMentorship(mentor)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-xs transition"
                      >
                        Request Mentorship
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Mentorship Requests for Alumni */}
          {role === 'alumni' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    Mentorship Activity
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Incoming requests from undergraduate students
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('mentorship')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  Manage all requests <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {mentorshipRequests.length === 0 ? (
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center text-xs text-slate-400">
                  No mentorship requests at the moment. Keep your profile updated!
                </div>
              ) : (
                <div className="space-y-3">
                  {mentorshipRequests.slice(0, 3).map(req => (
                    <div
                      key={req.id}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={req.student?.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
                          alt=""
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">{req.student?.name}</h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-xs sm:max-w-sm">
                            Topic: {req.topic}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-600">
                          {req.status}
                        </span>
                        <button
                          onClick={() => onNavigate('mentorship')}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Upcoming Events Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  Upcoming University Events
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Seminars, summits, and alumni meetups
                </p>
              </div>
              <button
                onClick={() => onNavigate('events')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                View all events <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {upcomingEvents.slice(0, 2).map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  isRegistered={user?.registeredEventIds?.includes(event.id)}
                  onViewDetails={onSelectEvent}
                  onRegisterToggle={async (ev) => {
                    try {
                      await api.events.register(ev.id);
                      setUpcomingEvents(prev =>
                        prev.map(e => e.id === ev.id ? { ...e, registeredCount: e.registeredCount + 1 } : e)
                      );
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (4/12): Announcements & Recent Discussions */}
        <div className="lg:col-span-4 space-y-8">
          {/* Official Announcements */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Latest Notices
              </h3>
              <button
                onClick={() => onNavigate('announcements')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                All
              </button>
            </div>

            <div className="space-y-3">
              {announcements.map(item => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Discussion Highlights */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Active Discussions
              </h3>
              <button
                onClick={() => onNavigate('discussions')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Join
              </button>
            </div>

            <div className="space-y-3">
              {recentPosts.map(post => (
                <div
                  key={post.id}
                  onClick={() => onNavigate('discussions')}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-slate-400">• {post.commentsCount} replies</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-[11px] text-slate-400">By {post.authorName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

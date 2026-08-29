import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Filter, 
  Users, 
  Clock, 
  CheckCircle2, 
  HelpCircle,
  Briefcase,
  GraduationCap,
  MessageSquare
} from 'lucide-react';
import { User, MentorshipRequestItem } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { MentorCard } from '../components/mentorship/MentorCard';
import { MentorRequestsList } from '../components/mentorship/MentorRequestsList';

interface MentorshipPageProps {
  onSelectUser: (user: User) => void;
  onRequestMentorship: (mentor: User) => void;
}

export const MentorshipPage: React.FC<MentorshipPageProps> = ({
  onSelectUser,
  onRequestMentorship,
}) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'mentors' | 'requests' | 'guide'>('mentors');
  const [mentors, setMentors] = useState<User[]>([]);
  const [requests, setRequests] = useState<MentorshipRequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const fetchMentors = async () => {
    try {
      const res = await api.users.getMentors({
        department: departmentFilter !== 'all' ? departmentFilter : undefined,
        search: search.trim() || undefined,
      });
      setMentors(res.mentors);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await api.mentorship.getMyRequests();
      setRequests(res.requests);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await Promise.all([fetchMentors(), fetchRequests()]);
      setLoading(false);
    };
    loadAll();
  }, [departmentFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMentors();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl space-y-4">
        <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-purple-200">
          Career Guidance & Industry Mentorship
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          1-on-1 Alumni Mentorship Hub
        </h1>
        <p className="text-sm text-purple-200 max-w-2xl">
          Connect directly with graduates working at leading tech enterprises, research institutions, and startups. Get guidance on resume reviews, mock interviews, research pathways, and career transitions.
        </p>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveTab('mentors')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'mentors'
                ? 'bg-white text-indigo-950 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            Explore Available Mentors ({mentors.length})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'requests'
                ? 'bg-white text-indigo-950 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            Mentorship Requests ({requests.length})
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'guide'
                ? 'bg-white text-indigo-950 shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Mentorship Guidelines
          </button>
        </div>
      </div>

      {/* Tab 1: Available Mentors */}
      {activeTab === 'mentors' && (
        <div className="space-y-6">
          {/* Filters bar */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search mentors by expertise (e.g. AI, Product Management), company (Google, Microsoft), or name..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-2xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-xs"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-2 pt-1 text-xs">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Department:</span>
              <select
                value={departmentFilter}
                onChange={e => setDepartmentFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs"
              >
                <option value="all">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Data Science & AI">Data Science & AI</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Business Administration">Business Administration</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-64 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
              ))}
            </div>
          ) : mentors.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
              <Sparkles className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No mentors found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try searching with different keywords or reset your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map(m => (
                <MentorCard
                  key={m.id}
                  mentor={m}
                  onRequestMentorship={onRequestMentorship}
                  onViewProfile={onSelectUser}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Requests List */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <MentorRequestsList requests={requests} onRefresh={fetchRequests} />
        </div>
      )}

      {/* Tab 3: Mentorship Guide */}
      {activeTab === 'guide' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            How Mentorship Works at AlumniCollab
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Find Your Match</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Filter alumni by industry, company, or department. Review their available topics and bio before requesting.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/60 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/60 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Submit Specific Goals</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Provide a clear focus (e.g. resume review, PhD transition advice, technical coding tips) and your general availability.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Connect & Follow Up</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Once accepted, coordinate via video call or email. Be respectful of your mentor's time and prepare questions in advance.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

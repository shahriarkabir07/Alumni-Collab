import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Users, 
  GraduationCap, 
  Briefcase, 
  Sparkles, 
  Grid, 
  List, 
  SlidersHorizontal,
  Linkedin,
  MapPin
} from 'lucide-react';
import { User } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { getPersonAvatar } from '../utils/avatarUtils';

interface DirectoryPageProps {
  onSelectUser: (user: User) => void;
  onRequestMentorship: (mentor: User) => void;
}

export const DirectoryPage: React.FC<DirectoryPageProps> = ({
  onSelectUser,
  onRequestMentorship,
}) => {
  const { user: currentUser } = useAuth();
  const { isUserOnline } = useSocket();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [onlyMentors, setOnlyMentors] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.users.getAll({
        role: roleFilter !== 'all' ? roleFilter : undefined,
        department: departmentFilter !== 'all' ? departmentFilter : undefined,
        search: search.trim() || undefined,
        mentorOnly: onlyMentors ? true : undefined,
      });
      setUsers(res.users);
    } catch (err) {
      console.error('Failed to fetch directory users', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, departmentFilter, onlyMentors]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUsers();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
            University Network Directory
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
            Alumni & Student Directory
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Discover {users.length} verified graduates, undergraduate students, and faculty members.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs self-start md:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === 'grid'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === 'list'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, company (e.g. Google, Stripe), skills, or position..."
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

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
          {/* Role Filter */}
          <div className="flex items-center gap-1">
            <span className="font-semibold text-slate-500 dark:text-slate-400">Role:</span>
            {['all', 'alumni', 'student', 'teacher'].map(r => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-xl capitalize font-medium transition ${
                  roleFilter === r
                    ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

            {/* Department Filter */}
            <div className="flex items-center gap-1">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Dept:</span>
              <select
                value={departmentFilter}
                onChange={e => setDepartmentFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
              >
                <option value="all">All DIU Departments</option>
                <option value="Computer Science & Engineering">CSE (Computer Science & Engineering)</option>
                <option value="Software Engineering">SWE (Software Engineering)</option>
                <option value="Information Technology">FSIT (Faculty of Science & IT)</option>
                <option value="Data Science">Data Science & AI</option>
                <option value="Electrical">EEE (Electrical & Electronic Eng.)</option>
                <option value="Business">Business Administration (BBA)</option>
              </select>
            </div>

          {/* Mentorship Toggle */}
          <label className="flex items-center gap-2 cursor-pointer ml-auto bg-indigo-50/60 dark:bg-indigo-950/40 px-3 py-1.5 rounded-xl border border-indigo-200/60 dark:border-indigo-800/60">
            <input
              type="checkbox"
              checked={onlyMentors}
              onChange={e => setOnlyMentors(e.target.checked)}
              className="w-3.5 h-3.5 text-indigo-600 rounded focus:ring-indigo-500"
            />
            <span className="font-semibold text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-500" />
              Available Mentors Only
            </span>
          </label>
        </div>
      </div>

      {/* Directory Grid/List Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No members matched your search</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try adjusting your search keywords, role filter, or department dropdown.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setRoleFilter('all');
              setDepartmentFilter('all');
              setOnlyMentors(false);
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-600 dark:bg-indigo-950"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map(u => {
            const isOnline = isUserOnline(u.id);
            const isSelf = currentUser?.id === u.id;
            return (
              <div
                key={u.id}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="relative">
                      <img
                        src={getPersonAvatar(u.profile?.avatar, u.name, u.role, u.id)}
                        alt={u.name}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                      />
                      {isOnline && (
                        <span
                          title="Online now"
                          className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
                        />
                      )}
                    </div>

                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      u.role === 'alumni'
                        ? 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400'
                        : u.role === 'teacher'
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
                        : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                    }`}>
                      {u.role}
                    </span>
                  </div>

                  <h3
                    onClick={() => onSelectUser(u)}
                    className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    {u.name}
                  </h3>

                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-0.5 line-clamp-1">
                    {u.profile?.currentPosition ? u.profile.currentPosition : u.profile?.headline}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate">
                      {u.profile?.department} {u.profile?.graduationYear && `('${u.profile.graduationYear})`}
                    </span>
                  </div>

                  {u.profile?.company && (
                    <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {u.profile.company}
                      </span>
                    </div>
                  )}

                  {/* Skills tags */}
                  {u.profile?.skills && u.profile.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {u.profile.skills.slice(0, 3).map(s => (
                        <span
                          key={s}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => onSelectUser(u)}
                    className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                  >
                    View Profile
                  </button>

                  {!isSelf && u.profile?.availableForMentorship && (
                    <button
                      onClick={() => onRequestMentorship(u)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-2xs flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      Mentorship
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {users.map(u => {
            const isOnline = isUserOnline(u.id);
            const isSelf = currentUser?.id === u.id;
            return (
              <div
                key={u.id}
                className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={getPersonAvatar(u.profile?.avatar, u.name, u.role, u.id)}
                      alt={u.name}
                      className="w-12 h-12 rounded-2xl object-cover"
                    />
                    {isOnline && (
                      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        onClick={() => onSelectUser(u)}
                        className="text-sm font-bold text-slate-900 dark:text-white cursor-pointer hover:text-indigo-600"
                      >
                        {u.name}
                      </h3>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {u.role}
                      </span>
                    </div>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                      {u.profile?.currentPosition ? `${u.profile.currentPosition} @ ${u.profile.company || ''}` : u.profile?.headline}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {u.profile?.department} {u.profile?.graduationYear && `('${u.profile.graduationYear})`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => onSelectUser(u)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Details
                  </button>
                  {!isSelf && u.profile?.availableForMentorship && (
                    <button
                      onClick={() => onRequestMentorship(u)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-2xs flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      Request Mentorship
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

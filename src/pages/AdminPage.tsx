import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Calendar, 
  MessageSquare, 
  Megaphone, 
  Sparkles, 
  Trash2, 
  UserCheck, 
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { AdminStats, User } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CountUp } from '../components/common/CountUp';
import { UserAvatar } from '../components/common/UserAvatar';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const { success, error } = useToast();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        api.admin.getStats(),
        api.users.getAll(),
      ]);
      setStats(statsRes.stats);
      setUsers(usersRes.users);
    } catch (err) {
      console.error(err);
      error('Failed to load admin management data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRoleChange = async (targetUser: User, newRole: string) => {
    try {
      await api.admin.updateUserRole(targetUser.id, newRole);
      success(`Updated role for ${targetUser.name} to ${newRole}.`, 'Role Updated');
      fetchData();
    } catch (err: any) {
      error(err.message || 'Failed to update user role');
    }
  };

  const handleDeleteUser = async (targetUser: User) => {
    if (!confirm(`Are you sure you want to permanently delete user "${targetUser.name}"?`)) return;
    try {
      await api.admin.deleteUser(targetUser.id);
      success(`User ${targetUser.name} deleted.`);
      fetchData();
    } catch (err: any) {
      error(err.message || 'Failed to delete user');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="text-center py-20 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Admin Privileges Required</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          This portal is reserved for system administrators. If you need elevated access, please request role modification from the university administration.
        </p>
      </div>
    );
  }

  const filteredUsers = users.filter(u => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesSearch = !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-indigo-200 flex items-center gap-1.5 w-fit">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            System Administration & Governance
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            AlumniCollab Control Console
          </h1>
          <p className="text-sm text-indigo-200 max-w-xl">
            Audit member accounts, configure role permissions, monitor system engagement metrics, and oversee platform integrity.
          </p>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Users</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.totalUsers || 0} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {stats?.overview?.alumniCount || 0} Alumni • {stats?.overview?.studentsCount || 0} Students
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Mentorships</span>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            <CountUp end={stats?.mentorship?.total || stats?.overview?.mentorsCount || 0} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Connections established</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">University Events</span>
            <Calendar className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.eventsCount || 0} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Summits & workshops</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Forum Discussions</span>
            <MessageSquare className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            <CountUp end={stats?.overview?.postsCount || 0} />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Community threads</p>
        </div>
      </div>

      {/* User Management Section */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Member Directory & RBAC Governance
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Change roles, review department associations, and manage accounts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                placeholder="Search user name/email..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
              />
            </div>

            {/* Role Filter */}
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            >
              <option value="all">All Roles</option>
              <option value="student">Student</option>
              <option value="alumni">Alumni</option>
              <option value="teacher">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                <th className="pb-3 px-3">Member</th>
                <th className="pb-3 px-3">Department</th>
                <th className="pb-3 px-3">Company / Role</th>
                <th className="pb-3 px-3">System Role</th>
                <th className="pb-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredUsers.map(u => {
                const isSelf = u.id === user?.id;
                return (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar
                          src={u.profile?.avatar}
                          name={u.name}
                          role={u.role}
                          size="sm"
                          shape="rounded"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{u.name}</p>
                          <p className="text-[11px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                      {u.profile?.department || 'General'}
                    </td>

                    <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                      {u.profile?.currentPosition ? `${u.profile.currentPosition}` : '—'}
                      {u.profile?.company && ` @ ${u.profile.company}`}
                    </td>

                    <td className="py-3 px-3">
                      <select
                        value={u.role}
                        disabled={isSelf}
                        onChange={e => handleRoleChange(u, e.target.value)}
                        className="px-2.5 py-1 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white disabled:opacity-50"
                      >
                        <option value="student">Student</option>
                        <option value="alumni">Alumni</option>
                        <option value="teacher">Faculty</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="py-3 px-3 text-right">
                      {!isSelf && (
                        <button
                          onClick={() => handleDeleteUser(u)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                          title="Delete Account"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

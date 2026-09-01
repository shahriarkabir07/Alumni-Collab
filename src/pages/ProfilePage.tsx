import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Linkedin, 
  Github, 
  Mail, 
  Edit3, 
  Sparkles, 
  Calendar, 
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { EditProfileModal } from '../components/profile/EditProfileModal';
import { UserAvatar } from '../components/common/UserAvatar';

export const ProfilePage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-500">Please sign in to view your profile.</p>
      </div>
    );
  }

  const profile = user.profile;

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Profile Header Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md">
        {/* Cover Gradient */}
        <div className="h-36 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative p-6 flex justify-end items-start">
          <button
            onClick={() => setIsEditOpen(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-indigo-950 hover:bg-indigo-50 shadow-md active:scale-95 transition flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5 text-indigo-600" />
            Edit Profile
          </button>
        </div>

        {/* Profile Identity Bar */}
        <div className="px-6 sm:px-8 pb-8 pt-0 -mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <UserAvatar
              src={profile?.avatar}
              name={user.name}
              role={user.role}
              size="3xl"
              shape="rounded"
              className="ring-4 ring-white dark:ring-slate-900 shadow-xl"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {user.name}
                </h1>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  {user.role}
                </span>
              </div>
              <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                {profile?.currentPosition ? `${profile.currentPosition}` : profile?.headline}
                {profile?.company && ` @ ${profile.company}`}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <GraduationCap className="w-4 h-4 text-slate-400" />
                  {profile?.department} {profile?.graduationYear && `(Class of '${profile.graduationYear})`}
                </span>
                {profile?.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {profile.location}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4 text-slate-400" />
                  {user.email}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {profile?.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {profile?.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Grid: About Bio & Skills/Mentorship Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8/12) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Bio */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-slate-400">
              About & Career Focus
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {profile?.bio || 'No bio provided yet. Click "Edit Profile" to tell fellow students and alumni about your journey!'}
            </p>
          </div>

          {/* Skills & Tech */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-slate-400">
              Skills & Expertise
            </h3>
            {profile?.skills && profile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {profile.skills.map(skill => (
                  <span
                    key={skill}
                    className="text-xs font-semibold px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No skills added yet.</p>
            )}
          </div>
        </div>

        {/* Right Column (4/12): Mentorship status & Quick stats */}
        <div className="lg:col-span-4 space-y-6">
          {/* Mentorship Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Mentorship Hub</h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                profile?.availableForMentorship
                  ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}>
                {profile?.availableForMentorship ? 'Open for Mentorship' : 'Unavailable'}
              </span>
            </div>

            {profile?.mentorshipTopics && profile.mentorshipTopics.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400">Mentoring In:</span>
                <div className="flex flex-wrap gap-1.5">
                  {profile.mentorshipTopics.map(topic => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Platform Activity</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>Registered Events</span>
                <span className="font-bold text-slate-900 dark:text-white">{user.registeredEventIds?.length || 0}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>Account Status</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSaved={refreshUser}
      />
    </div>
  );
};

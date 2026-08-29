import React from 'react';
import { Sparkles, Briefcase, MapPin, CheckCircle2, MessageSquare, Linkedin, Globe } from 'lucide-react';
import { User } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import { getPersonAvatar } from '../../utils/avatarUtils';

interface MentorCardProps {
  mentor: User;
  onRequestMentorship: (mentor: User) => void;
  onViewProfile?: (mentor: User) => void;
}

export const MentorCard: React.FC<MentorCardProps> = ({
  mentor,
  onRequestMentorship,
  onViewProfile,
}) => {
  const { user } = useAuth();
  const { isUserOnline } = useSocket();
  const isOnline = isUserOnline(mentor.id);
  const profile = mentor.profile;

  const isSelf = user?.id === mentor.id;

  return (
    <div className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Header: Avatar, Name, Online Dot, Company */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={getPersonAvatar(profile?.avatar, mentor.name, mentor.role, mentor.id)}
                alt={mentor.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/20 shadow-sm"
              />
              {isOnline && (
                <span
                  title="Online now"
                  className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
                />
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3
                  onClick={() => onViewProfile?.(mentor)}
                  className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  {mentor.name}
                </h3>
              </div>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1 mt-0.5">
                <Briefcase className="w-3.5 h-3.5" />
                {profile?.currentPosition ? `${profile.currentPosition}` : profile?.headline}
              </p>
              {profile?.company && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  @{profile.company}
                </p>
              )}
            </div>
          </div>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1 flex-shrink-0">
            <Sparkles className="w-3 h-3" /> Available
          </span>
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-4">
          {profile?.bio || 'Experienced university graduate offering career advice, interview prep, and technical coaching.'}
        </p>

        {/* Mentorship Topics */}
        {profile?.mentorshipTopics && profile.mentorshipTopics.length > 0 && (
          <div className="mb-4 space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Mentoring In
            </span>
            <div className="flex flex-wrap gap-1.5">
              {profile.mentorshipTopics.slice(0, 3).map(topic => (
                <span
                  key={topic}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {profile?.skills && profile.skills.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Skills & Tech
            </span>
            <div className="flex flex-wrap gap-1">
              {profile.skills.slice(0, 4).map(skill => (
                <span
                  key={skill}
                  className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <button
            onClick={() => onViewProfile?.(mentor)}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            Full Profile
          </button>
        </div>

        {!isSelf && (
          <button
            onClick={() => onRequestMentorship(mentor)}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-sm flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Request Mentorship
          </button>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { Modal } from '../common/Modal';
import { User } from '../../types';
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Linkedin, 
  Github, 
  Mail, 
  Sparkles, 
  Calendar,
  Building
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';

interface ProfileViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  userToView: User | null;
  onRequestMentorship?: (mentor: User) => void;
}

export const ProfileViewModal: React.FC<ProfileViewModalProps> = ({
  isOpen,
  onClose,
  userToView,
  onRequestMentorship,
}) => {
  const { user: currentUser } = useAuth();
  const { isUserOnline } = useSocket();

  if (!userToView) return null;

  const profile = userToView.profile;
  const isOnline = isUserOnline(userToView.id);
  const isSelf = currentUser?.id === userToView.id;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="space-y-6">
        {/* Cover / Header */}
        <div className="relative -mt-6 -mx-6 h-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-t-2xl flex items-end p-6">
          <div className="absolute top-4 right-4">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white">
              {userToView.role}
            </span>
          </div>
        </div>

        {/* Avatar and basic info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 px-2">
          <div className="relative">
            <img
              src={profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
              alt={userToView.name}
              className="w-24 h-24 rounded-3xl object-cover ring-4 ring-white dark:ring-slate-900 shadow-xl"
            />
            {isOnline && (
              <span
                title="Online Now"
                className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
              />
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            {profile?.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {profile?.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            {!isSelf && profile?.availableForMentorship && onRequestMentorship && (
              <button
                onClick={() => {
                  onClose();
                  onRequestMentorship(userToView);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition shadow-sm flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Request Mentorship
              </button>
            )}
          </div>
        </div>

        {/* Identity Details */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {userToView.name}
          </h2>
          <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
            {profile?.currentPosition ? `${profile.currentPosition}` : profile?.headline}
            {profile?.company && ` @ ${profile.company}`}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <GraduationCap className="w-4 h-4 text-slate-400" />
              {profile?.department} {profile?.graduationYear && `('Class of ${profile.graduationYear})`}
            </span>
            {profile?.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {profile.location}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4 text-slate-400" />
              {userToView.email}
            </span>
          </div>
        </div>

        {/* Bio */}
        {profile?.bio && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">About</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/60">
              {profile.bio}
            </p>
          </div>
        )}

        {/* Mentorship Topics */}
        {profile?.mentorshipTopics && profile.mentorshipTopics.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Mentorship Focus Areas
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {profile.mentorshipTopics.map(topic => (
                <span
                  key={topic}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {profile?.skills && profile.skills.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Skills & Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.map(skill => (
                <span
                  key={skill}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

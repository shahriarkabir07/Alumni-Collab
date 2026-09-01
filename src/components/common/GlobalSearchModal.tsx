import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Users, Calendar, Megaphone, MessageSquare, ArrowRight, Sparkles, Building2, BookOpen } from 'lucide-react';
import { api } from '../../services/api';
import { SearchResults, User, EventItem, AnnouncementItem, DiscussionPostItem } from '../../types';
import { UserAvatar } from './UserAvatar';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (type: string, id: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.search.global(query);
        setResults(res.results);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const hasResults = results && (
    results.alumni.length > 0 ||
    results.students.length > 0 ||
    results.events.length > 0 ||
    results.announcements.length > 0 ||
    results.posts.length > 0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="global-search-wrapper" className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
          >
            {/* Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
              <Search className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
              <input
                id="global-search-input"
                type="text"
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search alumni, students, events, discussions, announcements..."
                className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none text-base"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                ESC
              </kbd>
            </div>

            {/* Results Area */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
              {loading && (
                <div className="py-8 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  Searching AlumniCollab network...
                </div>
              )}

              {!loading && query.trim().length >= 2 && !hasResults && (
                <div className="py-12 text-center text-slate-400 text-sm">
                  No matching members, events, or posts found for "{query}".
                </div>
              )}

              {!loading && query.trim().length < 2 && (
                <div className="py-8 text-center text-slate-400 text-sm">
                  Type at least 2 characters to search across the entire platform.
                </div>
              )}

              {/* Alumni */}
              {results && results.alumni.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Users className="w-3.5 h-3.5 text-indigo-500" />
                    Alumni Mentors & Members ({results.alumni.length})
                  </div>
                  <div className="space-y-1">
                    {results.alumni.map(person => (
                      <button
                        key={person.id}
                        onClick={() => {
                          onSelectResult('directory', person.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            src={person.profile?.avatar}
                            name={person.name}
                            role={person.role}
                            size="sm"
                            shape="circle"
                          />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                              {person.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                              {person.profile?.company && (
                                <span className="font-medium text-slate-700 dark:text-slate-300">
                                  {person.profile.company} •
                                </span>
                              )}
                              {person.profile?.headline || person.profile?.department}
                            </p>
                          </div>
                        </div>
                        {person.profile?.availableForMentorship && (
                          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                            <Sparkles className="w-3 h-3" /> Mentor
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Students */}
              {results && results.students.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                    Students ({results.students.length})
                  </div>
                  <div className="space-y-1">
                    {results.students.map(student => (
                      <button
                        key={student.id}
                        onClick={() => {
                          onSelectResult('directory', student.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            src={student.profile?.avatar}
                            name={student.name}
                            role={student.role}
                            size="sm"
                            shape="circle"
                          />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                              {student.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {student.profile?.department} ({student.profile?.graduationYear ? `Class of ${student.profile.graduationYear}` : 'Student'})
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Events */}
              {results && results.events.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-purple-500" />
                    Events ({results.events.length})
                  </div>
                  <div className="space-y-1">
                    {results.events.map(event => (
                      <button
                        key={event.id}
                        onClick={() => {
                          onSelectResult('events', event.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                            {event.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {event.date} • {event.location}
                          </p>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {event.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Discussions */}
              {results && results.posts.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                    Forum Discussions ({results.posts.length})
                  </div>
                  <div className="space-y-1">
                    {results.posts.map(post => (
                      <button
                        key={post.id}
                        onClick={() => {
                          onSelectResult('discussions', post.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
                      >
                        <div className="truncate pr-4">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                            {post.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            By {post.authorName} • {post.likesCount} likes • {post.commentsCount} comments
                          </p>
                        </div>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 flex-shrink-0">
                          {post.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Announcements */}
              {results && results.announcements.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Megaphone className="w-3.5 h-3.5 text-amber-500" />
                    Announcements ({results.announcements.length})
                  </div>
                  <div className="space-y-1">
                    {results.announcements.map(anc => (
                      <button
                        key={anc.id}
                        onClick={() => {
                          onSelectResult('announcements', anc.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition text-left group"
                      >
                        <div className="truncate pr-4">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                            {anc.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {anc.authorName} ({anc.category})
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  Users, 
  GraduationCap, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Radio,
  Briefcase,
  Zap,
  MapPin,
  Building
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { LiveNetworkCanvas } from './LiveNetworkCanvas';

interface HeroSectionProps {
  onNavigate: (view: string) => void;
}

const rotatingKeywords = [
  'Alumni Network',
  'bKash & Tech Leaders',
  'Distinguished Faculty',
  'Industry Mentors',
  'Global Diaspora'
];

const liveCampusActivities = [
  {
    icon: Zap,
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    title: 'Live Connection',
    text: 'Tanvir Hasan (Lead Architect @ bKash) accepted Kabir Ahmed\'s mentorship session'
  },
  {
    icon: Radio,
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    title: 'Summit Alert',
    text: '412 students & alumni RSVP\'d for Bangladesh Tech & Career Fair 2026'
  },
  {
    icon: GraduationCap,
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    title: 'Faculty Update',
    text: 'Prof. Dr. Touhid Bhuiyan posted Capstone Project Research guidelines'
  },
  {
    icon: Briefcase,
    color: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    title: 'Hiring Notice',
    text: 'Brain Station 23 & Therap BD opened Graduate Software Trainee applications'
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [keywordIndex, setKeywordIndex] = useState(0);
  const [activityIndex, setActivityIndex] = useState(0);

  // Rotating keyword timer
  useEffect(() => {
    const timer = setInterval(() => {
      setKeywordIndex((prev) => (prev + 1) % rotatingKeywords.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  // Live activity ticker timer
  useEffect(() => {
    const tickerTimer = setInterval(() => {
      setActivityIndex((prev) => (prev + 1) % liveCampusActivities.length);
    }, 4500);
    return () => clearInterval(tickerTimer);
  }, []);

  const currentActivity = liveCampusActivities[activityIndex];
  const ActivityIcon = currentActivity.icon;

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      {/* Live Interactive Constellation Mesh Background Canvas with High-DPI physics */}
      <LiveNetworkCanvas className="z-0 opacity-90 dark:opacity-95" />

      {/* Atmospheric Ambient Glow Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-pink-500/12 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/15 to-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Live Floating Campus Activity Ticker */}
        <div className="mb-6 flex justify-center lg:justify-start">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-sm max-w-full"
          >
            <span className="flex h-2.5 w-2.5 relative flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>

            <div className="flex items-center gap-2 overflow-hidden text-xs">
              <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                LIVE HUB
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activityIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-600 dark:text-slate-300 font-medium truncate max-w-[320px] sm:max-w-lg"
                >
                  {currentActivity.text}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin" style={{ animationDuration: '8s' }} />
              <span>Daffodil & Bangladesh Higher Education Network</span>
            </motion.div>

            {/* Main Headline with Animated Rotating Words */}
            <div className="space-y-1">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
              >
                Connect with your{' '}
                <span className="inline-block relative h-[1.25em] align-top overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={keywordIndex}
                      initial={{ y: 35, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -35, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 font-extrabold whitespace-nowrap"
                    >
                      {rotatingKeywords[keywordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <br className="hidden sm:inline" />
                accelerate your future.
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Bridging undergraduate students, renowned professors, and distinguished alumni working at bKash, Pathao, Brain Station 23, and global tech leaders. 1-on-1 industry mentorship, campus events, and research collaboration.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              {user ? (
                <button
                  id="hero-cta-dashboard"
                  onClick={() => onNavigate('dashboard')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/25 active:scale-98 transition-all group"
                >
                  <span>Go to Member Dashboard</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <>
                  <button
                    id="hero-cta-register"
                    onClick={() => onNavigate('register')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/25 active:scale-98 transition-all group"
                  >
                    <span>Join University Network</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    id="hero-cta-explore"
                    onClick={() => onNavigate('directory')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base text-slate-700 dark:text-slate-200 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60 shadow-xs active:scale-98 transition-all"
                  >
                    <Users className="w-4 h-4 text-indigo-500" />
                    <span>Browse Alumni</span>
                  </button>
                  <button
                    id="hero-cta-ask-ai"
                    onClick={() => {
                      const btn = document.getElementById('ai-chatbot-launcher-btn');
                      if (btn) btn.click();
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-base text-indigo-700 dark:text-indigo-300 bg-indigo-50/90 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-800/80 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/60 shadow-xs active:scale-98 transition-all group"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:rotate-12 transition-transform" />
                    <span>Ask AI Advisor</span>
                  </button>
                </>
              )}
            </motion.div>

            {/* Trust Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-3 text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> DIU & Bangladesh Verified IDs
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Real-Time Mentorship Match
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Top BD Tech Employers
              </span>
            </motion.div>
          </div>

          {/* Right Column: Dynamic Interactive Showcase Card & Floating Live Nodes */}
          <div className="lg:col-span-5 relative">
            {/* Live Floating Node 1: Top Right (Alumni at bKash) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-4 sm:-right-6 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-xl z-20"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=face"
                  alt="Tanvir Hasan"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1 ring-white"></span>
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">Tanvir (bKash)</p>
                <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">Available for Mentoring</p>
              </div>
            </motion.div>

            {/* Live Floating Node 2: Bottom Left (Professor) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-7 -left-4 sm:-left-6 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 shadow-xl z-20"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">Prof. Dr. Touhid</p>
                <p className="text-[9px] text-slate-500 dark:text-slate-400">Head of SWE • Online</p>
              </div>
            </motion.div>

            {/* Main Interactive Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative rounded-3xl p-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 shadow-2xl space-y-4"
            >
              {/* Header Preview */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/20">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Alumni Collaboration Portal</h3>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Building className="w-3 h-3 text-slate-400" /> Daffodil Smart City & Alumni Network
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live Network
                </span>
              </div>

              {/* Sample Active Mentorship Card */}
              <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-3 relative group hover:border-indigo-300 dark:hover:border-indigo-700 transition">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face"
                    alt="Tanvir Hasan"
                    className="w-11 h-11 rounded-xl object-cover ring-2 ring-indigo-500/30"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Tanvir Hasan</h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60">
                        DIU '18
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Lead Software Architect @ bKash Limited</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  "Guiding DIU students in distributed payment architectures, Kafka messaging, and technical mock interviews."
                </p>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex gap-1.5">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-medium text-slate-600 dark:text-slate-300">
                      FinTech Systems
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-medium text-slate-600 dark:text-slate-300">
                      bKash
                    </span>
                  </div>
                  <button 
                    onClick={() => onNavigate('mentorship')}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                  >
                    Request Session →
                  </button>
                </div>
              </div>

              {/* Sample Upcoming Event */}
              <div className="p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-sm">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Bangladesh Tech & Alumni Career Fair</h5>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Sep 15, 2026 • DSC Auditorium 71</p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('events')}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 shadow-2xs transition"
                >
                  RSVP
                </button>
              </div>

              {/* Forum Highlight */}
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    "Top 5 things before starting your engineering career at top BD Tech Giants"
                  </p>
                  <p className="text-[10px] text-slate-400">42 likes • 4 mentors joined discussion</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

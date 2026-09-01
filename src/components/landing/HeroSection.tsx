import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  Users, 
  GraduationCap, 
  Calendar, 
  Briefcase,
  CheckCircle2,
  Building,
  Star,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AlumniCollabLogo } from '../common/AlumniCollabLogo';

interface HeroSectionProps {
  onNavigate: (view: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'mentorship' | 'directory' | 'events'>('mentorship');

  const previewTabs = [
    {
      id: 'mentorship',
      label: '1-on-1 Mentorship',
      icon: Sparkles,
      title: 'Get Guidance from Industry Leaders',
      desc: 'Book personalized sessions with verified alumni at top tech firms to review portfolios, prepare for technical interviews, and discuss career paths.',
      highlight: {
        name: 'Tanvir Hasan',
        role: 'Lead Software Architect',
        company: 'bKash Limited',
        batch: 'DIU CSE Class of 2018',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
        specialty: 'Distributed Systems & Microservices',
        status: 'Available for Sessions'
      },
      actionText: 'Find a Mentor',
      actionView: 'mentorship'
    },
    {
      id: 'directory',
      label: 'Alumni Directory',
      icon: Users,
      title: 'Expand Your Professional Network',
      desc: 'Search hundreds of verified alumni by company, technology stack, graduation batch, or faculty department.',
      highlight: {
        name: 'Nafisa Anjum',
        role: 'Principal Product Manager',
        company: 'Pathao Food & Logistics',
        batch: 'DIU SWE Class of 2019',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
        specialty: 'Product Growth & Fintech UX',
        status: 'Active Alumna'
      },
      actionText: 'Browse Directory',
      actionView: 'directory'
    },
    {
      id: 'events',
      label: 'Campus Events',
      icon: Calendar,
      title: 'Join Summits, Reunions & Workshops',
      desc: 'Participate in campus hackathons, keynote seminars with faculty leaders, and career summits at Daffodil Smart City.',
      highlight: {
        name: 'Prof. Dr. Syed Akhter Hossain',
        role: 'Dean, Faculty of Science & IT',
        company: 'Daffodil International University',
        batch: 'Keynote Speaker & Research Lead',
        avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
        specialty: 'Bangladesh Tech & Career Fair 2026',
        status: 'Upcoming Event'
      },
      actionText: 'View All Events',
      actionView: 'events'
    }
  ];

  const currentTab = previewTabs.find(t => t.id === activeTab) || previewTabs[0];
  const CurrentIcon = currentTab.icon;

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Gentle background accent - soft and subtle */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-orange-500/5 via-blue-500/5 to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple & Clean Header Block */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Subtle Institutional Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-pulse" />
            <span>Official University Collaboration Network</span>
          </motion.div>

          {/* Main Focused Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
          >
            Where Ambition Meets{' '}
            <span className="text-[#EA580C]">Experience</span>
          </motion.h1>

          {/* Simple, Readable Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            Connect Daffodil International University students, distinguished faculty, and alumni leaders working at top tech giants for 1-on-1 mentorship, career opportunities, and campus events.
          </motion.p>

          {/* Clear Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            {user ? (
              <button
                id="hero-cta-dashboard"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-[#1E3A8A] hover:bg-[#1E40AF] shadow-md shadow-blue-900/20 active:scale-98 transition-all group"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <>
                <button
                  id="hero-cta-register"
                  onClick={() => onNavigate('register')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-[#EA580C] hover:bg-[#C2410C] shadow-md shadow-orange-600/20 active:scale-98 transition-all group"
                >
                  <span>Join Network</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  id="hero-cta-mentors"
                  onClick={() => onNavigate('mentorship')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60 shadow-xs active:scale-98 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#EA580C]" />
                  <span>Find a Mentor</span>
                </button>
                <button
                  id="hero-cta-directory"
                  onClick={() => onNavigate('directory')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-base text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Alumni</span>
                </button>
              </>
            )}
          </motion.div>
        </div>

        {/* Clean Interactive Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 max-w-4xl mx-auto rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="flex border-b border-slate-100 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/50 p-1.5 gap-1.5">
            {previewTabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isActive ? 'text-[#EA580C]' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panel with Simple, Smooth Fade Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Left Side: Summary & Action */}
              <div className="md:col-span-7 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/40 text-[#EA580C] text-xs font-semibold">
                  <CurrentIcon className="w-3.5 h-3.5" />
                  <span>{currentTab.title}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {currentTab.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentTab.desc}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate(currentTab.actionView)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-[#1E3A8A] hover:bg-[#1E40AF] transition-colors"
                  >
                    <span>{currentTab.actionText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Side: Clean Profile / Event Highlight */}
              <div className="md:col-span-5 bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-700/60">
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={currentTab.highlight.avatar}
                    alt={currentTab.highlight.name}
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-orange-500/20"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {currentTab.highlight.name}
                    </h4>
                    <p className="text-xs text-[#EA580C] font-semibold truncate">
                      {currentTab.highlight.role}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {currentTab.highlight.company}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60 text-xs">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span>Focus Area:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-200">{currentTab.highlight.specialty}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Affiliation:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{currentTab.highlight.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

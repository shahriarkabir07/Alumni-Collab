import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Sparkles, 
  Calendar, 
  ArrowRight,
  ShieldCheck,
  Briefcase
} from 'lucide-react';

interface FeaturesSectionProps {
  onNavigate: (view: string) => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onNavigate }) => {
  const pillars = [
    {
      id: 'feat-mentorship',
      icon: Sparkles,
      tag: 'Career Acceleration',
      tagColor: 'bg-orange-50 dark:bg-orange-950/60 text-[#EA580C] border-orange-200 dark:border-orange-800/60',
      title: '1-on-1 Alumni Mentorship',
      description: 'Book dedicated guidance sessions with seniors working at bKash, Pathao, Brain Station 23, and multinational tech firms for mock interviews, CV reviews, and career roadmaps.',
      target: 'mentorship',
      cta: 'Explore Mentors'
    },
    {
      id: 'feat-directory',
      icon: Users,
      tag: 'University Network',
      tagColor: 'bg-blue-50 dark:bg-blue-950/60 text-[#1E3A8A] dark:text-blue-400 border-blue-200 dark:border-blue-800/60',
      title: 'Verified Talent Directory',
      description: 'Filter DIU students, alumni, and faculty members by company, graduation year, tech stack, and research areas to grow your professional circle.',
      target: 'directory',
      cta: 'Search Network'
    },
    {
      id: 'feat-events',
      icon: Calendar,
      tag: 'Campus & Online',
      tagColor: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60',
      title: 'Campus Events & Discussions',
      description: 'RSVP for annual tech summits, alumni reunions, departmental workshops, and participate in collaborative community discussion boards.',
      target: 'events',
      cta: 'View Events'
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-24 bg-slate-50/70 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs uppercase font-bold tracking-wider text-[#EA580C] bg-orange-50 dark:bg-orange-950/80 px-3.5 py-1 rounded-full border border-orange-200 dark:border-orange-900/60">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How AlumniCollab Empowers You
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            A cohesive environment designed to connect academic talent with industry leaders.
          </p>
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-2xl p-7 bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700/60 flex items-center justify-center text-slate-800 dark:text-slate-200">
                      <Icon className="w-6 h-6 text-[#EA580C]" />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${pillar.tagColor}`}>
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-700/60">
                  <button
                    onClick={() => onNavigate(pillar.target)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] dark:text-blue-400 hover:text-blue-600 group"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

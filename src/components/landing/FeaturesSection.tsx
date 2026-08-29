import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  Megaphone, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface FeaturesSectionProps {
  onNavigate: (view: string) => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onNavigate }) => {
  const features = [
    {
      id: 'feat-directory',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
      title: 'Smart Alumni & Student Directory',
      description: 'Search and filter alumni by company, skills, department, graduation year, and mentorship availability.',
      target: 'directory',
      badge: 'Interactive Directory',
    },
    {
      id: 'feat-mentorship',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-600',
      title: 'Real-Time Mentorship Hub',
      description: 'Students request 1-on-1 mentorship with customized topics and schedules. Mentors accept and manage requests instantly.',
      target: 'mentorship',
      badge: 'Live Match Engine',
    },
    {
      id: 'feat-events',
      icon: Calendar,
      color: 'from-emerald-500 to-teal-600',
      title: 'Campus & Virtual Events',
      description: 'Register for alumni summits, career fairs, tech talks, and departmental reunions with real-time seat tracking.',
      target: 'events',
      badge: 'RSVP System',
    },
    {
      id: 'feat-discussions',
      icon: MessageSquare,
      color: 'from-amber-500 to-orange-600',
      title: 'Collaborative Discussion Forum',
      description: 'Engage in lively threads on career guidance, technical challenges, research, and campus opportunities with live likes & comments.',
      target: 'discussions',
      badge: 'Real-time Forum',
    },
    {
      id: 'feat-announcements',
      icon: Megaphone,
      color: 'from-rose-500 to-red-600',
      title: 'Official Department Announcements',
      description: 'Stay informed with verified academic notices, job opportunities, scholarship alerts, and university milestones.',
      target: 'announcements',
      badge: 'Broadcast Feed',
    },
    {
      id: 'feat-security',
      icon: ShieldCheck,
      color: 'from-indigo-600 to-violet-700',
      title: 'Role-Based Authorization (RBAC)',
      description: 'Dedicated workflows and privileges tailored for Students, Alumni Mentors, Faculty Teachers, and System Administrators.',
      target: 'dashboard',
      badge: 'Enterprise Security',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-3.5 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineered for Meaningful Collaboration
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Every feature in AlumniCollab is purpose-built to empower students, celebrate alumni accomplishments, and facilitate lifelong university relationships.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => onNavigate(feat.target)}
                className="group relative rounded-3xl p-7 bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} text-white flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2.5">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  Explore feature <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

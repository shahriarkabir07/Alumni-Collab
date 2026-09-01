import React from 'react';
import { motion } from 'motion/react';
import { Users, GraduationCap, Sparkles, Calendar } from 'lucide-react';
import { CountUp } from '../common/CountUp';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 'stat-alumni',
      icon: GraduationCap,
      value: 500,
      suffix: '+',
      label: 'Distinguished Alumni',
      description: 'At bKash, Pathao, Brain Station 23 & global tech',
      iconColor: 'text-[#EA580C]',
      iconBg: 'bg-orange-500/10 dark:bg-orange-500/20'
    },
    {
      id: 'stat-students',
      icon: Users,
      value: 1200,
      suffix: '+',
      label: 'Active Students',
      description: 'Undergraduates seeking guidance & career paths',
      iconColor: 'text-[#1E3A8A] dark:text-blue-400',
      iconBg: 'bg-blue-500/10 dark:bg-blue-500/20'
    },
    {
      id: 'stat-mentorship',
      icon: Sparkles,
      value: 280,
      suffix: '+',
      label: '1-on-1 Mentorships',
      description: 'Portfolio reviews, mock interviews & roadmaps',
      iconColor: 'text-[#EA580C]',
      iconBg: 'bg-orange-500/10 dark:bg-orange-500/20'
    },
    {
      id: 'stat-events',
      icon: Calendar,
      value: 45,
      suffix: '+',
      label: 'Campus & Tech Events',
      description: 'Seminars, hackathons, and reunions at DSC',
      iconColor: 'text-[#1E3A8A] dark:text-blue-400',
      iconBg: 'bg-blue-500/10 dark:bg-blue-500/20'
    },
  ];

  return (
    <section className="py-12 bg-slate-900 text-white relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-slate-800/50 transition-colors"
              >
                <div className={`w-11 h-11 rounded-xl ${stat.iconBg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-sm font-bold text-slate-200 mt-1">{stat.label}</h4>
                <p className="text-xs text-slate-400 mt-0.5 max-w-[200px] hidden sm:block">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

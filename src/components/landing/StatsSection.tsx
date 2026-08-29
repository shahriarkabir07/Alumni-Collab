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
      description: 'Working at world-class companies and research labs',
    },
    {
      id: 'stat-students',
      icon: Users,
      value: 1200,
      suffix: '+',
      label: 'Active Students',
      description: 'Undergraduates seeking guidance, research, and careers',
    },
    {
      id: 'stat-mentorship',
      icon: Sparkles,
      value: 280,
      suffix: '+',
      label: 'Active Mentorships',
      description: '1-on-1 industry coaching & career pathway connections',
    },
    {
      id: 'stat-events',
      icon: Calendar,
      value: 45,
      suffix: '+',
      label: 'Campus & Online Events',
      description: 'Tech summits, reunions, seminars, and networking sessions',
    },
  ];

  return (
    <section className="py-12 bg-indigo-600 dark:bg-indigo-950 text-white relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-3.5 border border-white/20">
                  <Icon className="w-6 h-6 text-indigo-200" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-base font-bold text-white mt-1">{stat.label}</h4>
                <p className="text-xs text-indigo-200/80 mt-1 max-w-xs">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

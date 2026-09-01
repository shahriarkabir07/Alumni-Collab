import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Award, Briefcase, ArrowRight, Sparkles, Building } from 'lucide-react';

interface FacultyAlumniShowcaseProps {
  onNavigate: (view: string) => void;
}

export const FacultyAlumniShowcase: React.FC<FacultyAlumniShowcaseProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'alumni' | 'faculty'>('alumni');

  const diuAlumniLeaders = [
    {
      name: 'Tanvir Hasan',
      batch: 'Class of 2018 (CSE)',
      position: 'Lead Software Architect',
      company: 'bKash Limited',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      skills: ['Distributed Systems', 'Kafka', 'Spring Boot'],
      quote: 'Mentoring students in high-concurrency payment architectures and system design.'
    },
    {
      name: 'Nafisa Anjum',
      batch: 'Class of 2019 (SWE)',
      position: 'Principal Product Manager',
      company: 'Pathao Logistics',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
      skills: ['Product Growth', 'Fintech', 'Agile UX'],
      quote: 'Guiding aspiring product managers on user research and growth metrics.'
    },
    {
      name: 'Rafeul Alam',
      batch: 'Class of 2017 (CSE)',
      position: 'Head of AI & Machine Learning',
      company: 'Brain Station 23',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face',
      skills: ['Bengali NLP', 'Computer Vision', 'PyTorch'],
      quote: 'Helping undergrads break into AI research and production ML engineering.'
    },
    {
      name: 'Farhana Yasmin',
      batch: 'Class of 2020 (SWE)',
      position: 'Staff Frontend Engineer',
      company: 'Optimizely',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      skills: ['React', 'TypeScript', 'Web Performance'],
      quote: 'Sharing real-world frontend architecture principles and modern UI patterns.'
    }
  ];

  const diuFaculty = [
    {
      name: 'Prof. Dr. Syed Akhter Hossain',
      role: 'Dean, Faculty of Science & IT',
      department: 'FSIT, Daffodil International University',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
      expertise: ['Bengali NLP', 'Machine Learning', 'Academic Leadership'],
      bio: 'Leading higher education innovation, international research, and alumni advancement at DIU.'
    },
    {
      name: 'Prof. Dr. Touhid Bhuiyan',
      role: 'Professor & Department Head',
      department: 'Dept. of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      expertise: ['Cyber Security', 'Software Architecture', 'Cloud Systems'],
      bio: 'Championing cybersecurity research and software engineering excellence at Daffodil Smart City.'
    },
    {
      name: 'Dr. Sheak Rashed Haider Noori',
      role: 'Associate Professor & Associate Head',
      department: 'Dept. of Computer Science & Engineering (CSE)',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      expertise: ['Big Data Analytics', 'Bioinformatics', 'Data Science'],
      bio: 'Author of numerous IEEE publications in machine intelligence and regional datasets.'
    },
    {
      name: 'Dr. Imran Mahmud',
      role: 'Associate Professor',
      department: 'Dept. of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
      expertise: ['Human-Computer Interaction', 'UI/UX', 'Startup Incubation'],
      bio: 'Guiding student tech startups and researching user experience at the DIU Innovation Hub.'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple Section Header with Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#EA580C] bg-orange-50 dark:bg-orange-950/80 px-3 py-1 rounded-full border border-orange-200 dark:border-orange-900/60">
              Community Spotlight
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2.5">
              Learn from Leaders & Mentors
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
              Connect with alumni working at top tech firms and renowned DIU faculty members.
            </p>
          </div>

          {/* Simple Tab Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700/80">
            <button
              onClick={() => setActiveCategory('alumni')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === 'alumni'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Award className={`w-4 h-4 ${activeCategory === 'alumni' ? 'text-[#EA580C]' : 'text-slate-400'}`} />
              <span>Alumni in Tech</span>
            </button>
            <button
              onClick={() => setActiveCategory('faculty')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === 'faculty'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className={`w-4 h-4 ${activeCategory === 'faculty' ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-400'}`} />
              <span>Faculty & Professors</span>
            </button>
          </div>
        </div>

        {/* Content Grid with Simple Animation */}
        <AnimatePresence mode="wait">
          {activeCategory === 'alumni' ? (
            <motion.div
              key="alumni-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {diuAlumniLeaders.map((alumni) => (
                <div
                  key={alumni.name}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between hover:border-orange-300 dark:hover:border-orange-500/40 hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={alumni.avatar}
                        alt={alumni.name}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-orange-500/20"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{alumni.name}</h4>
                        <p className="text-xs text-[#EA580C] font-semibold truncate">{alumni.position}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">@{alumni.company}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      "{alumni.quote}"
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {alumni.skills.map((skill) => (
                        <span key={skill} className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">{alumni.batch}</span>
                    <button
                      onClick={() => onNavigate('mentorship')}
                      className="text-xs font-bold text-[#1E3A8A] dark:text-blue-400 hover:text-blue-600 inline-flex items-center gap-1"
                    >
                      Connect →
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="faculty-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {diuFaculty.map((faculty) => (
                <div
                  key={faculty.name}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={faculty.avatar}
                        alt={faculty.name}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-500/20"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{faculty.name}</h4>
                        <p className="text-xs text-[#1E3A8A] dark:text-blue-400 font-semibold truncate">{faculty.role}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{faculty.department}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {faculty.bio}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {faculty.expertise.map((exp) => (
                        <span key={exp} className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between">
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Faculty Mentor</span>
                    <button
                      onClick={() => onNavigate('directory')}
                      className="text-xs font-bold text-[#1E3A8A] dark:text-blue-400 hover:text-blue-600 inline-flex items-center gap-1"
                    >
                      Profile →
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Footer Link */}
        <div className="text-center mt-10">
          <button
            onClick={() => onNavigate('directory')}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-[#EA580C] transition-colors"
          >
            <span>Explore all 500+ DIU alumni and faculty in the directory</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

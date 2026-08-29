import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Briefcase, Linkedin, ArrowRight, Sparkles, Building } from 'lucide-react';

interface FacultyAlumniShowcaseProps {
  onNavigate: (view: string) => void;
}

export const FacultyAlumniShowcase: React.FC<FacultyAlumniShowcaseProps> = ({ onNavigate }) => {
  const diuFaculty = [
    {
      name: 'Prof. Dr. Syed Akhter Hossain',
      role: 'Dean, Faculty of Science & IT',
      department: 'FSIT, Daffodil International University',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
      expertise: ['Bengali NLP', 'Machine Learning', 'Academic Leadership'],
      bio: 'Leading higher education innovation, international collaborations, and alumni advancement at DIU. Pioneer in Bengali Natural Language Processing.',
      status: 'Dean Office'
    },
    {
      name: 'Prof. Dr. Touhid Bhuiyan',
      role: 'Professor & Department Head',
      department: 'Dept. of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      expertise: ['Cyber Security', 'Software Architecture', 'Cloud Security'],
      bio: 'Championing cybersecurity research and software engineering excellence at Daffodil Smart City.',
      status: 'Active Mentor'
    },
    {
      name: 'Dr. Sheak Rashed Haider Noori',
      role: 'Associate Professor & Associate Head',
      department: 'Dept. of Computer Science & Engineering (CSE)',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      expertise: ['Big Data Analytics', 'Bioinformatics', 'Data Science'],
      bio: 'Author of numerous IEEE publications in machine intelligence and regional South Asian datasets.',
      status: 'Research Lead'
    },
    {
      name: 'Dr. Imran Mahmud',
      role: 'Associate Professor',
      department: 'Dept. of Software Engineering (SWE)',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
      expertise: ['Human-Computer Interaction', 'UI/UX', 'Startup Incubation'],
      bio: 'Guiding student tech startups and researching user experience methodologies at DIU Innovation Hub.',
      status: 'Incubation Head'
    }
  ];

  const diuAlumniLeaders = [
    {
      name: 'Tanvir Hasan',
      batch: 'DIU CSE (Class of 2018)',
      position: 'Lead Software Architect',
      company: 'bKash Limited',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      skills: ['Distributed Systems', 'Kafka', 'High-Concurrency Java'],
      quote: 'Architecting core payment rails handling 15M+ daily transactions at bKash.'
    },
    {
      name: 'Nafisa Anjum',
      batch: 'DIU SWE (Class of 2019)',
      position: 'Principal Product Manager',
      company: 'Pathao Food & Logistics',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
      skills: ['Product Growth', 'Fintech', 'Supply Chain Tech'],
      quote: 'Driving digital logistics and on-demand merchant tools across Bangladesh.'
    },
    {
      name: 'Rafeul Alam',
      batch: 'DIU CSE (Class of 2017)',
      position: 'Head of AI & Machine Learning',
      company: 'Brain Station 23',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face',
      skills: ['Bengali NLP', 'Computer Vision', 'PyTorch'],
      quote: 'Directing enterprise Generative AI and low-resource South Asian language models.'
    },
    {
      name: 'Farhana Yasmin',
      batch: 'DIU SWE (Class of 2020)',
      position: 'Staff Frontend Engineer',
      company: 'Optimizely Dhaka',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      skills: ['React 19', 'TypeScript', 'Web Performance'],
      quote: 'Engineering web experimentation platforms used by global Fortune 500 companies.'
    },
    {
      name: 'Zahidul Islam',
      batch: 'DIU CSE (Class of 2019)',
      position: 'Lead Cloud Infrastructure & DevOps',
      company: 'Therap (BD) Ltd.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      skills: ['Kubernetes', 'AWS', 'Zero-Downtime CI/CD'],
      quote: 'Managing mission-critical HIPAA healthcare infrastructure in the cloud.'
    },
    {
      name: 'Tariqul Islam',
      batch: 'DIU SWE (Class of 2016)',
      position: 'Principal Cybersecurity Architect',
      company: 'TigerIT Bangladesh',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      skills: ['Zero Trust', 'Biometrics', 'Cryptographic Vaults'],
      quote: '10+ years securing national biometric identity and security architectures.'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800">
            <Building className="w-3.5 h-3.5 text-indigo-500" />
            Daffodil International University Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learn from Renowned Faculty & Industry Alumni
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            DIU students are mentored by industry leaders at Bangladesh's top technology firms and guided by pioneer professors shaping research at Daffodil Smart City.
          </p>
        </div>

        {/* DIU Faculty Row */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Distinguished Faculty & Academic Leaders
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Department heads, research professors, and thesis advisors at DIU
              </p>
            </div>
            <button
              onClick={() => onNavigate('directory')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              View All Faculty →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {diuFaculty.map((faculty, idx) => (
              <motion.div
                key={faculty.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <img
                      src={faculty.avatar}
                      alt={faculty.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                    />
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60">
                      {faculty.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{faculty.name}</h4>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{faculty.role}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{faculty.department}</p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {faculty.bio}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-wrap gap-1">
                  {faculty.expertise.map(skill => (
                    <span key={skill} className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* DIU Alumni Leaders Row */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Featured Alumni Across Tech Giants
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                DIU graduates leading software engineering, product, and AI teams in Bangladesh
              </p>
            </div>
            <button
              onClick={() => onNavigate('directory')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              Browse 75+ Alumni Mentors →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diuAlumniLeaders.map((alumni, idx) => (
              <motion.div
                key={alumni.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 rounded-3xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={alumni.avatar}
                      alt={alumni.name}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/20"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{alumni.name}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/60">
                          {alumni.batch.split(' ')[0]} {alumni.batch.split(' ')[1]}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{alumni.position}</p>
                      <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold truncate">@ {alumni.company}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 italic line-clamp-2">
                    "{alumni.quote}"
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {alumni.skills.slice(0, 2).map(skill => (
                      <span key={skill} className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => onNavigate('mentorship')}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    Request Mentorship →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* DIU Bottom Callout */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-extrabold flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Are you a DIU Graduate or Faculty Member?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Join 1,200+ verified Daffodil International University members to mentor graduating students, lead tech workshops, or post campus recruitment drives.
            </p>
          </div>
          <button
            onClick={() => onNavigate('register')}
            className="px-6 py-3 rounded-2xl bg-white text-indigo-950 font-bold text-sm hover:bg-slate-100 transition shadow-md whitespace-nowrap active:scale-95"
          >
            Claim Your DIU Profile
          </button>
        </div>

      </div>
    </section>
  );
};

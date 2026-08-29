import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      quote:
        'AlumniCollab completely transformed my career trajectory. Connecting with Tanvir Bhai (Lead Architect at bKash) gave me the exact blueprint needed for distributed backend interviews in Bangladesh, and I landed my dream engineering placement.',
      author: 'Kabir Ahmed',
      role: 'Class of 2026 • DIU CSE Student & ICPC Team Lead',
      avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=face',
      company: 'DIU CSE & bKash',
    },
    {
      id: 2,
      quote:
        'As an alumnus leading engineering teams at bKash, giving back felt disconnected before AlumniCollab. The mentorship portal allows me to review student requests, set weekend scheduling, and guide talented juniors from Daffodil Smart City directly into high-impact roles.',
      author: 'Tanvir Hasan',
      role: 'Class of 2018 • Lead Software Architect at bKash Limited',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      company: 'bKash Limited',
    },
    {
      id: 3,
      quote:
        'The Faculty of Science & Information Technology has seen unprecedented student engagement and industry placements since launching AlumniCollab. Coordinating seminars, hackathons, and research capstones with our global and local alumni network is now seamless.',
      author: 'Prof. Dr. Syed Akhter Hossain',
      role: 'Dean, Faculty of Science & Information Technology (FSIT) • DIU',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
      company: 'Daffodil International University',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="community" className="py-20 md:py-28 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-3.5 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800">
            Community Voices
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved by Students, Alumni & Faculty
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Real stories from our university members advancing their careers and giving back to the next generation.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-8 sm:p-12 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 shadow-lg">
            <Quote className="w-12 h-12 text-indigo-200 dark:text-indigo-900 mb-4" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-lg sm:text-2xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed italic">
                  "{current.quote}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-700/60">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                  />
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {current.author}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {current.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-2 justify-end mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:right-8">
              <button
                onClick={prev}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-600 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-slate-600 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

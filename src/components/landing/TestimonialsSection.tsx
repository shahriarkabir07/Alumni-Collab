import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      quote:
        'Connecting with Tanvir Bhai (Lead Architect at bKash) gave me the exact blueprint needed for distributed backend interviews in Bangladesh, and I landed my dream engineering placement.',
      author: 'Kabir Ahmed',
      role: 'DIU CSE Student & ICPC Team Lead',
      avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=face',
      affiliation: 'Class of 2026',
    },
    {
      id: 2,
      quote:
        'The mentorship portal allows me to review student requests, set flexible weekend scheduling, and guide talented juniors from Daffodil Smart City directly into high-impact engineering roles.',
      author: 'Tanvir Hasan',
      role: 'Lead Software Architect at bKash Limited',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face',
      affiliation: 'DIU Alumni \'18',
    },
    {
      id: 3,
      quote:
        'Coordinating seminars, hackathons, and research capstones with our global and local alumni network is now seamless and structured across all departments.',
      author: 'Prof. Dr. Syed Akhter Hossain',
      role: 'Dean, Faculty of Science & IT (FSIT)',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
      affiliation: 'Daffodil International University',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="community" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider text-[#EA580C] bg-orange-50 dark:bg-orange-950/80 px-3 py-1 rounded-full border border-orange-200 dark:border-orange-900/60">
            Community Voices
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved by Students & Alumni
          </h2>
        </div>

        {/* Clean Testimonial Card with Simple Transition */}
        <div className="relative rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 p-6 sm:p-10 shadow-xs">
          <Quote className="w-10 h-10 text-orange-200 dark:text-orange-900/40 mb-4" />

          <div className="min-h-[140px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 w-full"
              >
                <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  "{current.quote}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200/70 dark:border-slate-700/60">
                  <div className="flex items-center gap-3">
                    <img
                      src={current.avatar}
                      alt={current.author}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-orange-500/20"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {current.author}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {current.role}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300">
                    {current.affiliation}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:text-[#EA580C] hover:border-orange-300 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === i ? 'w-6 bg-[#EA580C]' : 'w-2 bg-slate-300 dark:bg-slate-600'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:text-[#EA580C] hover:border-orange-300 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface CTASectionProps {
  onNavigate: (view: string) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  return (
    <section className="py-20 bg-indigo-600 dark:bg-indigo-950 text-white relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
          <span>Join Over 1,700+ University Members</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
          Ready to unlock the full potential of your alumni network?
        </h2>

        <p className="text-base sm:text-xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
          Whether you want to discover your next career move, offer mentorship, or join campus gatherings, your community is waiting.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          {user ? (
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-indigo-900 bg-white hover:bg-slate-100 shadow-xl active:scale-98 transition flex items-center justify-center gap-2"
            >
              Go to Your Dashboard
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <>
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-indigo-900 bg-white hover:bg-slate-100 shadow-xl active:scale-98 transition flex items-center justify-center gap-2"
              >
                Create Free Account
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('directory')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white bg-indigo-700/80 hover:bg-indigo-700 border border-indigo-400/40 shadow-sm active:scale-98 transition flex items-center justify-center gap-2"
              >
                Browse Directory
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

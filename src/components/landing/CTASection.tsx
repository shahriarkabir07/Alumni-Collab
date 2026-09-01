import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AlumniCollabLogo } from '../common/AlumniCollabLogo';

interface CTASectionProps {
  onNavigate: (view: string) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="flex justify-center">
          <AlumniCollabLogo size="lg" textClassName="text-white" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
          Ready to Connect with Your University Network?
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
          Join over 1,700+ Daffodil International University students, alumni mentors, and faculty members today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          {user ? (
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-md active:scale-98 transition flex items-center justify-center gap-2"
            >
              <span>Go to Your Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <>
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-white bg-[#EA580C] hover:bg-[#C2410C] shadow-md shadow-orange-600/20 active:scale-98 transition flex items-center justify-center gap-2"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('directory')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 active:scale-98 transition flex items-center justify-center gap-2"
              >
                <span>Browse Directory</span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { StatsSection } from '../components/landing/StatsSection';
import { FacultyAlumniShowcase } from '../components/landing/FacultyAlumniShowcase';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { EventsPreviewSection } from '../components/landing/EventsPreviewSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { CTASection } from '../components/landing/CTASection';
import { EventItem } from '../types';

interface LandingPageProps {
  onNavigate: (view: string) => void;
  onSelectEvent?: (event: EventItem) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onSelectEvent }) => {
  return (
    <div className="w-full">
      <HeroSection onNavigate={onNavigate} />
      <StatsSection />
      <FacultyAlumniShowcase onNavigate={onNavigate} />
      <FeaturesSection onNavigate={onNavigate} />
      <HowItWorksSection />
      <EventsPreviewSection onNavigate={onNavigate} onSelectEvent={onSelectEvent} />
      <TestimonialsSection />
      <CTASection onNavigate={onNavigate} />
    </div>
  );
};

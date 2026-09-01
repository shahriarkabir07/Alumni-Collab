import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { StatsSection } from '../components/landing/StatsSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { FacultyAlumniShowcase } from '../components/landing/FacultyAlumniShowcase';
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
    <div className="w-full space-y-0">
      <HeroSection onNavigate={onNavigate} />
      <StatsSection />
      <FeaturesSection onNavigate={onNavigate} />
      <FacultyAlumniShowcase onNavigate={onNavigate} />
      <EventsPreviewSection onNavigate={onNavigate} onSelectEvent={onSelectEvent} />
      <TestimonialsSection />
      <CTASection onNavigate={onNavigate} />
    </div>
  );
};

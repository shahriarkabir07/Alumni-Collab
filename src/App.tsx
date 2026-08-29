import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';

// Components
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileViewModal } from './components/profile/ProfileViewModal';
import { MentorshipRequestModal } from './components/mentorship/MentorshipRequestModal';
import { EventDetailsModal } from './components/events/EventDetailsModal';
import { StudentAIChatbot } from './components/ai/StudentAIChatbot';

// Pages
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { MentorshipPage } from './pages/MentorshipPage';
import { EventsPage } from './pages/EventsPage';
import { DiscussionsPage } from './pages/DiscussionsPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { AdminPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';

import { ErrorBoundary } from './components/common/ErrorBoundary';

// Types
import { User, EventItem } from './types';

const MainApp: React.FC = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<string>('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Modals State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const [mentorForRequest, setMentorForRequest] = useState<User | null>(null);
  const [isMentorshipRequestOpen, setIsMentorshipRequestOpen] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isEventDetailsOpen, setIsEventDetailsOpen] = useState(false);

  // If user logs in while on landing, redirect to dashboard
  useEffect(() => {
    if (user && currentView === 'landing') {
      setCurrentView('dashboard');
    }
  }, [user]);

  // Keyboard shortcut for Cmd+K Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (view: string) => {
    if (view === 'login') {
      setAuthMode('login');
      setIsAuthOpen(true);
      return;
    }
    if (view === 'register') {
      setAuthMode('register');
      setIsAuthOpen(true);
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleSelectUser = (u: User) => {
    setSelectedUser(u);
    setIsProfileModalOpen(true);
  };

  const handleRequestMentorship = (m: User) => {
    if (!user) {
      handleOpenAuth('login');
      return;
    }
    setMentorForRequest(m);
    setIsMentorshipRequestOpen(true);
  };

  const handleSelectEvent = (ev: EventItem) => {
    setSelectedEvent(ev);
    setIsEventDetailsOpen(true);
  };

  const isLandingView = currentView === 'landing';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Landing View Mode: Full width Navbar + Hero/Features/Footer */}
      {isLandingView ? (
        <div className="flex-1 flex flex-col">
          <Navbar
            currentView={currentView}
            onNavigate={handleNavigate}
            onOpenAuth={handleOpenAuth}
            onOpenSearch={() => setIsSearchOpen(true)}
          />

          <main className="flex-1">
            <LandingPage
              onNavigate={handleNavigate}
              onSelectEvent={handleSelectEvent}
            />
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>
      ) : (
        /* Portal Mode: Authenticated / In-app layout with Sidebar + Header */
        <div className="flex-1 flex overflow-hidden">
          <Sidebar
            currentView={currentView}
            onNavigate={handleNavigate}
            mobileMenuOpen={mobileMenuOpen}
            onCloseMobileMenu={() => setMobileMenuOpen(false)}
          />

          <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
            <Header
              currentView={currentView}
              onNavigate={handleNavigate}
              onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
              onOpenSearch={() => setIsSearchOpen(true)}
              onOpenAuth={handleOpenAuth}
            />

            <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {currentView === 'dashboard' && (
                    <DashboardPage
                      onNavigate={handleNavigate}
                      onSelectEvent={handleSelectEvent}
                      onSelectUser={handleSelectUser}
                      onRequestMentorship={handleRequestMentorship}
                    />
                  )}

                  {currentView === 'directory' && (
                    <DirectoryPage
                      onSelectUser={handleSelectUser}
                      onRequestMentorship={handleRequestMentorship}
                    />
                  )}

                  {currentView === 'mentorship' && (
                    <MentorshipPage
                      onSelectUser={handleSelectUser}
                      onRequestMentorship={handleRequestMentorship}
                    />
                  )}

                  {currentView === 'events' && (
                    <EventsPage onSelectEvent={handleSelectEvent} />
                  )}

                  {currentView === 'discussions' && <DiscussionsPage />}

                  {currentView === 'announcements' && <AnnouncementsPage />}

                  {currentView === 'admin' && <AdminPage />}

                  {currentView === 'profile' && <ProfilePage />}
                </motion.div>
              </AnimatePresence>
            </main>

            <Footer onNavigate={handleNavigate} />
          </div>
        </div>
      )}

      {/* Global Modals */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={(type, _id) => {
          if (type === 'alumni' || type === 'students') {
            handleNavigate('directory');
          } else if (type === 'events') {
            handleNavigate('events');
          } else if (type === 'discussions') {
            handleNavigate('discussions');
          } else if (type === 'announcements') {
            handleNavigate('announcements');
          }
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onSuccess={() => {
          setCurrentView('dashboard');
        }}
      />

      <ProfileViewModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userToView={selectedUser}
        onRequestMentorship={handleRequestMentorship}
      />

      <MentorshipRequestModal
        isOpen={isMentorshipRequestOpen}
        onClose={() => setIsMentorshipRequestOpen(false)}
        mentor={mentorForRequest}
        onSuccess={() => {
          if (currentView === 'mentorship' || currentView === 'dashboard') {
            // refresh
          }
        }}
      />

      <EventDetailsModal
        isOpen={isEventDetailsOpen}
        onClose={() => setIsEventDetailsOpen(false)}
        event={selectedEvent}
        isRegistered={user ? user.registeredEventIds?.includes(selectedEvent?.id || '') || false : false}
        onRegisterToggle={() => {}}
      />

      {/* 24/7 DIU AI Academic & Career Student Advisor Chatbot */}
      <StudentAIChatbot onNavigate={handleNavigate} />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <SocketProvider>
              <MainApp />
            </SocketProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

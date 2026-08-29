import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  Megaphone, 
  Bell, 
  ShieldCheck, 
  User as UserIcon, 
  Settings, 
  LogOut, 
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import { UserRole } from '../../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  mobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
  mobileMenuOpen,
  onCloseMobileMenu,
  collapsed = false,
  onToggleCollapse,
}) => {
  const { user, logout } = useAuth();
  const { isConnected, unreadNotificationCount } = useSocket();

  const isMobileOpen = isOpenMobile ?? mobileMenuOpen ?? false;
  const handleCloseMobile = onCloseMobile || onCloseMobileMenu || (() => {});

  const getRoleBadgeStyle = (role?: UserRole) => {
    switch (role) {
      case 'admin':
        return 'bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400 border-rose-200/80 dark:border-rose-800/80';
      case 'teacher':
        return 'bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/80';
      case 'alumni':
        return 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border-indigo-200/80 dark:border-indigo-800/80';
      default:
        return 'bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border-blue-200/80 dark:border-blue-800/80';
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'directory', label: 'Alumni Directory', icon: Users },
    { id: 'mentorship', label: 'Mentorship Hub', icon: Sparkles },
    { id: 'events', label: 'Events & Reunions', icon: Calendar },
    { id: 'discussions', label: 'Discussion Forum', icon: MessageSquare },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationCount },
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (user?.role === 'admin') {
    navItems.splice(7, 0, { id: 'admin', label: 'Admin Suite', icon: ShieldCheck });
  }

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    handleCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 transition-all duration-200 shadow-xs">
      {/* Brand Header */}
      <div className={`flex items-center justify-between h-16 px-4 border-b border-slate-100 dark:border-slate-800/80 ${collapsed ? 'justify-center' : ''}`}>
        <div 
          onClick={() => onNavigate('dashboard')} 
          className="flex items-center gap-2.5 cursor-pointer overflow-hidden group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 flex-shrink-0 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white truncate">
                Alumni<span className="text-indigo-600 dark:text-indigo-400">Collab</span>
              </span>
              <span className="text-[9px] uppercase font-semibold tracking-wider text-slate-400">
                Collaboration Hub
              </span>
            </div>
          )}
        </div>

        {/* Mobile close button */}
        <button
          onClick={handleCloseMobile}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* User Card */}
      {!collapsed ? (
        <div className="p-3 m-3 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={user?.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
              alt={user?.name}
              className="w-10 h-10 rounded-full object-cover border border-white dark:border-slate-700 shadow-xs"
            />
            {isConnected && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"></span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {user?.name || 'Guest User'}
            </p>
            <span className={`inline-block text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border mt-0.5 ${getRoleBadgeStyle(user?.role)}`}>
              {user?.role || 'student'}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-3 flex justify-center">
          <div className="relative">
            <img
              src={user?.profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop'}
              alt=""
              className="w-8 h-8 rounded-full object-cover border border-white dark:border-slate-700 shadow-xs"
            />
            {isConnected && (
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"></span>
            )}
          </div>
        </div>
      )}

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {/* Quick AI Advisor Trigger */}
        <button
          onClick={() => {
            const btn = document.getElementById('ai-chatbot-launcher-btn');
            if (btn) {
              btn.click();
            }
            handleCloseMobile();
          }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70 hover:shadow-xs group mb-2 ${
            collapsed ? 'justify-center px-0' : ''
          }`}
          title="DIU AI Student Advisor"
        >
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 group-hover:rotate-12 transition-transform" />
          {!collapsed && <span>Ask AI Student Advisor</span>}
          {!collapsed && (
            <span className="ml-auto text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-indigo-200/60 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200">
              AI
            </span>
          )}
        </button>

        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25 font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
              } ${collapsed ? 'justify-center px-0' : ''}`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400'}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && Boolean(item.badge && item.badge > 0) && (
                <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500 text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 space-y-1">
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className={`hidden lg:flex w-full items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition ${
              collapsed ? 'justify-center px-0' : ''
            }`}
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            {!collapsed && <span>Collapse Menu</span>}
          </button>
        )}

        {/* Sign Out */}
        <button
          onClick={() => {
            logout();
            onNavigate('landing');
          }}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition ${
            collapsed ? 'justify-center px-0' : ''
          }`}
          title={collapsed ? 'Sign Out' : undefined}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className={`hidden lg:block h-screen sticky top-0 transition-all duration-200 z-30 ${collapsed ? 'w-20' : 'w-64'}`}>
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={handleCloseMobile}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-full shadow-xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

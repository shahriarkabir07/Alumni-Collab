import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';
import { useToast } from './ToastContext';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: any) => Promise<boolean>;
  logout: () => void;
  switchDemoUser: (role: UserRole) => Promise<void>;
  updateCurrentUserProfile: (profileData: any) => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('alumnicollab_token'));
  const [loading, setLoading] = useState<boolean>(true);
  const { success, error } = useToast();

  const refreshUser = useCallback(async () => {
    const currentToken = localStorage.getItem('alumnicollab_token');
    if (!currentToken) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const data = await api.auth.me();
      setUser(data.user);
    } catch (err) {
      console.warn('Session verification failed, logging out');
      localStorage.removeItem('alumnicollab_token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const data = await api.auth.login({ email, password });
      localStorage.setItem('alumnicollab_token', data.token);
      setToken(data.token);
      setUser(data.user);
      success(`Welcome back, ${data.user.name}!`, 'Login Successful');
      return true;
    } catch (err: any) {
      error(err.message || 'Login failed. Please check your credentials.', 'Authentication Error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const data = await api.auth.register(userData);
      localStorage.setItem('alumnicollab_token', data.token);
      setToken(data.token);
      setUser(data.user);
      success(`Account created! Welcome to AlumniCollab, ${data.user.name}.`, 'Registration Complete');
      return true;
    } catch (err: any) {
      error(err.message || 'Failed to create account.', 'Registration Error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('alumnicollab_token');
    setToken(null);
    setUser(null);
    success('You have been logged out successfully.', 'Logged Out');
  };

  const switchDemoUser = async (role: UserRole) => {
    const demoEmails: Record<UserRole, string> = {
      student: 'student@university.edu',
      alumni: 'alumni@university.edu',
      teacher: 'teacher@university.edu',
      admin: 'admin@university.edu',
    };
    const targetEmail = demoEmails[role];
    await login(targetEmail, 'password123');
  };

  const updateCurrentUserProfile = async (profileData: any): Promise<boolean> => {
    if (!user) return false;
    try {
      const res = await api.users.updateProfile(user.id, profileData);
      setUser(res.user);
      success('Your profile changes have been saved!', 'Profile Updated');
      return true;
    } catch (err: any) {
      error(err.message || 'Failed to update profile.', 'Error');
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        switchDemoUser,
        updateCurrentUserProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

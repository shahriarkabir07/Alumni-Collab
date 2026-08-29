import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import { NotificationItem } from '../types';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  onlineUserIds: string[];
  isUserOnline: (userId: string) => boolean;
  unreadNotificationCount: number;
  setUnreadNotificationCount: React.Dispatch<React.SetStateAction<number>>;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { info, success } = useToast();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize socket client (same origin in dev & prod)
    const newSocket = io({
      autoConnect: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    newSocket.on('user:online', (data: { userId: string; onlineUsers: string[] }) => {
      if (data?.onlineUsers) {
        setOnlineUserIds(data.onlineUsers);
      }
    });

    newSocket.on('user:offline', (data: { userId: string; onlineUsers: string[] }) => {
      if (data?.onlineUsers) {
        setOnlineUserIds(data.onlineUsers);
      }
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  // When current user changes or connects, identify user
  useEffect(() => {
    if (socket && user) {
      socket.emit('user:join', user.id);
    }
  }, [socket, user]);

  // Real-time Notification Listener
  useEffect(() => {
    if (!socket || !user) return;

    const handleNotification = (notif: NotificationItem) => {
      setUnreadNotificationCount(prev => prev + 1);
      if (notif.type === 'mentorship_accepted') {
        success(notif.message, notif.title);
      } else {
        info(notif.message, notif.title);
      }
    };

    socket.on('notification:new', handleNotification);

    return () => {
      socket.off('notification:new', handleNotification);
    };
  }, [socket, user, info, success]);

  const isUserOnline = (userId: string): boolean => {
    return onlineUserIds.includes(userId);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        onlineUserIds,
        isUserOnline,
        unreadNotificationCount,
        setUnreadNotificationCount,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

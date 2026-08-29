import { Server as SocketIOServer, Socket } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { store } from '../data/store.js';
import { NotificationItem, DiscussionPostItem, DiscussionComment, MentorshipRequestItem } from '../types.js';

let io: SocketIOServer | null = null;
const onlineUsers = new Map<string, string>(); // userId -> socketId

export function initSocketIO(httpServer: HTTPServer) {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket: Socket) => {
    // Client identification
    socket.on('user:join', (userId: string) => {
      if (userId) {
        onlineUsers.set(userId, socket.id);
        socket.join(`user_${userId}`);
        // Broadcast user online to everyone
        io?.emit('user:online', { userId, onlineUsers: Array.from(onlineUsers.keys()) });
      }
    });

    // Client leaving or disconnecting
    socket.on('disconnect', () => {
      let disconnectedUserId: string | null = null;
      for (const [uid, sid] of onlineUsers.entries()) {
        if (sid === socket.id) {
          disconnectedUserId = uid;
          onlineUsers.delete(uid);
          break;
        }
      }
      if (disconnectedUserId) {
        io?.emit('user:offline', { userId: disconnectedUserId, onlineUsers: Array.from(onlineUsers.keys()) });
      }
    });
  });

  return io;
}

export function getIO(): SocketIOServer | null {
  return io;
}

export function isUserOnline(userId: string): boolean {
  return onlineUsers.has(userId);
}

export function getOnlineUserIds(): string[] {
  return Array.from(onlineUsers.keys());
}

// Helper methods to emit real-time events to connected clients
export function emitNotification(userId: string, notification: NotificationItem) {
  if (io) {
    io.to(`user_${userId}`).emit('notification:new', notification);
  }
}

export function emitNewPost(post: DiscussionPostItem) {
  if (io) {
    io.emit('post:new', post);
  }
}

export function emitPostLiked(data: { postId: string; likesCount: number; userId: string; liked: boolean }) {
  if (io) {
    io.emit('post:liked', data);
  }
}

export function emitNewComment(data: { postId: string; comment: DiscussionComment; commentsCount: number }) {
  if (io) {
    io.emit('comment:new', data);
  }
}

export function emitCommentDeleted(data: { postId: string; commentId: string; commentsCount: number }) {
  if (io) {
    io.emit('comment:deleted', data);
  }
}

export function emitMentorshipRequest(mentorId: string, request: MentorshipRequestItem) {
  if (io) {
    io.to(`user_${mentorId}`).emit('mentorship:request', request);
  }
}

export function emitMentorshipAccepted(studentId: string, request: MentorshipRequestItem) {
  if (io) {
    io.to(`user_${studentId}`).emit('mentorship:accepted', request);
  }
}

export function emitEventRegistered(data: { eventId: string; registeredCount: number; userId: string }) {
  if (io) {
    io.emit('event:registered', data);
  }
}

export function emitNewAnnouncement(announcement: any) {
  if (io) {
    io.emit('announcement:new', announcement);
  }
}

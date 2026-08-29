import { 
  User, 
  EventItem, 
  AnnouncementItem, 
  MentorshipRequestItem, 
  DiscussionPostItem, 
  NotificationItem, 
  AdminStats, 
  SearchResults 
} from '../types';

const API_BASE = '/api';

function getHeaders(): HeadersInit {
  const token = localStorage.getItem('alumnicollab_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data as T;
}

export const api = {
  // ================= AUTH =================
  auth: {
    login: (credentials: { email: string; password: string }) =>
      request<{ message: string; user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
    register: (userData: any) =>
      request<{ message: string; user: User; token: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      }),
    me: () => request<{ user: User }>('/auth/me'),
  },

  // ================= USERS & PROFILES =================
  users: {
    getAll: (params?: { role?: string; search?: string; status?: string; department?: string; availableForMentorship?: boolean; mentorOnly?: boolean; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.role) query.append('role', params.role);
      if (params?.search) query.append('search', params.search);
      if (params?.status) query.append('status', params.status);
      if (params?.department) query.append('department', params.department);
      if (params?.availableForMentorship !== undefined) query.append('availableForMentorship', String(params.availableForMentorship));
      if (params?.mentorOnly) query.append('availableForMentorship', 'true');
      return request<{ users: User[] }>(`/users?${query.toString()}`);
    },
    getMentors: (params?: { expertise?: string; department?: string; search?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.expertise) query.append('expertise', params.expertise);
      if (params?.department) query.append('department', params.department);
      if (params?.search) query.append('search', params.search);
      return request<{ mentors: User[] }>(`/mentors?${query.toString()}`);
    },
    getById: (id: string) => request<{ user: User }>(`/users/${id}`),
    updateProfile: (id: string, data: any) =>
      request<{ message: string; user: User; profile: any }>(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    changePassword: (passwords: { currentPassword: string; newPassword: string }) =>
      request<{ message: string }>('/users/change-password', {
        method: 'POST',
        body: JSON.stringify(passwords),
      }),
    adminUpdate: (id: string, updates: any) =>
      request<{ message: string; user: User }>(`/admin/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      }),
    adminDelete: (id: string) =>
      request<{ message: string }>(`/admin/users/${id}`, {
        method: 'DELETE',
      }),
  },

  // ================= EVENTS =================
  events: {
    getAll: (params?: { category?: string; search?: string; status?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      if (params?.status) query.append('status', params.status);
      return request<{ events: EventItem[]; registeredEventIds: string[] }>(`/events?${query.toString()}`);
    },
    getById: (id: string) => request<{ event: EventItem; isRegistered: boolean }>(`/events/${id}`),
    create: (data: Partial<EventItem>) =>
      request<{ message: string; event: EventItem }>('/events', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<EventItem>) =>
      request<{ message: string; event: EventItem }>(`/events/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ message: string }>(`/events/${id}`, {
        method: 'DELETE',
      }),
    register: (id: string) =>
      request<{ message: string; event: EventItem; isRegistered: boolean }>(`/events/${id}/register`, {
        method: 'POST',
      }),
    unregister: (id: string) =>
      request<{ message: string; event: EventItem; isRegistered: boolean }>(`/events/${id}/register`, {
        method: 'DELETE',
      }),
    cancelRegistration: (id: string) =>
      request<{ message: string; event: EventItem; isRegistered: boolean }>(`/events/${id}/register`, {
        method: 'DELETE',
      }),
    getParticipants: (id: string) =>
      request<{ participants: User[] }>(`/events/${id}/participants`),
  },

  // ================= ANNOUNCEMENTS =================
  announcements: {
    getAll: (params?: { category?: string; search?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      return request<{ announcements: AnnouncementItem[] }>(`/announcements?${query.toString()}`);
    },
    getById: (id: string) => request<{ announcement: AnnouncementItem }>(`/announcements/${id}`),
    create: (data: Partial<AnnouncementItem>) =>
      request<{ message: string; announcement: AnnouncementItem }>('/announcements', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<AnnouncementItem>) =>
      request<{ message: string; announcement: AnnouncementItem }>(`/announcements/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ message: string }>(`/announcements/${id}`, {
        method: 'DELETE',
      }),
  },

  // ================= MENTORSHIP =================
  mentorship: {
    getMentors: (params?: { expertise?: string; department?: string; search?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.expertise) query.append('expertise', params.expertise);
      if (params?.department) query.append('department', params.department);
      if (params?.search) query.append('search', params.search);
      return request<{ mentors: User[] }>(`/mentors?${query.toString()}`);
    },
    getRequests: () => request<{ requests: MentorshipRequestItem[] }>('/mentorship/requests'),
    getMyRequests: () => request<{ requests: MentorshipRequestItem[] }>('/mentorship/requests'),
    sendRequest: (data: { mentorId: string; topic: string; message: string; preferredSchedule?: string }) =>
      request<{ message: string; request: MentorshipRequestItem }>('/mentorship/request', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    updateStatus: (id: string, data: { status: string; feedback?: string }) =>
      request<{ message: string; request: MentorshipRequestItem }>(`/mentorship/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  },

  // ================= DISCUSSION FORUM =================
  posts: {
    getAll: (params?: { category?: string; search?: string; tag?: string; limit?: number }) => {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      if (params?.tag) query.append('tag', params.tag);
      return request<{ posts: DiscussionPostItem[] }>(`/posts?${query.toString()}`);
    },
    getById: (id: string) => request<{ post: DiscussionPostItem }>(`/posts/${id}`),
    create: (data: { title: string; content: string; category?: string; tags?: string[] | string }) =>
      request<{ message: string; post: DiscussionPostItem }>('/posts', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<DiscussionPostItem>) =>
      request<{ message: string; post: DiscussionPostItem }>(`/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ message: string }>(`/posts/${id}`, {
        method: 'DELETE',
      }),
    toggleLike: (id: string) =>
      request<{ liked: boolean; likesCount: number; post: DiscussionPostItem }>(`/posts/${id}/like`, {
        method: 'POST',
      }),
    addComment: (id: string, content: string) =>
      request<{ message: string; comment: any; post: DiscussionPostItem }>(`/posts/${id}/comments`, {
        method: 'POST',
        body: JSON.stringify({ content }),
      }),
    deleteComment: (id: string, commentId: string) =>
      request<{ message: string; post: DiscussionPostItem }>(`/posts/${id}/comments/${commentId}`, {
        method: 'DELETE',
      }),
  },

  // ================= NOTIFICATIONS =================
  notifications: {
    getAll: () => request<{ notifications: NotificationItem[]; unreadCount: number }>('/notifications'),
    markAsRead: (id: string) =>
      request<{ message: string; notification: NotificationItem }>(`/notifications/${id}/read`, {
        method: 'PUT',
      }),
    markAllAsRead: () => request<{ message: string }>('/notifications/read-all', { method: 'PUT' }),
    delete: (id: string) => request<{ message: string }>(`/notifications/${id}`, { method: 'DELETE' }),
  },

  // ================= ADMIN & SEARCH =================
  admin: {
    getStats: () => request<{ stats: AdminStats }>('/admin/stats'),
    updateUserRole: (id: string, role: string) =>
      request<{ message: string; user: User }>(`/admin/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ role }),
      }),
    deleteUser: (id: string) =>
      request<{ message: string }>(`/admin/users/${id}`, {
        method: 'DELETE',
      }),
  },
  search: {
    global: (q: string) => request<{ results: SearchResults }>(`/search?q=${encodeURIComponent(q)}`),
  },

  // ================= AI STUDENT ADVISOR =================
  ai: {
    chat: (data: {
      message: string;
      history?: Array<{ role: 'user' | 'model'; text: string }>;
      topic?: string;
      studentContext?: {
        department?: string;
        semester?: string;
        goal?: string;
      };
    }) =>
      request<{
        reply: string;
        timestamp: string;
        source: string;
        suggestedActions?: string[];
      }>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },
};

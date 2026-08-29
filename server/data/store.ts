import { 
  User, 
  Profile, 
  EventItem, 
  EventRegistration, 
  AnnouncementItem, 
  MentorshipRequestItem, 
  DiscussionPostItem, 
  DiscussionComment, 
  NotificationItem 
} from '../types.js';
import { 
  initialUsers, 
  initialEvents, 
  initialAnnouncements, 
  initialMentorshipRequests, 
  initialPosts, 
  initialNotifications 
} from './seedData.js';
import { getUniquePortraitForUser } from './avatarHelper.js';

class DataStore {
  private users: Map<string, User> = new Map();
  private events: Map<string, EventItem> = new Map();
  private eventRegistrations: Map<string, EventRegistration> = new Map();
  private announcements: Map<string, AnnouncementItem> = new Map();
  private mentorshipRequests: Map<string, MentorshipRequestItem> = new Map();
  private posts: Map<string, DiscussionPostItem> = new Map();
  private notifications: Map<string, NotificationItem> = new Map();

  constructor() {
    this.seed();
  }

  private seed() {
    // Seed users
    for (const u of initialUsers) {
      this.users.set(u.id, JSON.parse(JSON.stringify(u)));
    }

    // Seed events
    for (const e of initialEvents) {
      this.events.set(e.id, JSON.parse(JSON.stringify(e)));
      // Seed registrations
      if (e.registeredUserIds) {
        for (const uid of e.registeredUserIds) {
          const regId = `reg_${e.id}_${uid}`;
          this.eventRegistrations.set(regId, {
            id: regId,
            eventId: e.id,
            userId: uid,
            status: 'registered',
            registeredAt: new Date().toISOString()
          });
        }
      }
    }

    // Seed announcements
    for (const a of initialAnnouncements) {
      this.announcements.set(a.id, JSON.parse(JSON.stringify(a)));
    }

    // Seed mentorship requests
    for (const m of initialMentorshipRequests) {
      this.mentorshipRequests.set(m.id, JSON.parse(JSON.stringify(m)));
    }

    // Seed posts
    for (const p of initialPosts) {
      this.posts.set(p.id, JSON.parse(JSON.stringify(p)));
    }

    // Seed notifications
    for (const n of initialNotifications) {
      this.notifications.set(n.id, JSON.parse(JSON.stringify(n)));
    }
  }

  // ==================== USERS & PROFILES ====================
  public getAllUsers(filter?: { role?: string; search?: string; status?: string; department?: string; availableForMentorship?: boolean }): User[] {
    let result = Array.from(this.users.values());
    if (filter) {
      if (filter.role) {
        result = result.filter(u => u.role === filter.role);
      }
      if (filter.status) {
        result = result.filter(u => u.status === filter.status);
      }
      if (filter.department) {
        result = result.filter(u => u.profile?.department.toLowerCase().includes(filter.department!.toLowerCase()));
      }
      if (filter.availableForMentorship !== undefined) {
        result = result.filter(u => u.profile?.availableForMentorship === filter.availableForMentorship);
      }
      if (filter.search) {
        const query = filter.search.toLowerCase();
        result = result.filter(u => 
          u.name.toLowerCase().includes(query) || 
          u.email.toLowerCase().includes(query) ||
          u.profile?.headline?.toLowerCase().includes(query) ||
          u.profile?.company?.toLowerCase().includes(query) ||
          u.profile?.skills?.some(s => s.toLowerCase().includes(query)) ||
          u.profile?.department?.toLowerCase().includes(query)
        );
      }
    }
    // Return sanitized users (without passwords)
    return result.map(u => this.sanitizeUser(u));
  }

  public getUserById(id: string, includePassword = false): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;
    return includePassword ? user : this.sanitizeUser(user);
  }

  public getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public createUser(user: User): User {
    this.users.set(user.id, user);
    return this.sanitizeUser(user);
  }

  public updateUser(id: string, updates: Partial<User>): User | undefined {
    const existing = this.users.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.users.set(id, updated);
    return this.sanitizeUser(updated);
  }

  public updateProfile(userId: string, profileUpdates: Partial<Profile>): Profile | undefined {
    const user = this.users.get(userId);
    if (!user) return undefined;
    const currentProfile = user.profile || {
      userId,
      department: 'Computer Science',
      avatar: getUniquePortraitForUser(user.name, user.role, userId),
      bio: '',
      skills: [],
      availableForMentorship: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    user.profile = {
      ...currentProfile,
      ...profileUpdates,
      updatedAt: new Date().toISOString()
    };
    user.updatedAt = new Date().toISOString();
    this.users.set(userId, user);
    return user.profile;
  }

  public deleteUser(id: string): boolean {
    return this.users.delete(id);
  }

  private sanitizeUser(user: User): User {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...safeUser } = user;
    return safeUser as User;
  }

  // ==================== EVENTS ====================
  public getAllEvents(filter?: { category?: string; search?: string; status?: string }): EventItem[] {
    let list = Array.from(this.events.values());
    if (filter) {
      if (filter.category && filter.category !== 'All') {
        list = list.filter(e => e.category.toLowerCase().includes(filter.category!.toLowerCase()));
      }
      if (filter.status) {
        list = list.filter(e => e.status === filter.status);
      }
      if (filter.search) {
        const query = filter.search.toLowerCase();
        list = list.filter(e => 
          e.title.toLowerCase().includes(query) || 
          e.description.toLowerCase().includes(query) ||
          e.location.toLowerCase().includes(query) ||
          e.tags?.some(t => t.toLowerCase().includes(query))
        );
      }
    }
    // Sort by date ascending
    return list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  public getEventById(id: string): EventItem | undefined {
    return this.events.get(id);
  }

  public createEvent(event: EventItem): EventItem {
    this.events.set(event.id, event);
    return event;
  }

  public updateEvent(id: string, updates: Partial<EventItem>): EventItem | undefined {
    const existing = this.events.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.events.set(id, updated);
    return updated;
  }

  public deleteEvent(id: string): boolean {
    // Also remove registrations
    for (const [regId, reg] of this.eventRegistrations.entries()) {
      if (reg.eventId === id) {
        this.eventRegistrations.delete(regId);
      }
    }
    return this.events.delete(id);
  }

  // Event Registrations
  public registerUserForEvent(eventId: string, userId: string): { success: boolean; message: string; event?: EventItem } {
    const event = this.events.get(eventId);
    if (!event) return { success: false, message: 'Event not found' };

    const regId = `reg_${eventId}_${userId}`;
    if (this.eventRegistrations.has(regId)) {
      return { success: false, message: 'You are already registered for this event' };
    }

    if (event.registeredCount >= event.capacity) {
      return { success: false, message: 'Event has reached maximum capacity' };
    }

    this.eventRegistrations.set(regId, {
      id: regId,
      eventId,
      userId,
      status: 'registered',
      registeredAt: new Date().toISOString()
    });

    if (!event.registeredUserIds) {
      event.registeredUserIds = [];
    }
    event.registeredUserIds.push(userId);
    event.registeredCount = event.registeredUserIds.length;
    this.events.set(eventId, event);

    return { success: true, message: 'Successfully registered for event', event };
  }

  public unregisterUserFromEvent(eventId: string, userId: string): { success: boolean; message: string; event?: EventItem } {
    const event = this.events.get(eventId);
    if (!event) return { success: false, message: 'Event not found' };

    const regId = `reg_${eventId}_${userId}`;
    if (!this.eventRegistrations.has(regId)) {
      return { success: false, message: 'You are not registered for this event' };
    }

    this.eventRegistrations.delete(regId);

    if (event.registeredUserIds) {
      event.registeredUserIds = event.registeredUserIds.filter(id => id !== userId);
      event.registeredCount = event.registeredUserIds.length;
      this.events.set(eventId, event);
    }

    return { success: true, message: 'Successfully cancelled registration', event };
  }

  public getUserRegisteredEventIds(userId: string): string[] {
    const ids: string[] = [];
    for (const reg of this.eventRegistrations.values()) {
      if (reg.userId === userId && reg.status === 'registered') {
        ids.push(reg.eventId);
      }
    }
    return ids;
  }

  public getEventParticipants(eventId: string): User[] {
    const participants: User[] = [];
    for (const reg of this.eventRegistrations.values()) {
      if (reg.eventId === eventId && reg.status === 'registered') {
        const user = this.getUserById(reg.userId);
        if (user) participants.push(user);
      }
    }
    return participants;
  }

  // ==================== ANNOUNCEMENTS ====================
  public getAllAnnouncements(filter?: { category?: string; search?: string }): AnnouncementItem[] {
    let list = Array.from(this.announcements.values());
    if (filter) {
      if (filter.category && filter.category !== 'All') {
        list = list.filter(a => a.category.toLowerCase() === filter.category!.toLowerCase());
      }
      if (filter.search) {
        const query = filter.search.toLowerCase();
        list = list.filter(a => 
          a.title.toLowerCase().includes(query) || 
          a.content.toLowerCase().includes(query) ||
          a.authorName.toLowerCase().includes(query)
        );
      }
    }
    // Pinned first, then by date descending
    return list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  public getAnnouncementById(id: string): AnnouncementItem | undefined {
    return this.announcements.get(id);
  }

  public createAnnouncement(item: AnnouncementItem): AnnouncementItem {
    this.announcements.set(item.id, item);
    return item;
  }

  public updateAnnouncement(id: string, updates: Partial<AnnouncementItem>): AnnouncementItem | undefined {
    const existing = this.announcements.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.announcements.set(id, updated);
    return updated;
  }

  public deleteAnnouncement(id: string): boolean {
    return this.announcements.delete(id);
  }

  // ==================== MENTORSHIP ====================
  public getMentors(filter?: { expertise?: string; department?: string; search?: string }): User[] {
    let mentors = Array.from(this.users.values()).filter(u => 
      (u.role === 'alumni' || u.role === 'teacher') && 
      u.profile?.availableForMentorship === true &&
      u.status === 'active'
    );

    if (filter) {
      if (filter.department && filter.department !== 'All') {
        mentors = mentors.filter(m => m.profile?.department.toLowerCase().includes(filter.department!.toLowerCase()));
      }
      if (filter.expertise && filter.expertise !== 'All') {
        mentors = mentors.filter(m => 
          m.profile?.skills.some(s => s.toLowerCase().includes(filter.expertise!.toLowerCase())) ||
          m.profile?.mentorshipTopics?.some(t => t.toLowerCase().includes(filter.expertise!.toLowerCase()))
        );
      }
      if (filter.search) {
        const query = filter.search.toLowerCase();
        mentors = mentors.filter(m => 
          m.name.toLowerCase().includes(query) ||
          m.profile?.headline?.toLowerCase().includes(query) ||
          m.profile?.company?.toLowerCase().includes(query) ||
          m.profile?.skills.some(s => s.toLowerCase().includes(query)) ||
          m.profile?.department.toLowerCase().includes(query)
        );
      }
    }
    return mentors.map(m => this.sanitizeUser(m));
  }

  public getMentorshipRequests(userId: string, role?: string): MentorshipRequestItem[] {
    const list: MentorshipRequestItem[] = [];
    for (const req of this.mentorshipRequests.values()) {
      if (role === 'student' && req.studentId === userId) {
        list.push(this.populateMentorshipRequest(req));
      } else if ((role === 'alumni' || role === 'teacher') && req.mentorId === userId) {
        list.push(this.populateMentorshipRequest(req));
      } else if (role === 'admin' || (!role && (req.studentId === userId || req.mentorId === userId))) {
        list.push(this.populateMentorshipRequest(req));
      }
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public createMentorshipRequest(item: MentorshipRequestItem): MentorshipRequestItem {
    this.mentorshipRequests.set(item.id, item);
    return this.populateMentorshipRequest(item);
  }

  public updateMentorshipRequest(id: string, updates: Partial<MentorshipRequestItem>): MentorshipRequestItem | undefined {
    const existing = this.mentorshipRequests.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.mentorshipRequests.set(id, updated);
    return this.populateMentorshipRequest(updated);
  }

  private populateMentorshipRequest(req: MentorshipRequestItem): MentorshipRequestItem {
    const student = this.getUserById(req.studentId);
    const mentor = this.getUserById(req.mentorId);
    return {
      ...req,
      student,
      mentor
    };
  }

  // ==================== DISCUSSION FORUM ====================
  public getAllPosts(filter?: { category?: string; search?: string; tag?: string }): DiscussionPostItem[] {
    let list = Array.from(this.posts.values());
    if (filter) {
      if (filter.category && filter.category !== 'All') {
        list = list.filter(p => p.category.toLowerCase() === filter.category!.toLowerCase());
      }
      if (filter.tag) {
        list = list.filter(p => p.tags.some(t => t.toLowerCase() === filter.tag!.toLowerCase()));
      }
      if (filter.search) {
        const query = filter.search.toLowerCase();
        list = list.filter(p => 
          p.title.toLowerCase().includes(query) || 
          p.content.toLowerCase().includes(query) ||
          p.authorName.toLowerCase().includes(query) ||
          p.tags.some(t => t.toLowerCase().includes(query))
        );
      }
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getPostById(id: string): DiscussionPostItem | undefined {
    return this.posts.get(id);
  }

  public createPost(post: DiscussionPostItem): DiscussionPostItem {
    this.posts.set(post.id, post);
    return post;
  }

  public updatePost(id: string, updates: Partial<DiscussionPostItem>): DiscussionPostItem | undefined {
    const existing = this.posts.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    this.posts.set(id, updated);
    return updated;
  }

  public deletePost(id: string): boolean {
    return this.posts.delete(id);
  }

  public togglePostLike(postId: string, userId: string): { post?: DiscussionPostItem; liked: boolean } {
    const post = this.posts.get(postId);
    if (!post) return { liked: false };

    let liked = false;
    if (post.likedUserIds.includes(userId)) {
      post.likedUserIds = post.likedUserIds.filter(id => id !== userId);
      post.likesCount = post.likedUserIds.length;
      liked = false;
    } else {
      post.likedUserIds.push(userId);
      post.likesCount = post.likedUserIds.length;
      liked = true;
    }
    this.posts.set(postId, post);
    return { post, liked };
  }

  public addComment(postId: string, comment: DiscussionComment): DiscussionPostItem | undefined {
    const post = this.posts.get(postId);
    if (!post) return undefined;

    if (!post.comments) {
      post.comments = [];
    }
    post.comments.push(comment);
    post.commentsCount = post.comments.length;
    post.updatedAt = new Date().toISOString();
    this.posts.set(postId, post);
    return post;
  }

  public deleteComment(postId: string, commentId: string): DiscussionPostItem | undefined {
    const post = this.posts.get(postId);
    if (!post || !post.comments) return undefined;

    post.comments = post.comments.filter(c => c.id !== commentId);
    post.commentsCount = post.comments.length;
    this.posts.set(postId, post);
    return post;
  }

  // ==================== NOTIFICATIONS ====================
  public getNotificationsByUserId(userId: string): NotificationItem[] {
    const list: NotificationItem[] = [];
    for (const n of this.notifications.values()) {
      if (n.userId === userId) {
        list.push(n);
      }
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public createNotification(item: NotificationItem): NotificationItem {
    this.notifications.set(item.id, item);
    return item;
  }

  public markNotificationAsRead(id: string, userId: string): NotificationItem | undefined {
    const notif = this.notifications.get(id);
    if (!notif || notif.userId !== userId) return undefined;
    notif.isRead = true;
    this.notifications.set(id, notif);
    return notif;
  }

  public markAllNotificationsAsRead(userId: string): boolean {
    for (const [id, notif] of this.notifications.entries()) {
      if (notif.userId === userId) {
        notif.isRead = true;
        this.notifications.set(id, notif);
      }
    }
    return true;
  }

  public deleteNotification(id: string, userId: string): boolean {
    const notif = this.notifications.get(id);
    if (!notif || notif.userId !== userId) return false;
    return this.notifications.delete(id);
  }

  // ==================== ADMIN & ANALYTICS ====================
  public getAdminStats() {
    const allUsers = Array.from(this.users.values());
    const students = allUsers.filter(u => u.role === 'student');
    const alumni = allUsers.filter(u => u.role === 'alumni');
    const teachers = allUsers.filter(u => u.role === 'teacher');
    const mentors = allUsers.filter(u => (u.role === 'alumni' || u.role === 'teacher') && u.profile?.availableForMentorship);
    const events = Array.from(this.events.values());
    const posts = Array.from(this.posts.values());
    const announcements = Array.from(this.announcements.values());
    const requests = Array.from(this.mentorshipRequests.values());

    const mentorshipStats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'Pending').length,
      accepted: requests.filter(r => r.status === 'Accepted').length,
      rejected: requests.filter(r => r.status === 'Rejected').length,
      completed: requests.filter(r => r.status === 'Completed').length,
    };

    let totalComments = 0;
    let totalLikes = 0;
    for (const p of posts) {
      totalComments += p.commentsCount;
      totalLikes += p.likesCount;
    }

    return {
      overview: {
        totalUsers: allUsers.length,
        studentsCount: students.length,
        alumniCount: alumni.length,
        teachersCount: teachers.length,
        mentorsCount: mentors.length,
        eventsCount: events.length,
        announcementsCount: announcements.length,
        postsCount: posts.length,
        totalComments,
        totalLikes,
      },
      mentorship: mentorshipStats,
      recentUsers: allUsers.slice(-6).map(u => this.sanitizeUser(u)),
      departmentDistribution: [
        { name: 'Computer Science', count: allUsers.filter(u => u.profile?.department.includes('Computer Science')).length },
        { name: 'Data Science & AI', count: allUsers.filter(u => u.profile?.department.includes('Data Science')).length },
        { name: 'Business & Finance', count: allUsers.filter(u => u.profile?.department.includes('Business') || u.profile?.department.includes('Finance')).length },
        { name: 'Electrical & Hardware', count: allUsers.filter(u => u.profile?.department.includes('Electrical')).length },
        { name: 'Design & UI/UX', count: allUsers.filter(u => u.profile?.department.includes('Design') || u.profile?.department.includes('Human')).length },
        { name: 'Cybersecurity', count: allUsers.filter(u => u.profile?.department.includes('Cybersecurity')).length },
      ]
    };
  }

  // ==================== GLOBAL SEARCH ====================
  public globalSearch(query: string) {
    if (!query || query.trim().length < 2) {
      return { alumni: [], students: [], events: [], announcements: [], posts: [] };
    }
    const q = query.toLowerCase().trim();

    const users = Array.from(this.users.values());
    const alumni = users.filter(u => u.role === 'alumni' && (
      u.name.toLowerCase().includes(q) ||
      u.profile?.headline?.toLowerCase().includes(q) ||
      u.profile?.company?.toLowerCase().includes(q) ||
      u.profile?.skills?.some(s => s.toLowerCase().includes(q))
    )).slice(0, 5).map(u => this.sanitizeUser(u));

    const students = users.filter(u => u.role === 'student' && (
      u.name.toLowerCase().includes(q) ||
      u.profile?.department?.toLowerCase().includes(q) ||
      u.profile?.skills?.some(s => s.toLowerCase().includes(q))
    )).slice(0, 5).map(u => this.sanitizeUser(u));

    const events = Array.from(this.events.values()).filter(e => 
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    ).slice(0, 5);

    const announcements = Array.from(this.announcements.values()).filter(a => 
      a.title.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    ).slice(0, 5);

    const posts = Array.from(this.posts.values()).filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.content.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    ).slice(0, 5);

    return { alumni, students, events, announcements, posts };
  }
}

export const store = new DataStore();

export type UserRole = 'student' | 'alumni' | 'teacher' | 'admin';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Profile {
  userId: string;
  studentId?: string;
  department: string;
  graduationYear?: number;
  avatar: string;
  headline?: string;
  bio: string;
  currentPosition?: string;
  company?: string;
  industry?: string;
  location?: string;
  skills: string[];
  interests?: string[];
  experience?: ExperienceItem[];
  courses?: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  phone?: string;
  availableForMentorship: boolean;
  mentorshipTopics?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  registeredEventIds?: string[];
  createdAt: string;
  updatedAt: string;
  profile?: Profile;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  location: string;
  organizerId: string;
  organizerName: string;
  capacity: number;
  registeredCount: number;
  image: string;
  tags: string[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  registeredUserIds?: string[];
}

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  category: 'Academic' | 'Career' | 'Campus' | 'Important' | 'Events' | 'General';
  authorId: string;
  authorName: string;
  authorRole: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export type MentorshipStatus = 'Pending' | 'Accepted' | 'Rejected' | 'Completed';

export interface MentorshipRequestItem {
  id: string;
  studentId: string;
  mentorId: string;
  topic: string;
  message: string;
  preferredSchedule?: string;
  status: MentorshipStatus;
  feedback?: string;
  createdAt: string;
  updatedAt: string;
  student?: User;
  mentor?: User;
}

export interface DiscussionComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiscussionPostItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  authorDepartment?: string;
  title: string;
  content: string;
  category: 'Career' | 'Technology' | 'Study' | 'University Life' | 'Networking' | 'General';
  tags: string[];
  likesCount: number;
  likedUserIds: string[];
  commentsCount: number;
  comments?: DiscussionComment[];
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  senderId?: string;
  senderName?: string;
  senderAvatar?: string;
  type: 'mentorship_request' | 'mentorship_accepted' | 'mentorship_rejected' | 'event_registered' | 'announcement' | 'post_comment' | 'post_like' | 'system';
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export interface AdminStats {
  overview: {
    totalUsers: number;
    studentsCount: number;
    alumniCount: number;
    teachersCount: number;
    mentorsCount: number;
    eventsCount: number;
    announcementsCount: number;
    postsCount: number;
    totalComments: number;
    totalLikes: number;
  };
  mentorship: {
    total: number;
    pending: number;
    accepted: number;
    rejected: number;
    completed: number;
  };
  recentUsers: User[];
  departmentDistribution: { name: string; count: number }[];
}

export interface SearchResults {
  alumni: User[];
  students: User[];
  events: EventItem[];
  announcements: AnnouncementItem[];
  posts: DiscussionPostItem[];
}

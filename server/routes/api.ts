import { Router } from 'express';
import { authenticateToken, optionalAuth, requireRole } from '../middleware/auth.js';
import * as authController from '../controllers/authController.js';
import * as userController from '../controllers/userController.js';
import * as eventController from '../controllers/eventController.js';
import * as announcementController from '../controllers/announcementController.js';
import * as mentorshipController from '../controllers/mentorshipController.js';
import * as postController from '../controllers/postController.js';
import * as notificationController from '../controllers/notificationController.js';
import * as adminController from '../controllers/adminController.js';
import * as aiChatController from '../controllers/aiChatController.js';

const router = Router();

// ==================== AI STUDENT ADVISOR CHATBOT ====================
router.post('/ai/chat', optionalAuth, aiChatController.handleStudentChat);

// ==================== AUTH ====================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', authenticateToken, authController.getCurrentUser);

// ==================== USERS & PROFILE ====================
router.get('/users', optionalAuth, userController.getAllUsers);
router.get('/users/:id', optionalAuth, userController.getUserById);
router.put('/users/:id', authenticateToken, userController.updateProfile);
router.post('/users/change-password', authenticateToken, userController.changePassword);

// Admin User Management
router.put('/admin/users/:id', authenticateToken, requireRole('admin'), userController.adminUpdateUser);
router.delete('/admin/users/:id', authenticateToken, requireRole('admin'), userController.adminDeleteUser);

// ==================== EVENTS ====================
router.get('/events', optionalAuth, eventController.getAllEvents);
router.get('/events/:id', optionalAuth, eventController.getEventById);
router.post('/events', authenticateToken, requireRole('admin', 'teacher', 'alumni'), eventController.createEvent);
router.put('/events/:id', authenticateToken, eventController.updateEvent);
router.delete('/events/:id', authenticateToken, eventController.deleteEvent);
router.post('/events/:id/register', authenticateToken, eventController.registerForEvent);
router.delete('/events/:id/register', authenticateToken, eventController.cancelEventRegistration);
router.get('/events/:id/participants', authenticateToken, eventController.getEventParticipants);

// ==================== ANNOUNCEMENTS ====================
router.get('/announcements', optionalAuth, announcementController.getAllAnnouncements);
router.get('/announcements/:id', optionalAuth, announcementController.getAnnouncementById);
router.post('/announcements', authenticateToken, requireRole('teacher', 'admin'), announcementController.createAnnouncement);
router.put('/announcements/:id', authenticateToken, requireRole('teacher', 'admin'), announcementController.updateAnnouncement);
router.delete('/announcements/:id', authenticateToken, requireRole('teacher', 'admin'), announcementController.deleteAnnouncement);

// ==================== MENTORSHIP ====================
router.get('/mentors', optionalAuth, mentorshipController.getMentors);
router.get('/mentorship/requests', authenticateToken, mentorshipController.getMentorshipRequests);
router.post('/mentorship/request', authenticateToken, mentorshipController.sendMentorshipRequest);
router.put('/mentorship/:id', authenticateToken, mentorshipController.updateMentorshipStatus);

// ==================== DISCUSSION FORUM ====================
router.get('/posts', optionalAuth, postController.getAllPosts);
router.get('/posts/:id', optionalAuth, postController.getPostById);
router.post('/posts', authenticateToken, postController.createPost);
router.put('/posts/:id', authenticateToken, postController.updatePost);
router.delete('/posts/:id', authenticateToken, postController.deletePost);
router.post('/posts/:id/like', authenticateToken, postController.toggleLike);
router.post('/posts/:id/comments', authenticateToken, postController.addComment);
router.delete('/posts/:id/comments/:commentId', authenticateToken, postController.deleteComment);

// ==================== NOTIFICATIONS ====================
router.get('/notifications', authenticateToken, notificationController.getNotifications);
router.put('/notifications/:id/read', authenticateToken, notificationController.markAsRead);
router.put('/notifications/read-all', authenticateToken, notificationController.markAllAsRead);
router.delete('/notifications/:id', authenticateToken, notificationController.deleteNotification);

// ==================== ADMIN & GLOBAL SEARCH ====================
router.get('/admin/stats', authenticateToken, requireRole('admin'), adminController.getAdminStats);
router.get('/search', optionalAuth, adminController.globalSearch);

export default router;

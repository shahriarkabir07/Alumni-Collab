import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { MentorshipRequestItem } from '../types.js';
import { emitMentorshipRequest, emitMentorshipAccepted, emitNotification } from '../socket/index.js';

export function getMentors(req: AuthenticatedRequest, res: Response): void {
  try {
    const { expertise, department, search } = req.query;
    const mentors = store.getMentors({
      expertise: expertise as string,
      department: department as string,
      search: search as string
    });
    res.status(200).json({ mentors });
  } catch (error) {
    console.error('Error fetching mentors:', error);
    res.status(500).json({ message: 'Failed to retrieve mentors.' });
  }
}

export function getMentorshipRequests(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    const requests = store.getMentorshipRequests(user.id, user.role);
    res.status(200).json({ requests });
  } catch (error) {
    console.error('Error fetching mentorship requests:', error);
    res.status(500).json({ message: 'Failed to retrieve mentorship requests.' });
  }
}

export function sendMentorshipRequest(req: AuthenticatedRequest, res: Response): void {
  try {
    const student = req.user!;
    const { mentorId, topic, message, preferredSchedule } = req.body;

    if (!mentorId || !topic || !message) {
      res.status(400).json({ message: 'Mentor ID, topic, and introduction message are required.' });
      return;
    }

    if (student.id === mentorId) {
      res.status(400).json({ message: 'You cannot request mentorship from yourself.' });
      return;
    }

    const mentor = store.getUserById(mentorId);
    if (!mentor) {
      res.status(404).json({ message: 'Mentor not found.' });
      return;
    }

    // Check existing pending request
    const existingRequests = store.getMentorshipRequests(student.id, 'student');
    const duplicatePending = existingRequests.find(r => r.mentorId === mentorId && r.status === 'Pending');
    if (duplicatePending) {
      res.status(400).json({ message: 'You already have a pending mentorship request with this mentor.' });
      return;
    }

    const newRequest: MentorshipRequestItem = {
      id: `mr_${Date.now()}`,
      studentId: student.id,
      mentorId,
      topic: topic.trim(),
      message: message.trim(),
      preferredSchedule: preferredSchedule ? preferredSchedule.trim() : 'Flexible',
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const savedRequest = store.createMentorshipRequest(newRequest);

    // Create persistent notification for mentor
    const notif = store.createNotification({
      id: `notif_${Date.now()}`,
      userId: mentorId,
      senderId: student.id,
      senderName: student.name,
      senderAvatar: student.profile?.avatar,
      type: 'mentorship_request',
      title: 'New Mentorship Request',
      message: `${student.name} requested mentorship: "${topic}".`,
      link: '/mentorship',
      isRead: false,
      createdAt: new Date().toISOString()
    });

    // Real-time Socket.IO emission
    emitMentorshipRequest(mentorId, savedRequest);
    emitNotification(mentorId, notif);

    res.status(201).json({
      message: 'Mentorship request sent successfully!',
      request: savedRequest
    });
  } catch (error) {
    console.error('Error sending mentorship request:', error);
    res.status(500).json({ message: 'Failed to send mentorship request.' });
  }
}

export function updateMentorshipStatus(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const { status, feedback } = req.body;

    const validStatuses = ['Pending', 'Accepted', 'Rejected', 'Completed'];
    if (!status || !validStatuses.includes(status)) {
      res.status(400).json({ message: 'Invalid mentorship status provided.' });
      return;
    }

    const existingList = store.getMentorshipRequests(user.id);
    const existing = existingList.find(r => r.id === id);

    if (!existing) {
      res.status(404).json({ message: 'Mentorship request not found.' });
      return;
    }

    // Only mentor or admin can change status (or student can mark completed)
    if (existing.mentorId !== user.id && user.role !== 'admin' && !(existing.studentId === user.id && status === 'Completed')) {
      res.status(403).json({ message: 'You are not authorized to update this mentorship request.' });
      return;
    }

    const updated = store.updateMentorshipRequest(id, {
      status,
      feedback: feedback ? feedback.trim() : existing.feedback
    });

    if (updated) {
      // Send real-time notification to the student
      const notifType = status === 'Accepted' ? 'mentorship_accepted' : status === 'Rejected' ? 'mentorship_rejected' : 'system';
      const notifTitle = status === 'Accepted' ? 'Mentorship Request Accepted!' : status === 'Rejected' ? 'Mentorship Request Declined' : 'Mentorship Completed';
      const notifMessage = status === 'Accepted'
        ? `${user.name} accepted your mentorship request on "${updated.topic}".`
        : status === 'Rejected'
        ? `${user.name} was unable to accept your request at this time.`
        : `Your mentorship with ${user.name} has been marked as completed.`;

      const notif = store.createNotification({
        id: `notif_${Date.now()}`,
        userId: updated.studentId,
        senderId: user.id,
        senderName: user.name,
        senderAvatar: user.profile?.avatar,
        type: notifType,
        title: notifTitle,
        message: notifMessage,
        link: '/mentorship',
        isRead: false,
        createdAt: new Date().toISOString()
      });

      emitNotification(updated.studentId, notif);
      if (status === 'Accepted') {
        emitMentorshipAccepted(updated.studentId, updated);
      }
    }

    res.status(200).json({
      message: `Mentorship request status updated to ${status}.`,
      request: updated
    });
  } catch (error) {
    console.error('Error updating mentorship request:', error);
    res.status(500).json({ message: 'Failed to update mentorship request.' });
  }
}

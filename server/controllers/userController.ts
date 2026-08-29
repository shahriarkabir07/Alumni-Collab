import { Response } from 'express';
import bcrypt from 'bcryptjs';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';

export function getAllUsers(req: AuthenticatedRequest, res: Response): void {
  try {
    const { role, search, status, department, availableForMentorship } = req.query;
    const users = store.getAllUsers({
      role: role as string,
      search: search as string,
      status: status as string,
      department: department as string,
      availableForMentorship: availableForMentorship === 'true' ? true : availableForMentorship === 'false' ? false : undefined
    });
    res.status(200).json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Failed to retrieve users.' });
  }
}

export function getUserById(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = store.getUserById(id);
    if (!user) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }
    res.status(200).json({ user });
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    res.status(500).json({ message: 'Failed to retrieve user.' });
  }
}

export function updateProfile(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const currentUser = req.user!;

    // Users can only update their own profile unless admin
    if (currentUser.id !== id && currentUser.role !== 'admin') {
      res.status(403).json({ message: 'You are not authorized to update this profile.' });
      return;
    }

    const {
      name,
      headline,
      bio,
      department,
      graduationYear,
      studentId,
      currentPosition,
      company,
      industry,
      location,
      skills,
      interests,
      experience,
      courses,
      linkedinUrl,
      githubUrl,
      phone,
      avatar,
      availableForMentorship,
      mentorshipTopics
    } = req.body;

    if (name) {
      store.updateUser(id, { name: name.trim() });
    }

    const updatedProfile = store.updateProfile(id, {
      headline,
      bio,
      department,
      graduationYear: graduationYear ? Number(graduationYear) : undefined,
      studentId,
      currentPosition,
      company,
      industry,
      location,
      skills: Array.isArray(skills) ? skills : undefined,
      interests: Array.isArray(interests) ? interests : undefined,
      experience: Array.isArray(experience) ? experience : undefined,
      courses: Array.isArray(courses) ? courses : undefined,
      linkedinUrl,
      githubUrl,
      phone,
      avatar,
      availableForMentorship: typeof availableForMentorship === 'boolean' ? availableForMentorship : undefined,
      mentorshipTopics: Array.isArray(mentorshipTopics) ? mentorshipTopics : undefined,
    });

    const updatedUser = store.getUserById(id);

    res.status(200).json({
      message: 'Profile updated successfully!',
      user: updatedUser,
      profile: updatedProfile
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Failed to update profile.' });
  }
}

export async function changePassword(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = store.getUserById(req.user!.id, true);

    if (!user || !user.password) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    if (!currentPassword || !newPassword) {
      res.status(400).json({ message: 'Current password and new password are required.' });
      return;
    }

    if (newPassword.length < 6) {
      res.status(400).json({ message: 'New password must be at least 6 characters long.' });
      return;
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      res.status(400).json({ message: 'Current password is incorrect.' });
      return;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    store.updateUser(user.id, { password: hashedPassword });

    res.status(200).json({ message: 'Password updated successfully!' });
  } catch (error) {
    console.error('Error changing password:', error);
    res.status(500).json({ message: 'Failed to change password.' });
  }
}

// Admin only: change role or status, delete user
export function adminUpdateUser(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const { role, status, name, department } = req.body;

    const user = store.getUserById(id);
    if (!user) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    const updates: any = {};
    if (role) updates.role = role;
    if (status) updates.status = status;
    if (name) updates.name = name;

    const updatedUser = store.updateUser(id, updates);
    if (department && updatedUser) {
      store.updateProfile(id, { department });
    }

    res.status(200).json({
      message: 'User updated successfully!',
      user: store.getUserById(id)
    });
  } catch (error) {
    console.error('Admin update user error:', error);
    res.status(500).json({ message: 'Failed to update user.' });
  }
}

export function adminDeleteUser(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    if (id === req.user!.id) {
      res.status(400).json({ message: 'You cannot delete your own administrator account.' });
      return;
    }

    const deleted = store.deleteUser(id);
    if (!deleted) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    res.status(200).json({ message: 'User deleted successfully!' });
  } catch (error) {
    console.error('Admin delete user error:', error);
    res.status(500).json({ message: 'Failed to delete user.' });
  }
}

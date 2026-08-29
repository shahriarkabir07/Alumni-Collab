import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { store } from '../data/store.js';
import { generateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { User, UserRole } from '../types.js';
import { getUniquePortraitForUser } from '../data/avatarHelper.js';

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { 
      name, 
      email, 
      password, 
      confirmPassword, 
      role, 
      studentId, 
      department, 
      graduationYear 
    } = req.body;

    // Basic Validations
    if (!name || !email || !password || !role) {
      res.status(400).json({ message: 'All required fields must be provided.' });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ message: 'Password must be at least 6 characters long.' });
      return;
    }

    if (confirmPassword && password !== confirmPassword) {
      res.status(400).json({ message: 'Passwords do not match.' });
      return;
    }

    // Role restrictions: Cannot self-register as admin
    if (role === 'admin') {
      res.status(403).json({ message: 'Administrator accounts cannot be created via public registration.' });
      return;
    }

    const validRoles: UserRole[] = ['student', 'alumni', 'teacher'];
    if (!validRoles.includes(role)) {
      res.status(400).json({ message: 'Invalid role specified.' });
      return;
    }

    // Check if email already exists
    const existing = store.getUserByEmail(email);
    if (existing) {
      res.status(409).json({ message: 'An account with this email address already exists.' });
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `usr_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;

    // Unique distinct portrait based on user identity & role
    const assignedAvatar = getUniquePortraitForUser(name, role, userId);

    const newUser: User = {
      id: userId,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      name: name.trim(),
      role,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      profile: {
        userId,
        studentId: studentId || (role === 'student' ? `STU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}` : undefined),
        department: department || 'Computer Science',
        graduationYear: graduationYear ? Number(graduationYear) : undefined,
        avatar: assignedAvatar,
        headline: role === 'alumni' ? 'Alumnus & Industry Professional' : role === 'teacher' ? 'Faculty Member' : 'Undergraduate Student',
        bio: `Hello! I am a ${role} in the ${department || 'Computer Science'} department.`,
        skills: ['Communication', 'Teamwork', department || 'Technology'],
        availableForMentorship: role === 'alumni' || role === 'teacher',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    };

    const savedUser = store.createUser(newUser);
    const token = generateToken(savedUser);

    res.status(201).json({
      message: 'Account successfully registered!',
      user: savedUser,
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error during registration.' });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    const userWithPassword = store.getUserByEmail(email);
    if (!userWithPassword || !userWithPassword.password) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, userWithPassword.password);
    if (!isMatch) {
      res.status(401).json({ message: 'Invalid email or password.' });
      return;
    }

    if (userWithPassword.status !== 'active') {
      res.status(403).json({ message: 'Your account has been deactivated or suspended.' });
      return;
    }

    const safeUser = store.getUserById(userWithPassword.id);
    if (!safeUser) {
      res.status(401).json({ message: 'Unable to retrieve user session.' });
      return;
    }

    const token = generateToken(safeUser);

    res.status(200).json({
      message: 'Login successful!',
      user: safeUser,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error during login.' });
  }
}

export function getCurrentUser(req: AuthenticatedRequest, res: Response): void {
  if (!req.user) {
    res.status(401).json({ message: 'Not authenticated.' });
    return;
  }
  res.status(200).json({ user: req.user });
}

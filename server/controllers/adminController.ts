import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';

export function getAdminStats(req: AuthenticatedRequest, res: Response): void {
  try {
    const stats = store.getAdminStats();
    res.status(200).json({ stats });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ message: 'Failed to retrieve admin stats.' });
  }
}

export function globalSearch(req: AuthenticatedRequest, res: Response): void {
  try {
    const { q } = req.query;
    const results = store.globalSearch(q as string);
    res.status(200).json({ results });
  } catch (error) {
    console.error('Error in global search:', error);
    res.status(500).json({ message: 'Search failed.' });
  }
}

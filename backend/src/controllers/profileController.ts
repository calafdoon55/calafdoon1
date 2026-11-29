import { Request, Response } from 'express';
import { ProfileService } from '../services/profileService.js';

export class ProfileController {
  static async getProfiles(req: Request, res: Response) {
    try {
      const filters = req.query;
      const [profiles, stats] = await Promise.all([
        ProfileService.getProfiles(filters as any),
        ProfileService.getStats(),
      ]);

      return res.json({ ok: true, data: profiles, stats });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error getting profiles';
      return res.status(500).json({ ok: false, error: message });
    }
  }
}


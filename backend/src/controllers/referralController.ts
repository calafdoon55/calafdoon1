import { Request, Response } from 'express';
import { ReferralService } from '../services/referralService.js';
import {
  verifyAdminCredential,
  generateAdminToken,
  validateAndNormalizeSomaliPhone,
  sanitizeText,
} from '../utils/security.js';

function isAuthorizedAdmin(req: Request): boolean {
  const authHeader = req.headers['authorization'];
  const tokenFromBearer = authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : undefined;

  const headerKey = (req.headers['x-admin-key'] as string | undefined) || tokenFromBearer;
  const queryKey = req.query.adminKey as string | undefined;

  return verifyAdminCredential(headerKey) || verifyAdminCredential(queryKey);
}

export class ReferralController {
  /**
   * Admin Authentication Endpoint
   * Returns a signed HMAC session token if valid.
   */
  static async adminLogin(req: Request, res: Response) {
    try {
      const { pin } = req.body;
      if (!pin || typeof pin !== 'string') {
        return res.status(400).json({ ok: false, error: 'Fadlan geli PIN-ka maamulka' });
      }

      const isValid = verifyAdminCredential(pin.trim());
      if (!isValid) {
        return res.status(401).json({
          ok: false,
          error: 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Access Denied).',
        });
      }

      const { token, expiresAt } = generateAdminToken();
      return res.json({
        ok: true,
        token,
        expiresAt,
        message: 'Ku soo dhowow Maamulka Calafdoon! Si guul leh ayaad u soo gashay.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error in admin login';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async getSettings(_req: Request, res: Response) {
    try {
      const settings = await ReferralService.getCampaignSettings();
      return res.json({ ok: true, data: settings });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error fetching settings';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async updateSettings(req: Request, res: Response) {
    try {
      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({
          ok: false,
          error: 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Unauthorized).',
        });
      }

      // Sanitize settings payload
      const sanitizedPayload = {
        appDownloadUrl: req.body.appDownloadUrl ? String(req.body.appDownloadUrl).trim() : undefined,
        facebookUrl: req.body.facebookUrl ? String(req.body.facebookUrl).trim() : undefined,
        telegramUrl: req.body.telegramUrl ? String(req.body.telegramUrl).trim() : undefined,
        rewardAmount: req.body.rewardAmount ? sanitizeText(String(req.body.rewardAmount), 10) : undefined,
        targetCount: req.body.targetCount ? Number(req.body.targetCount) : undefined,
        campaignStartTime: req.body.campaignStartTime ? sanitizeText(String(req.body.campaignStartTime), 30) : undefined,
        campaignEndTime: req.body.campaignEndTime ? sanitizeText(String(req.body.campaignEndTime), 30) : undefined,
        countdownHours: req.body.countdownHours !== undefined ? Number(req.body.countdownHours) : undefined,
        countdownMinutes: req.body.countdownMinutes !== undefined ? Number(req.body.countdownMinutes) : undefined,
        timerEndIso: req.body.timerEndIso ? String(req.body.timerEndIso).trim() : undefined,
        winningLuckyNumber: req.body.winningLuckyNumber !== undefined ? Number(req.body.winningLuckyNumber) : undefined,
        drawStartDate: req.body.drawStartDate ? String(req.body.drawStartDate).trim() : undefined,
        drawEndDate: req.body.drawEndDate ? String(req.body.drawEndDate).trim() : undefined,
        isExpired: req.body.isExpired !== undefined ? Boolean(req.body.isExpired) : undefined,
        isCampaignActive: req.body.isCampaignActive !== undefined ? Boolean(req.body.isCampaignActive) : undefined,
      };

      const updated = await ReferralService.updateCampaignSettings(sanitizedPayload);
      return res.json({ ok: true, data: updated });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error updating settings';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async getComments(_req: Request, res: Response) {
    try {
      const comments = await ReferralService.getComments();
      return res.json({ ok: true, data: comments });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error fetching comments';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async addComment(req: Request, res: Response) {
    try {
      const { name, comment } = req.body;
      if (!comment || !String(comment).trim()) {
        return res.status(400).json({ ok: false, error: 'Fadlan faalladaada qor' });
      }

      const cleanName = sanitizeText(String(name), 50) || 'Macmiil Sharaf leh';
      const cleanComment = sanitizeText(String(comment), 500);

      const newComment = await ReferralService.addComment(cleanName, cleanComment);
      return res.json({ ok: true, data: newComment });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error adding comment';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async handleLike(_req: Request, res: Response) {
    try {
      const updated = await ReferralService.incrementLikes();
      return res.json({ ok: true, data: updated });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error liking campaign';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async handleShare(_req: Request, res: Response) {
    try {
      const updated = await ReferralService.incrementShares();
      return res.json({ ok: true, data: updated });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error sharing campaign';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async handleCommentLike(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      const updated = await ReferralService.incrementCommentLikes(id);
      return res.json({ ok: true, data: updated });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error liking comment';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async getReferral(req: Request, res: Response) {
    try {
      const { ref, phone, admin, drillUserId, visitorId } = req.query;

      // Admin user drill-down
      if (admin === 'true' && drillUserId) {
        if (!isAuthorizedAdmin(req)) {
          return res.status(401).json({
            ok: false,
            error: 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Access Denied).',
          });
        }
        const drill = await ReferralService.getUserDrillDown(String(drillUserId));
        if (!drill) {
          return res.status(404).json({ ok: false, error: 'User not found' });
        }
        return res.json({ ok: true, data: drill });
      }

      // Admin Dashboard data
      if (admin === 'true') {
        if (!isAuthorizedAdmin(req)) {
          return res.status(401).json({
            ok: false,
            error: 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Access Denied).',
          });
        }
        const adminData = await ReferralService.getAdminDashboardData();
        return res.json({ ok: true, data: adminData });
      }

      // Record Click on ?ref=...
      if (ref) {
        const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
        const userAgent = (req.headers['user-agent'] as string) || 'unknown';
        const vId = visitorId ? String(visitorId) : (req.headers['x-visitor-id'] as string) || undefined;

        const safeRef = sanitizeText(String(ref), 30);
        const clickResult = await ReferralService.recordClick(safeRef, ip, userAgent, vId);
        return res.json({ ok: true, data: clickResult });
      }

      // Query user stats by phone
      if (phone) {
        const phoneValidation = validateAndNormalizeSomaliPhone(String(phone));
        if (!phoneValidation.valid) {
          return res.status(400).json({ ok: false, error: phoneValidation.error });
        }
        const user = await ReferralService.getUserByPhone(phoneValidation.cleanPhone);
        if (user) {
          return res.json({ ok: true, data: user });
        }
        return res.status(404).json({ ok: false, error: 'User not found' });
      }

      return res.json({ ok: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error in referral retrieval';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  static async handlePostAction(req: Request, res: Response) {
    try {
      const { phone, password, refCode, action, source, payoutStatus, userId, notes } = req.body;

      // Admin Payout Update
      if (action === 'UPDATE_PAYOUT' && userId) {
        if (!isAuthorizedAdmin(req)) {
          return res.status(401).json({
            ok: false,
            error: 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Access Denied).',
          });
        }
        const updated = await ReferralService.updatePayoutStatus({
          userId: String(userId),
          payoutStatus: sanitizeText(String(payoutStatus), 30),
          notes: notes ? sanitizeText(String(notes), 255) : undefined,
        });
        return res.json({ ok: true, data: updated });
      }

      if (!phone) {
        return res.status(400).json({ ok: false, error: 'Fadlan geli lambarkaaga moobilka' });
      }

      // Strict Somali Phone Validation & Normalization
      const phoneValidation = validateAndNormalizeSomaliPhone(String(phone));
      if (!phoneValidation.valid) {
        return res.status(400).json({ ok: false, error: phoneValidation.error });
      }

      const cleanPhone = phoneValidation.cleanPhone;

      // Handle Task completion
      if (action === 'TASK_APP' || action === 'TASK_FB') {
        const updatedUser = await ReferralService.updateTask({
          phone: cleanPhone,
          action,
        });
        return res.json({ ok: true, data: updatedUser });
      }

      // Register or fetch user
      const user = await ReferralService.registerOrGetUser({
        phone: cleanPhone,
        password: password ? sanitizeText(String(password), 50) : undefined,
        refCode: refCode ? sanitizeText(String(refCode), 30) : undefined,
        source: source ? sanitizeText(String(source), 50) : undefined,
      });

      return res.json({ ok: true, data: user });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error processing referral action';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  // Lucky Draw: Get Candidates
  static async getLuckyCandidates(req: Request, res: Response) {
    try {
      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }
      const winningNumber = req.query.winningNumber ? Number(req.query.winningNumber) : undefined;
      const candidates = await ReferralService.getLuckyDrawCandidates(winningNumber);
      return res.json({ ok: true, data: candidates });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error fetching candidates';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  // Lucky Draw: Draw and Reward Winner
  static async drawWinner(req: Request, res: Response) {
    try {
      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }
      const { winningNumber, winnerPhone, drawStartDate, drawEndDate, rewardAmount } = req.body;
      const parsedNumber = Number(winningNumber);
      if (isNaN(parsedNumber) || parsedNumber < 0 || parsedNumber > 10000) {
        return res.status(400).json({ ok: false, error: 'Lambarka baqti-nasiibka waa inuu u dhaxeeyaa 0 ilaa 10,000' });
      }

      const result = await ReferralService.drawLuckyWinner(
        parsedNumber,
        winnerPhone,
        drawStartDate ? String(drawStartDate).trim() : undefined,
        drawEndDate ? String(drawEndDate).trim() : undefined,
        rewardAmount ? String(rewardAmount).trim() : undefined
      );
      return res.json({ ok: true, data: result });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error drawing winner';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  // Lucky Draw: Reset
  static async resetLuckyDraw(req: Request, res: Response) {
    try {
      if (!isAuthorizedAdmin(req)) {
        return res.status(401).json({ ok: false, error: 'Unauthorized' });
      }
      const result = await ReferralService.resetLuckyDraw();
      return res.json({ ok: true, data: result });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error resetting draw';
      return res.status(500).json({ ok: false, error: message });
    }
  }

  // User: Pick or change lucky number
  static async pickLuckyNumber(req: Request, res: Response) {
    try {
      const { phone, luckyNumber } = req.body;
      if (!phone || luckyNumber === undefined || luckyNumber === null || String(luckyNumber).trim() === '') {
        return res.status(400).json({ ok: false, error: 'Fadlan geli lambarkaaga iyo lambarka baqti-nasiibka' });
      }
      const parsedNumber = Number(luckyNumber);
      if (isNaN(parsedNumber) || parsedNumber < 0 || parsedNumber > 10000) {
        return res.status(400).json({ ok: false, error: 'Lambarka baqti-nasiibka waa inuu u dhaxeeyaa 0 ilaa 10,000' });
      }
      const updated = await ReferralService.updateUserLuckyNumber(String(phone), parsedNumber);
      return res.json({ ok: true, data: updated });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error updating lucky number';
      return res.status(500).json({ ok: false, error: message });
    }
  }
}

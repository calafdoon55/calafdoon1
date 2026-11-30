import { Router } from 'express';
import { ReferralController } from '../controllers/referralController.js';
import {
  apiLimiter,
  clickLimiter,
  registerLimiter,
  adminLoginLimiter,
} from '../middleware/rateLimiter.js';

const router = Router();

// Apply general API rate limiting to all referral routes
router.use(apiLimiter);

// Admin login with brute-force protection
router.post('/admin-login', adminLoginLimiter, ReferralController.adminLogin);

// Campaign Settings
router.get('/settings', ReferralController.getSettings);
router.post('/settings', ReferralController.updateSettings);

// Lucky Draw (Baqti-Nasiib 1-100)
router.get('/lucky-draw/candidates', ReferralController.getLuckyCandidates);
router.post('/lucky-draw/draw', ReferralController.drawWinner);
router.post('/lucky-draw/reset', ReferralController.resetLuckyDraw);
router.post('/lucky-draw/pick-number', ReferralController.pickLuckyNumber);

// Comments
router.get('/comments', ReferralController.getComments);
router.post('/comments', ReferralController.addComment);
router.post('/comments/:id/like', ReferralController.handleCommentLike);

// Engagement
router.post('/like', ReferralController.handleLike);
router.post('/share', ReferralController.handleShare);

// Referrals & Clicks
// Bypass clickLimiter for admin dashboard queries and regular status lookups
router.get(
  '/',
  (req, res, next) => {
    if (req.query.admin === 'true' || req.query.phone) {
      return next();
    }
    return clickLimiter(req, res, next);
  },
  ReferralController.getReferral
);

// Bypass registerLimiter for admin payout updates and task completions
router.post(
  '/',
  (req, res, next) => {
    if (
      req.body.action === 'UPDATE_PAYOUT' ||
      req.body.action === 'TASK_APP' ||
      req.body.action === 'TASK_FB'
    ) {
      return next();
    }
    return registerLimiter(req, res, next);
  },
  ReferralController.handlePostAction
);

export default router;

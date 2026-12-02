import { prisma } from '../config/db.js';
import { RegisterUserInput, TaskUpdateInput, PayoutUpdateInput } from '../models/types.js';
import { validateAndNormalizeSomaliPhone, sanitizeText } from '../utils/security.js';

// Simple in-memory cache for high-concurrency performance
let adminDataCache: { timestamp: number; data: any } | null = null;
const CACHE_TTL_MS = 15 * 1000; // 15 seconds

export class ReferralService {
  /**
   * Get or initialize Campaign Settings (App Link, Facebook Link, etc.)
   */
  static async getCampaignSettings() {
    let settings = await prisma.campaignSettings.findUnique({
      where: { id: 'default' },
    });

    if (!settings) {
      settings = await prisma.campaignSettings.create({
        data: {
          id: 'default',
          appDownloadUrl: 'https://play.google.com/store/apps/details?id=app.calafdoon.so',
          facebookUrl: 'https://www.facebook.com/share/197rU6G3BX/',
          telegramUrl: 'https://t.me/calafdoon',
          rewardAmount: '2000',
          targetCount: 200,
        },
      });
    }

    // Check automatic date expiry
    if (settings.drawEndDate || settings.timerEndIso) {
      const now = new Date();
      let endDateTime: Date;
      if (settings.timerEndIso) {
        endDateTime = new Date(settings.timerEndIso);
      } else {
        endDateTime = new Date(settings.drawEndDate + 'T23:59:59');
      }
      if (!isNaN(endDateTime.getTime()) && now > endDateTime && !settings.isExpired) {
        settings = await prisma.campaignSettings.update({
          where: { id: 'default' },
          data: { isExpired: true, isCampaignActive: false },
        });
      }
    }

    return settings;
  }

  /**
   * Update Campaign Settings by Admin (Links, Rewards & Timer Control)
   */
  static async updateCampaignSettings(data: {
    appDownloadUrl?: string;
    facebookUrl?: string;
    telegramUrl?: string;
    rewardAmount?: string;
    targetCount?: number;
    campaignStartTime?: string;
    campaignEndTime?: string;
    countdownHours?: number;
    countdownMinutes?: number;
    timerEndIso?: string;
    winningLuckyNumber?: number | null;
    luckyDrawStatus?: string;
    luckyDrawWinnerPhone?: string | null;
    luckyDrawAnnounced?: boolean;
    drawStartDate?: string | null;
    drawEndDate?: string | null;
    isExpired?: boolean;
    isCampaignActive?: boolean;
  }) {
    adminDataCache = null; // Invalidate cache
    return await prisma.campaignSettings.upsert({
      where: { id: 'default' },
      update: {
        ...(data.appDownloadUrl ? { appDownloadUrl: data.appDownloadUrl } : {}),
        ...(data.facebookUrl ? { facebookUrl: data.facebookUrl } : {}),
        ...(data.telegramUrl !== undefined ? { telegramUrl: data.telegramUrl } : {}),
        ...(data.rewardAmount ? { rewardAmount: data.rewardAmount } : {}),
        ...(data.targetCount ? { targetCount: Number(data.targetCount) } : {}),
        ...(data.campaignStartTime ? { campaignStartTime: data.campaignStartTime } : {}),
        ...(data.campaignEndTime ? { campaignEndTime: data.campaignEndTime } : {}),
        ...(data.countdownHours !== undefined ? { countdownHours: Number(data.countdownHours) } : {}),
        ...(data.countdownMinutes !== undefined ? { countdownMinutes: Number(data.countdownMinutes) } : {}),
        ...(data.timerEndIso !== undefined ? { timerEndIso: data.timerEndIso } : {}),
        ...(data.winningLuckyNumber !== undefined ? { winningLuckyNumber: data.winningLuckyNumber } : {}),
        ...(data.luckyDrawStatus ? { luckyDrawStatus: data.luckyDrawStatus } : {}),
        ...(data.luckyDrawWinnerPhone !== undefined ? { luckyDrawWinnerPhone: data.luckyDrawWinnerPhone } : {}),
        ...(data.luckyDrawAnnounced !== undefined ? { luckyDrawAnnounced: data.luckyDrawAnnounced } : {}),
        ...(data.drawStartDate !== undefined ? { drawStartDate: data.drawStartDate } : {}),
        ...(data.drawEndDate !== undefined ? { drawEndDate: data.drawEndDate } : {}),
        ...(data.isExpired !== undefined ? { isExpired: data.isExpired } : {}),
        ...(data.isCampaignActive !== undefined ? { isCampaignActive: data.isCampaignActive } : {}),
      },
      create: {
        id: 'default',
        appDownloadUrl: data.appDownloadUrl || 'https://play.google.com/store/apps/details?id=com.calafdoon.app',
        facebookUrl: data.facebookUrl || 'https://facebook.com/calafdoon',
        telegramUrl: data.telegramUrl || 'https://t.me/calafdoon',
        rewardAmount: data.rewardAmount || '200',
        targetCount: data.targetCount ? Number(data.targetCount) : 200,
        campaignStartTime: data.campaignStartTime || '08:00 AM',
        campaignEndTime: data.campaignEndTime || '11:59 PM',
        countdownHours: data.countdownHours !== undefined ? Number(data.countdownHours) : 14,
        countdownMinutes: data.countdownMinutes !== undefined ? Number(data.countdownMinutes) : 59,
        timerEndIso: data.timerEndIso || null,
        winningLuckyNumber: data.winningLuckyNumber || null,
        luckyDrawStatus: data.luckyDrawStatus || 'PENDING',
        luckyDrawWinnerPhone: data.luckyDrawWinnerPhone || null,
        luckyDrawAnnounced: data.luckyDrawAnnounced || false,
        drawStartDate: data.drawStartDate || null,
        drawEndDate: data.drawEndDate || null,
      },
    });
  }

  /**
   * Record a click when a visitor opens ?ref=CODE
   * Anti-fraud guarantees:
   * 1. 1 Mobile or 1 Laptop CANNOT reach 200 clicks (uniqueClicksCount strictly only increments once per unique device/IP)
   * 2. Self-clicks by referrer are identified and not counted
   * 3. 5-minute cooldown between repeat clicks from same device/IP
   * 4. Repeat clicks do not increment progress towards the 200 target
   */
  static async recordClick(referralCode: string, visitorIp: string, userAgent: string, visitorId?: string) {
    const referrer = await prisma.referralUser.findUnique({
      where: { referralCode },
    });

    if (!referrer) return null;

    const normalizedIp = visitorIp ? visitorIp.split(',')[0].trim() : '127.0.0.1';

    // 1. Anti-Self-Click: Check if this visitor is the owner of the referral code
    if (visitorId && (visitorId === referrer.id || visitorId === referrer.phone)) {
      return {
        deduplicated: true,
        selfClick: true,
        message: 'Kuma dari kartid link-gaaga adigu qalabkaaga (Self-clicks are not counted)',
        referralCode,
        isNewVisitor: false,
        clicksCount: referrer.clicksCount,
        uniqueClicksCount: referrer.uniqueClicksCount,
        returningClicksCount: referrer.returningClicksCount,
      };
    }

    // 2. Check if this visitor / device has EVER clicked this referral before
    const previousClick = await prisma.referralClick.findFirst({
      where: {
        referralCode,
        OR: [
          { visitorIp: normalizedIp },
          ...(visitorId ? [{ visitorId }] : []),
        ],
      },
    });

    const isNewVisitor = !previousClick;

    // 3. Anti-spam cooldown: if this same visitor clicked in the last 5 minutes, ignore duplicate burst
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const recentBurst = await prisma.referralClick.findFirst({
      where: {
        referralCode,
        OR: [
          { visitorIp: normalizedIp },
          ...(visitorId ? [{ visitorId }] : []),
        ],
        createdAt: { gte: fiveMinutesAgo },
      },
    });

    if (recentBurst) {
      return {
        deduplicated: true,
        referralCode,
        isNewVisitor: false,
        clicksCount: referrer.clicksCount,
        uniqueClicksCount: referrer.uniqueClicksCount,
        returningClicksCount: referrer.returningClicksCount,
        message: 'Qalabkaagu hore ayuu u gujiyay link-gan dhowaan (Cooldown active)',
      };
    }

    // 4. Maximum 2 logs per device to prevent database bloat from single mobile/laptop reloads
    const totalDeviceClicks = await prisma.referralClick.count({
      where: {
        referralCode,
        OR: [
          { visitorIp: normalizedIp },
          ...(visitorId ? [{ visitorId }] : []),
        ],
      },
    });

    if (totalDeviceClicks >= 2) {
      return {
        deduplicated: true,
        deviceCapReached: true,
        referralCode,
        isNewVisitor: false,
        clicksCount: referrer.clicksCount,
        uniqueClicksCount: referrer.uniqueClicksCount,
        returningClicksCount: referrer.returningClicksCount,
        message: 'Qalab isku mid ah kuma buuxin karo 200 gujis (Device click limit reached)',
      };
    }

    adminDataCache = null;

    // ONLY UNIQUE NEW VISITORS increment uniqueClicksCount!
    const [updatedUser] = await prisma.$transaction([
      prisma.referralUser.update({
        where: { id: referrer.id },
        data: {
          clicksCount: { increment: 1 },
          ...(isNewVisitor
            ? { uniqueClicksCount: { increment: 1 } }
            : { returningClicksCount: { increment: 1 } }),
        },
      }),
      prisma.referralClick.create({
        data: {
          referralCode,
          visitorIp: normalizedIp,
          userAgent: userAgent || 'unknown',
          visitorId: visitorId || null,
          isNewVisitor,
        },
      }),
    ]);

    return {
      deduplicated: false,
      referralCode,
      isNewVisitor,
      clicksCount: updatedUser.clicksCount,
      uniqueClicksCount: updatedUser.uniqueClicksCount,
      returningClicksCount: updatedUser.returningClicksCount,
    };
  }

  /**
   * Get user stats by phone with breakdown of clicks & referred friends
   */
  static async getUserByPhone(phone: string) {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    let user = await prisma.referralUser.findUnique({
      where: { phone: cleanPhone },
    });

    if (!user) return null;

    // Ensure user has a Lucky Number (1 - 1,000)
    if (!user.luckyNumber && user.luckyNumber !== 0) {
      const phoneDigits = cleanPhone.slice(-4);
      const generated = (parseInt(phoneDigits, 10) % 1000) + 1;
      user = await prisma.referralUser.update({
        where: { id: user.id },
        data: { luckyNumber: generated },
      });
    }

    // Recent registered referrals under this user
    const recentReferrals = await prisma.referralUser.findMany({
      where: { referredBy: user.referralCode },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true,
        phone: true,
        source: true,
        appDownloaded: true,
        facebookFollowed: true,
        createdAt: true,
      },
    });

    // Recent clicks under this user's unique link
    const recentClicks = await prisma.referralClick.findMany({
      where: { referralCode: user.referralCode },
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true,
        isNewVisitor: true,
        createdAt: true,
      },
    });

    return {
      ...user,
      recentReferrals: recentReferrals.map((r) => ({
        id: r.id,
        maskedPhone: r.phone.length > 5 ? `${r.phone.slice(0, 3)}****${r.phone.slice(-3)}` : '61****000',
        appDownloaded: r.appDownloaded,
        facebookFollowed: r.facebookFollowed,
        source: r.source,
        createdAt: r.createdAt,
      })),
      recentClicks: recentClicks.map((c) => ({
        id: c.id,
        isNewVisitor: c.isNewVisitor,
        createdAt: c.createdAt,
      })),
    };
  }

  /**
   * Register or fetch a user by phone with collision-resistant code generation
   * Distinguishes:
   * - isNewUser: true (First time registering -> Qualifies referrer + gets unique link)
   * - isExistingUser: true (Already in database -> Does NOT count as duplicate new referral)
   */
  static async registerOrGetUser(input: RegisterUserInput) {
    const phoneValidation = validateAndNormalizeSomaliPhone(input.phone);
    if (!phoneValidation.valid) {
      throw new Error(phoneValidation.error || 'Fadlan geli lambar telefoon Soomaaliyeed oo sax ah');
    }

    const cleanPhone = phoneValidation.cleanPhone;

    let user = await prisma.referralUser.findUnique({
      where: { phone: cleanPhone },
    });

    if (user) {
      if (!user.luckyNumber && user.luckyNumber !== 0) {
        const phoneDigits = cleanPhone.slice(-4);
        const generated = parseInt(phoneDigits, 10) % 10001;
        user = await prisma.referralUser.update({
          where: { id: user.id },
          data: { luckyNumber: generated },
        });
      }
      if (input.source && !user.source) {
        user = await prisma.referralUser.update({
          where: { id: user.id },
          data: { source: input.source },
        });
      }
      adminDataCache = null;
      return {
        ...user,
        isNewUser: false,
        isExistingUser: true,
        message: 'Ku soo dhowow mar kale! Lambarkaagu hore ayuu u diiwaangashanaa.',
      };
    }

    // New User:
    // Generate collision-safe unique referral code
    const baseCode = `CD${cleanPhone.slice(-6)}`;
    let finalCode = baseCode;
    
    const existingCode = await prisma.referralUser.findUnique({
      where: { referralCode: finalCode },
    });

    if (existingCode) {
      const randomSuffix = Math.random().toString(36).substring(2, 5).toUpperCase();
      finalCode = `CD${cleanPhone.slice(-4)}${randomSuffix}`;
    }

    const phoneDigits = cleanPhone.slice(-4);
    const assignedLuckyNumber = parseInt(phoneDigits, 10) % 10001;

    user = await prisma.referralUser.create({
      data: {
        phone: cleanPhone,
        password: input.password ? input.password.trim() : null,
        referralCode: finalCode,
        referredBy: input.refCode || null,
        source: input.source || 'WhatsApp',
        luckyNumber: assignedLuckyNumber,
        isLuckyNumberLocked: false,
      },
    });

    // Credit referrer if valid and not a self-referral
    if (input.refCode && input.refCode !== finalCode) {
      const updatedReferrer = await prisma.referralUser.updateMany({
        where: { referralCode: input.refCode },
        data: { registeredReferralsCount: { increment: 1 } },
      });

      // Check if referrer reached payout threshold
      if (updatedReferrer.count > 0) {
        const refUser = await prisma.referralUser.findUnique({
          where: { referralCode: input.refCode },
        });
        const settings = await ReferralService.getCampaignSettings();
        if (refUser && refUser.registeredReferralsCount >= settings.targetCount && refUser.payoutStatus === 'IN_PROGRESS') {
          await prisma.referralUser.update({
            where: { id: refUser.id },
            data: { payoutStatus: 'QUALIFIED' },
          });
        }
      }
    }

    adminDataCache = null;
    return {
      ...user,
      isNewUser: true,
      isExistingUser: false,
      message: 'Hambalyo! Diiwaangelintaadu si guul leh ayay u dhacday, link-gaaga gaarka ah waa diyaar!',
    };
  }

  /**
   * Update task completion (App download, Facebook follow)
   */
  static async updateTask(input: TaskUpdateInput) {
    const cleanPhone = input.phone.replace(/[^0-9]/g, '');
    const user = await prisma.referralUser.findUnique({
      where: { phone: cleanPhone },
    });

    if (!user) throw new Error('User not found');

    const updateData: Record<string, boolean> = {};
    if (input.action === 'TASK_APP') updateData.appDownloaded = true;
    if (input.action === 'TASK_FB') updateData.facebookFollowed = true;

    adminDataCache = null;

    return await prisma.referralUser.update({
      where: { id: user.id },
      data: updateData,
    });
  }

  /**
   * Admin: Get all users, clicks, visual analytics and settings (with in-memory cache)
   */
  static async getAdminDashboardData() {
    const now = Date.now();
    if (adminDataCache && now - adminDataCache.timestamp < CACHE_TTL_MS) {
      return adminDataCache.data;
    }

    const settings = await ReferralService.getCampaignSettings();
    const targetThreshold = settings.targetCount || 200;

    const [users, clicks, totalClicks, totalUsers, qualifiedCount, paidCount] = await Promise.all([
      prisma.referralUser.findMany({
        orderBy: { createdAt: 'desc' },
        take: 300,
      }),
      prisma.referralClick.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100,
        include: { referralUser: { select: { phone: true } } },
      }),
      prisma.referralClick.count(),
      prisma.referralUser.count(),
      prisma.referralUser.count({ where: { registeredReferralsCount: { gte: targetThreshold } } }),
      prisma.referralUser.count({ where: { payoutStatus: 'PAID' } }),
    ]);

    // Source Breakdown
    const sourceCounts: Record<string, number> = {};
    users.forEach((u) => {
      const src = u.source || 'Lama cayimin';
      sourceCounts[src] = (sourceCounts[src] || 0) + 1;
    });

    const sourceBreakdown = Object.entries(sourceCounts).map(([name, count]) => ({
      name,
      count,
      percent: totalUsers > 0 ? Math.round((count / totalUsers) * 100) : 0,
    }));

    // Top 5 Referrers
    const topReferrers = [...users]
      .sort((a, b) => b.registeredReferralsCount - a.registeredReferralsCount)
      .slice(0, 5);

    const conversionRate = totalClicks > 0 ? ((totalUsers / totalClicks) * 100).toFixed(1) : '0';

    const result = {
      users,
      clicks,
      settings,
      topReferrers,
      sourceBreakdown,
      stats: {
        totalUsers,
        totalClicks,
        qualifiedCount,
        paidCount,
        conversionRate,
      },
    };

    adminDataCache = { timestamp: now, data: result };
    return result;
  }

  /**
   * Admin: Drill-down on a specific user
   */
  static async getUserDrillDown(userId: string) {
    let user = await prisma.referralUser.findUnique({
      where: { id: userId },
      include: {
        clicks: {
          orderBy: { createdAt: 'desc' },
          take: 50,
        },
      },
    });

    if (!user) return null;

    // Ensure user has a Lucky Number (1 - 1,000)
    if (!user.luckyNumber && user.luckyNumber !== 0) {
      const phoneDigits = user.phone.slice(-4);
      const generated = (parseInt(phoneDigits, 10) % 1000) + 1;
      user = await prisma.referralUser.update({
        where: { id: user.id },
        data: { luckyNumber: generated },
        include: {
          clicks: {
            orderBy: { createdAt: 'desc' },
            take: 50,
          },
        },
      });
    }

    const referredFriends = await prisma.referralUser.findMany({
      where: { referredBy: user.referralCode },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        phone: true,
        referralCode: true,
        source: true,
        appDownloaded: true,
        createdAt: true,
      },
    });

    return { user, referredFriends };
  }

  /**
   * Admin: Update user payout status
   */
  static async updatePayoutStatus(input: PayoutUpdateInput) {
    adminDataCache = null;
    return await prisma.referralUser.update({
      where: { id: input.userId },
      data: {
        payoutStatus: input.payoutStatus,
        ...(input.notes !== undefined ? { notes: input.notes } : {}),
      },
    });
  }

  /**
   * Comments: Get all public campaign comments
   */
  static async getComments() {
    return await prisma.campaignComment.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  /**
   * Comments: Add a new comment
   */
  static async addComment(name: string, comment: string) {
    return await prisma.campaignComment.create({
      data: {
        name: name.trim() || 'Macmiil Sharaf leh',
        comment: comment.trim(),
        likes: 1,
      },
    });
  }

  /**
   * Likes: Increment campaign likes
   */
  static async incrementLikes() {
    const settings = await this.getCampaignSettings();
    return await prisma.campaignSettings.update({
      where: { id: settings.id },
      data: { totalLikes: { increment: 1 } },
    });
  }

  /**
   * Shares: Increment campaign shares
   */
  static async incrementShares() {
    const settings = await this.getCampaignSettings();
    return await prisma.campaignSettings.update({
      where: { id: settings.id },
      data: { totalShares: { increment: 1 } },
    });
  }

  /**
   * Comment Likes: Increment likes on a single comment
   */
  static async incrementCommentLikes(commentId: string) {
    return await prisma.campaignComment.update({
      where: { id: commentId },
      data: { likes: { increment: 1 } },
    });
  }

  /**
   * User: Pick or update custom Lucky Draw number (1-1,000)
   * Rule: Once chosen or assigned, user CANNOT change it again (isLuckyNumberLocked: true)
   */
  static async updateUserLuckyNumber(phone: string, luckyNumber: number) {
    if (luckyNumber < 1 || luckyNumber > 1000) {
      throw new Error('Lambarka baqti-nasiibku waa inuu u dhaxeeyaa 1 ilaa 1,000');
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const user = await prisma.referralUser.findUnique({
      where: { phone: cleanPhone },
    });
    if (!user) throw new Error('Macmiilka lama helin');
    if (user.isLuckyNumberLocked && user.luckyNumber !== null && user.luckyNumber !== undefined) {
      throw new Error('Lambarka baqti-nasiibka mar haddii la doorto lama bedeli karo (Waa xiran yahay)!');
    }

    adminDataCache = null;
    return await prisma.referralUser.update({
      where: { phone: cleanPhone },
      data: {
        luckyNumber,
        isLuckyNumberLocked: true,
      },
    });
  }

  /**
   * Admin: Get all qualified candidates for Lucky Draw
   */
  static async getLuckyDrawCandidates(winningNumber?: number) {
    const settings = await this.getCampaignSettings();
    const target = settings.targetCount || 200;

    const candidates = await prisma.referralUser.findMany({
      where: {
        appDownloaded: true,
        facebookFollowed: true,
        OR: [
          { payoutStatus: 'QUALIFIED' },
          { payoutStatus: 'PAID' },
          { uniqueClicksCount: { gte: target } },
          { registeredReferralsCount: { gte: target } },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });

    const mapped = candidates.map((c) => ({
      ...c,
      isExactMatch: winningNumber !== undefined ? c.luckyNumber === winningNumber : false,
      distanceFromWinning:
        winningNumber !== undefined && c.luckyNumber !== null && c.luckyNumber !== undefined
          ? Math.abs(c.luckyNumber - winningNumber)
          : 999,
    }));

    // Tie-breaker Sorting:
    // 1. Exact or closest lucky number match (distanceFromWinning ASC)
    // 2. Higher registered referrals (registeredReferralsCount DESC)
    // 3. Higher unique clicks (uniqueClicksCount DESC)
    // 4. Earliest registration date (First-Come, First-Served: createdAt ASC)
    mapped.sort((a, b) => {
      if (a.distanceFromWinning !== b.distanceFromWinning) {
        return a.distanceFromWinning - b.distanceFromWinning;
      }
      if (b.registeredReferralsCount !== a.registeredReferralsCount) {
        return b.registeredReferralsCount - a.registeredReferralsCount;
      }
      if (b.uniqueClicksCount !== a.uniqueClicksCount) {
        return b.uniqueClicksCount - a.uniqueClicksCount;
      }
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });

    return mapped;
  }

  /**
   * Admin: Draw Lucky Winner (Selects winning number 1-1,000, sets winner, marks PAID, and announces with custom reward amount 1 to 3000)
   */
  static async drawLuckyWinner(
    winningNumber: number,
    customWinnerPhone?: string,
    drawStartDate?: string,
    drawEndDate?: string,
    rewardAmount?: string
  ) {
    if (winningNumber < 1 || winningNumber > 1000) {
      throw new Error('Lambarka baqti-nasiibka waa inuu u dhaxeeyaa 1 ilaa 1,000');
    }

    const currentSettings = await this.getCampaignSettings();
    const finalReward = rewardAmount ? String(rewardAmount).trim() : (currentSettings.rewardAmount || '2000');

    let winner = null;

    if (customWinnerPhone) {
      const cleanPhone = customWinnerPhone.replace(/[^0-9]/g, '');
      winner = await prisma.referralUser.findUnique({
        where: { phone: cleanPhone },
      });
    }

    if (!winner) {
      const candidates = await this.getLuckyDrawCandidates(winningNumber);
      if (candidates.length > 0) {
        winner = candidates[0]; // Top candidate according to multi-level tie-breaker
      }
    }

    // Reset previous winners
    await prisma.referralUser.updateMany({
      where: { isWinner: true },
      data: { isWinner: false },
    });

    if (winner) {
      await prisma.referralUser.update({
        where: { id: winner.id },
        data: {
          isWinner: true,
          payoutStatus: 'PAID',
          luckyNumber: winningNumber,
          notes: `Ku guuleystay Baqti-Nasiibka Lambarka #${winningNumber} (Abaalmarinta $${finalReward} EVC Plus)`,
        },
      });
    }

    adminDataCache = null;
    const updatedSettings = await prisma.campaignSettings.upsert({
      where: { id: 'default' },
      update: {
        winningLuckyNumber: winningNumber,
        luckyDrawStatus: 'DRAWN',
        luckyDrawWinnerPhone: winner ? winner.phone : null,
        luckyDrawAnnounced: true,
        rewardAmount: finalReward,
        ...(drawStartDate !== undefined ? { drawStartDate } : {}),
        ...(drawEndDate !== undefined ? { drawEndDate } : {}),
      },
      create: {
        id: 'default',
        winningLuckyNumber: winningNumber,
        luckyDrawStatus: 'DRAWN',
        luckyDrawWinnerPhone: winner ? winner.phone : null,
        luckyDrawAnnounced: true,
        rewardAmount: finalReward,
        drawStartDate: drawStartDate || null,
        drawEndDate: drawEndDate || null,
      },
    });

    return {
      settings: updatedSettings,
      winner: winner
        ? {
            id: winner.id,
            phone: winner.phone,
            referralCode: winner.referralCode,
            luckyNumber: winningNumber,
            payoutStatus: 'PAID',
          }
        : null,
    };
  }

  /**
   * Admin: Reset Lucky Draw for a new round
   */
  static async resetLuckyDraw() {
    adminDataCache = null;
    await prisma.referralUser.updateMany({
      where: { isWinner: true },
      data: { isWinner: false },
    });

    return await prisma.campaignSettings.upsert({
      where: { id: 'default' },
      update: {
        winningLuckyNumber: null,
        luckyDrawStatus: 'PENDING',
        luckyDrawWinnerPhone: null,
        luckyDrawAnnounced: false,
      },
      create: {
        id: 'default',
        luckyDrawStatus: 'PENDING',
      },
    });
  }
}

'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Share2,
  ThumbsUp,
  Award,
  CheckCircle2,
  Copy,
  ExternalLink,
  Users,
  MousePointerClick,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  PhoneCall,
  Clock,
  Flame,
  Check,
  HelpCircle,
  Send,
  MessageCircle,
  AlertCircle,
  Lock,
  User,
  Heart,
  Share,
  Star,
  ChevronDown,
  ChevronUp,
  Globe,
  MoreHorizontal,
  RefreshCw,
  X,
  Gift,
  Trophy,
  Dice5,
} from 'lucide-react';
import Link from 'next/link';
import { useLanguage, LanguageSwitcher } from '@/context/LanguageContext';

interface LiveNotification {
  id: number;
  name: string;
  action: string;
  time: string;
  avatar: string;
}

const LIVE_NOTIFICATIONS: LiveNotification[] = [
  {
    id: 1,
    name: 'Cabdullaahi Xasan (Muqdisho)',
    action: 'ayaa loo diray abaalmarinta EVC Plus kadib markuu dhammeystiray shardiyada!',
    time: '2 daqiiqo ka hor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Faadumo Axmed (Hargeysa)',
    action: 'waxay hadda heshay 14 qof oo cusub oo link-geeda soo maray.',
    time: '4 daqiiqo ka hor',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Mustafe Cabdi (Garowe)',
    action: 'wuxuu hadda buuxiyay Shardi 1 (Wuxuu la degay App-ka Play Store).',
    time: '6 daqiiqo ka hor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    name: 'Sahra Yuusuf (Kismaayo)',
    action: 'waxaa loo xaqiijiyay abaalmarinta EVC Plus, lambarkeeda ayaa lagu wareejiyay!',
    time: '8 daqiiqo ka hor',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  },
];

interface CommentItem {
  id: number;
  name: string;
  avatar: string;
  time: string;
  comment: string;
  likes: number;
}

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 1,
    name: 'Abdikadir Saet Ali',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    time: '8m',
    comment: 'Waad ku mahadsan tihiin abaalmarinta EVC Plus-ka! Shirkadda Calafdoon waa shirkad dhab ah oo lagu kalsoonaan karo!',
    likes: 42,
  },
  {
    id: 2,
    name: 'Abdullah Osman',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    time: '13m',
    comment: 'Tani waa hadiyaddii ugu fiicnayd ee aan maanta helay. App-kana waan la degay waana share gareeyay. Mahadsanidiin!',
    likes: 19,
  },
  {
    id: 3,
    name: 'Nimco Maxamed Cabdulle',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    time: '18m',
    comment: 'Walaahi aniga iyo saaxiibadey labadeenaba lacagta abaalmarinta ayaa la noo soo shubay galabta! Fursaddan ha moogaanina dhalinyaro.',
    likes: 31,
  },
];

export default function CampaignPage() {
  const { language, t } = useLanguage();
  const [refCodeFromUrl, setRefCodeFromUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) setRefCodeFromUrl(ref);
    }
  }, []);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('WhatsApp');

  // 4-Step Viral Funnel State (Matching Screenshots)
  // Step 1: Initial Landing with Promo Banner & "DAAWO HADDA"
  // Step 2: Phone Number Input ("Geli lambarkaaga moobilka") + "Gudbi"
  // Step 3: Checking / Verifying Animation ("Lambarkaaga moobilka ayaa dib loo eegayaa")
  // Step 4: Qualified Reward + 3 Core Tasks (Play Store, Share 200, Facebook Follow)
  const [funnelStep, setFunnelStep] = useState<number>(1);
  const [stage1Progress, setStage1Progress] = useState<number>(13);
  const [stage2Progress, setStage2Progress] = useState<number>(0);
  const [showStage2, setShowStage2] = useState<boolean>(false);

  // PWA Install State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallPWA = async () => {
    if (!deferredPrompt) {
      alert("App-ka Calafdoon waxaad toos uga shuban kartaa menu-ga biraawsarkaaga adigoo riixaya 'Add to Home screen' (Ku dar shaashadda)!");
      return;
    }
    deferredPrompt.prompt();
    try {
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
    } catch { }
    setDeferredPrompt(null);
  };
  const [userData, setUserData] = useState<{
    phone: string;
    referralCode: string;
    source: string | null;
    clicksCount: number;
    uniqueClicksCount?: number;
    returningClicksCount?: number;
    registeredReferralsCount: number;
    appDownloaded: boolean;
    facebookFollowed: boolean;
    luckyNumber?: number;
    isLuckyNumberLocked?: boolean;
    isWinner?: boolean;
    payoutStatus: string;
    isNewUser?: boolean;
    isExistingUser?: boolean;
    message?: string;
    recentReferrals?: Array<{
      id: string;
      maskedPhone: string;
      appDownloaded: boolean;
      facebookFollowed: boolean;
      source?: string | null;
      createdAt: string;
    }>;
    recentClicks?: Array<{
      id: string;
      isNewVisitor: boolean;
      createdAt: string;
    }>;
  } | null>(null);

  // Dynamic Settings (loaded from backend)
  const [campaignSettings, setCampaignSettings] = useState<{
    appDownloadUrl: string;
    facebookUrl: string;
    telegramUrl?: string | null;
    rewardAmount: string;
    targetCount: number;
    campaignStartTime?: string;
    campaignEndTime?: string;
    countdownHours?: number;
    countdownMinutes?: number;
    winningLuckyNumber?: number | null;
    luckyDrawStatus?: string;
    luckyDrawWinnerPhone?: string | null;
    luckyDrawAnnounced?: boolean;
    drawStartDate?: string;
    drawEndDate?: string;
    timerEndIso?: string | null;
    isExpired?: boolean;
    isCampaignActive?: boolean;
  }>({
    appDownloadUrl: 'https://play.google.com/store/apps/details?id=app.calafdoon.so',
    facebookUrl: 'https://www.facebook.com/share/197rU6G3BX/',
    telegramUrl: 'https://t.me/calafdoon',
    rewardAmount: '200',
    targetCount: 200,
    campaignStartTime: '08:00 AM',
    campaignEndTime: '11:59 PM',
    countdownHours: 24,
    countdownMinutes: 59,
    timerEndIso: null,
    winningLuckyNumber: null,
    luckyDrawStatus: 'PENDING',
    luckyDrawWinnerPhone: null,
    luckyDrawAnnounced: false,
    drawStartDate: '2026-11-26',
    drawEndDate: '2026-11-30',
    isExpired: false,
    isCampaignActive: true,
  });

  // Lucky Draw State
  const [showPickNumberModal, setShowPickNumberModal] = useState(false);
  const [customLuckyInput, setCustomLuckyInput] = useState<number>(42);
  const [customLuckyText, setCustomLuckyText] = useState<string>('42');
  const [savingLuckyNumber, setSavingLuckyNumber] = useState(false);
  const [showWinnerModal, setShowWinnerModal] = useState(false);

  const handlePickLuckyNumber = async (num: number) => {
    if (!userData?.phone) return;
    setSavingLuckyNumber(true);
    try {
      const res = await fetch('/api/referral/lucky-draw/pick-number', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: userData.phone,
          luckyNumber: num,
        }),
      });
      const json = await res.json();
      if (json.ok && json.data) {
        setUserData((prev: any) => ({ ...prev, luckyNumber: json.data.luckyNumber }));
        showAppToast(`Lambarkaaga baqti-nasiibka waxaa loo bedelay #${num}! Guul ayaan kuu rajaynaynaa.`, 'success');
        setUserData((prev: any) => ({
          ...prev,
          luckyNumber: json.data.luckyNumber,
          isLuckyNumberLocked: true,
        }));
        showAppToast(`Lambarkaaga baqti-nasiibka waxaa loo xaqiijiyay #${num}! (1-dii jaanis waad isticmaashay). Guul ayaan kuu rajaynaynaa!`, 'success');
        setShowPickNumberModal(false);
      } else {
        showAppToast(json.error || 'Khalad ayaa dhacay', 'error');
        showAppToast(json.error || 'Khalad ayaa dhacay xilliga doorashada lambarka', 'error');
      }
    } catch {
      showAppToast('Khalad ayaa dhacay', 'error');
    } finally {
      setSavingLuckyNumber(false);
    }
  };

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Somali Toast Notification System
  const [appToast, setAppToast] = useState<{
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const showAppToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setAppToast({ message, type });
    setTimeout(() => {
      setAppToast(null);
    }, 4500);
  };

  // Modal alert when user tries to claim without reaching target
  const [showIncompleteModal, setShowIncompleteModal] = useState(false);

  // Check if current user is the drawn winner
  useEffect(() => {
    if (campaignSettings.luckyDrawStatus === 'DRAWN') {
      const isWinner = userData?.isWinner || (userData?.phone && campaignSettings.luckyDrawWinnerPhone && userData.phone === campaignSettings.luckyDrawWinnerPhone);
      if (isWinner) {
        setShowWinnerModal(true);
      }
    }
  }, [campaignSettings.luckyDrawStatus, campaignSettings.luckyDrawWinnerPhone, userData?.isWinner, userData?.phone]);

  // Social proof reactions & comments state
  const [likesCount, setLikesCount] = useState(26481);
  const [sharesCount, setSharesCount] = useState(4820);
  const [userLiked, setUserLiked] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [showCommentInput, setShowCommentInput] = useState(false);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Fetch campaign settings and comments from backend + restore session
  useEffect(() => {
    // 1. Fetch settings
    fetch('/api/referral/settings')
      .then((res) => res.json())
      .then((json) => {
        if (json.ok && json.data) {
          setCampaignSettings(json.data);
          if (typeof json.data.countdownHours === 'number' && typeof json.data.countdownMinutes === 'number') {
            setTimeLeft({
              hours: json.data.countdownHours,
              minutes: json.data.countdownMinutes,
              seconds: 59,
            });
          }
          if (typeof json.data.totalLikes === 'number') {
            setLikesCount(json.data.totalLikes);
          }
          if (typeof json.data.totalShares === 'number') {
            setSharesCount(json.data.totalShares);
          }
        }
      })
      .catch(() => { });

    // 2. Fetch live comments from DB
    fetch('/api/referral/comments')
      .then((res) => res.json())
      .then((json) => {
        if (json.ok && Array.isArray(json.data) && json.data.length > 0) {
          const avatars = [
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
          ];
          const mapped: CommentItem[] = json.data.map((c: any, idx: number) => ({
            id: c.id,
            name: c.name,
            avatar: avatars[idx % avatars.length],
            time: 'Dhowaan',
            comment: c.comment,
            likes: c.likes || 1,
          }));
          setComments(mapped);
        }
      })
      .catch(() => { });

    // 3. User session handling:
    // When a person receives or opens a referral link (?ref=...), they MUST ALWAYS start at Step 1 (DAAWO HADDA)
    if (refCodeFromUrl) {
      setFunnelStep(1);
      setUserData(null);
      setPhone('');
      try {
        localStorage.removeItem('calafdoon_user_phone');
      } catch { }
    } else {
      // If visiting directly without a referral code, restore existing session if available
      try {
        const savedPhone = localStorage.getItem('calafdoon_user_phone');
        if (savedPhone) {
          fetch(`/api/referral?phone=${encodeURIComponent(savedPhone)}`)
            .then((res) => res.json())
            .then((json) => {
              if (json.ok && json.data) {
                setUserData(json.data);
                setPhone(json.data.phone);
                setFunnelStep(4);
              }
            })
            .catch(() => { });
        }
      } catch { }
    }
  }, [refCodeFromUrl]);

  // Floating Live Activity Notification state
  const [activeNotification, setActiveNotification] = useState<LiveNotification | null>(LIVE_NOTIFICATIONS[0]);

  useEffect(() => {
    const notifTimer = setInterval(() => {
      setActiveNotification((prev) => {
        const nextId = prev ? (prev.id % LIVE_NOTIFICATIONS.length) + 1 : 1;
        return LIVE_NOTIFICATIONS.find((n) => n.id === nextId) || LIVE_NOTIFICATIONS[0];
      });
    }, 6000);
    return () => clearInterval(notifTimer);
  }, []);

  // Hal Timer oo Midaysan (Single Unified Real-Time Countdown to Campaign End)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 59, seconds: 29 });
  useEffect(() => {
    const computeRemaining = () => {
      if (campaignSettings.isExpired) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      let endMs = 0;
      if (campaignSettings.timerEndIso) {
        endMs = new Date(campaignSettings.timerEndIso).getTime();
      } else if (campaignSettings.drawEndDate) {
        const timeStr = campaignSettings.campaignEndTime && campaignSettings.campaignEndTime.includes(':')
          ? campaignSettings.campaignEndTime
          : '23:59:59';
        endMs = new Date(`${campaignSettings.drawEndDate}T${timeStr.padStart(8, '0')}`).getTime();
        if (isNaN(endMs)) {
          endMs = new Date(`${campaignSettings.drawEndDate}T23:59:59`).getTime();
        }
      }

      if (!endMs || isNaN(endMs)) {
        // Fallback local tick if no end date
        setTimeLeft((prev) => {
          if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
          if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
          if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
          return prev;
        });
        return;
      }

      const diff = endMs - Date.now();
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        if (!campaignSettings.isExpired) {
          setCampaignSettings((prev) => ({ ...prev, isExpired: true, isCampaignActive: false }));
        }
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      setTimeLeft({ hours, minutes, seconds });
    };

    computeRemaining();
    const timer = setInterval(computeRemaining, 1000);
    return () => clearInterval(timer);
  }, [campaignSettings.timerEndIso, campaignSettings.drawEndDate, campaignSettings.campaignEndTime, campaignSettings.isExpired]);

  // Track page visit click if ?ref= exists (distinguishing new vs returning visitor)
  useEffect(() => {
    if (refCodeFromUrl) {
      let visitorId = '';
      try {
        visitorId = localStorage.getItem('calafdoon_visitor_id') || '';
        if (!visitorId) {
          visitorId = 'v_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
          localStorage.setItem('calafdoon_visitor_id', visitorId);
        }
      } catch { }

      fetch(`/api/referral?ref=${encodeURIComponent(refCodeFromUrl)}&visitorId=${encodeURIComponent(visitorId)}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.data?.deduplicated) {
            showAppToast(`Qalabkan hore ayaa looga diiwaangeliyay gujiska. Kaliya dadka cusub ayaa kordhinaya ${targetCount} qof.`, 'warning');
          }
        })
        .catch(() => { });
    }
  }, [refCodeFromUrl]);

  // Real-time live polling for user stats (updates clicks & referrals live)
  useEffect(() => {
    if (!userData?.phone || funnelStep !== 4) return;
    const interval = setInterval(() => {
      fetch(`/api/referral?phone=${encodeURIComponent(userData.phone)}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.ok && json.data) {
            setUserData((prev) => (prev ? { ...prev, ...json.data } : json.data));
          }
        })
        .catch(() => { });
    }, 7000);
    return () => clearInterval(interval);
  }, [userData?.phone, funnelStep]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    // Somali phone number validation & normalization
    let cleanNumber = phone.replace(/\D/g, '');
    if (cleanNumber.startsWith('00252')) cleanNumber = cleanNumber.slice(5);
    else if (cleanNumber.startsWith('252')) cleanNumber = cleanNumber.slice(3);
    if (cleanNumber.startsWith('0')) cleanNumber = cleanNumber.slice(1);

    const somaliPrefixes = ['61', '62', '63', '65', '66', '67', '68', '69', '77', '90'];
    const prefix = cleanNumber.slice(0, 2);

    if (
      cleanNumber.length < 8 ||
      cleanNumber.length > 10 ||
      !somaliPrefixes.includes(prefix) ||
      /^(\d)\1+$/.test(cleanNumber)
    ) {
      const err = 'Fadlan geli lambar Soomaaliyeed oo sax ah (Tusaale: 61XXXXXXX, 62XXXXXXX, 63XXXXXXX, ama 90XXXXXXX)';
      setError(err);
      showAppToast(err, 'error');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleanNumber,
          refCode: refCodeFromUrl,
          source: source,
          action: 'REGISTER',
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Khalad ayaa dhacay');
      }

      setUserData(json.data);
      try {
        localStorage.setItem('calafdoon_user_phone', json.data.phone);
      } catch { }

      if (json.data.isExistingUser) {
        showAppToast('Ku soo dhowow mar kale! Lambarkaagu hore ayuu u diiwaangashanaa.', 'info');
      } else {
        showAppToast('Hambalyo! Si guul leh ayaad isu diiwaangelisay.', 'success');
      }

      // Transition to Step 3 (Verification animation with dual realistic stages matching screenshots)
      setFunnelStep(3);
      setStage1Progress(15);
      setStage2Progress(0);
      setShowStage2(false);

      const timer1 = setInterval(() => {
        setStage1Progress((prev) => {
          if (prev >= 100) {
            clearInterval(timer1);
            setShowStage2(true);
            setStage2Progress(20);

            // Start Stage 2 (Reward eligibility check)
            const timer2 = setInterval(() => {
              setStage2Progress((p2) => {
                if (p2 >= 100) {
                  clearInterval(timer2);
                  setTimeout(() => {
                    setFunnelStep(4);
                  }, 650);
                  return 100;
                }
                return Math.min(100, p2 + Math.floor(Math.random() * 25) + 20);
              });
            }, 380);

            return 100;
          }
          return Math.min(100, prev + Math.floor(Math.random() * 25) + 20);
        });
      }, 380);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Khalad ayaa dhacay');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchAccount = () => {
    try {
      localStorage.removeItem('calafdoon_user_phone');
    } catch { }
    setUserData(null);
    setPhone('');
    setFullName('');
    setFunnelStep(1);
  };

  const handleTaskClick = async (task: 'TASK_APP' | 'TASK_FB') => {
    if (!userData) return;
    try {
      const res = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: userData.phone,
          action: task,
        }),
      });
      const json = await res.json();
      if (json.ok && json.data) {
        setUserData(json.data);
      }
    } catch {
      // ignore
    }
  };

  const referralLink = userData
    ? typeof window !== 'undefined'
      ? `${window.location.origin}/?ref=${userData.referralCode}`
      : `https://calafdoon.com/?ref=${userData.referralCode}`
    : '';

  const handleCopyLink = () => {
    if (!referralLink) return;
    const text = `Asc walaal! Shirkadda Calafdoon ayaa bixinaysa $200 oo EVC Plus ah! Ka faa'iidayso oo ku dhufo link-gan si aad app-ka ula degto: ${referralLink}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showAppToast('Link-gaaga gaarka ah si guul leh ayaa loo koobiyeeyay! U share gareey asxaabtaada.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    if (!referralLink) return;
    const text = `Asc walaal! Shirkadda Calafdoon ayaa bixinaysa $200 oo EVC Plus ah! Ka faa'iidayso oo ku dhufo link-gan si aad app-ka ula degto: ${referralLink}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleTelegramShare = () => {
    if (!referralLink) return;
    const text = `Asc walaal! Shirkadda Calafdoon ayaa bixinaysa $200 oo EVC Plus ah! Ka faa'iidayso oo ku dhufo link-gan si aad app-ka ula degto: ${referralLink}`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleFacebookShare = () => {
    if (!referralLink) return;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`, '_blank');
  };

  const handleClaimReward = () => {
    const target = campaignSettings.targetCount || 200;
    const current = Math.max(userData?.clicksCount || 0, userData?.registeredReferralsCount || 0);
    const hasDownloaded = !!userData?.appDownloaded;
    const hasFollowed = !!userData?.facebookFollowed;

    if (current < target || !hasDownloaded || !hasFollowed) {
      setShowIncompleteModal(true);
    } else {
      alert(`Hambalyo! Dhammaan 3-dii shardi waad buuxisay! Lacagtaada $${campaignSettings.rewardAmount} oo EVC Plus ah waxaa si toos ah loogu shubayaa lambarkaaga: ${userData?.phone}.`);
    }
  };

  const handleLikeClick = async () => {
    if (!userLiked) {
      setLikesCount((prev) => prev + 1);
      setUserLiked(true);
      try {
        const res = await fetch('/api/referral/like', { method: 'POST' });
        const json = await res.json();
        if (json.ok && json.data && typeof json.data.totalLikes === 'number') {
          setLikesCount(json.data.totalLikes);
        }
      } catch { }
    } else {
      setLikesCount((prev) => Math.max(0, prev - 1));
      setUserLiked(false);
    }
  };

  const handleShareClick = async () => {
    setSharesCount((prev) => prev + 1);
    fetch('/api/referral/share', { method: 'POST' }).catch(() => { });
    const shareUrl = referralLink || (typeof window !== 'undefined' ? window.location.href : 'https://calafdoon-frontend.netlify.app');
    const text = `Asc walaal! Shirkadda Calafdoon ayaa bixinaysa $200 oo EVC Plus ah! Ka faa'iidayso oo ku dhufo link-gan si aad app-ka ula degto: ${shareUrl}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        // Attach the campaign promo image directly on supported mobile browsers
        if (typeof navigator.canShare === 'function') {
          const imgRes = await fetch('/calafdoon-share-v3.jpg');
          if (imgRes.ok) {
            const blob = await imgRes.blob();
            const file = new File([blob], 'calafdoon-evc-plus.jpg', { type: 'image/jpeg' });
            if (navigator.canShare({ files: [file] })) {
              await navigator.share({
                title: 'Calafdoon Ololaha $200 EVC Plus',
                text,
                files: [file],
              });
              return;
            }
          }
        }
        await navigator.share({ title: `Calafdoon Ololaha $200 EVC Plus`, text, url: shareUrl });
        return;
      } catch { }
    }
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCommentLike = async (commentId: string | number) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );
    try {
      fetch(`/api/referral/comments/${commentId}/like`, { method: 'POST' }).catch(() => { });
    } catch { }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const authorName = newCommentName.trim() || fullName.trim() || 'Macmiil Sharaf leh';
    const text = newCommentText.trim();

    try {
      const res = await fetch('/api/referral/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: authorName,
          comment: text,
        }),
      });

      const json = await res.json();
      if (json.ok && json.data) {
        const item: CommentItem = {
          id: json.data.id,
          name: json.data.name,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
          time: 'Hadda',
          comment: json.data.comment,
          likes: json.data.likes || 1,
        };
        setComments([item, ...comments]);
      }
    } catch {
      // Fallback local update
      const fallbackItem: CommentItem = {
        id: Date.now(),
        name: authorName,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        time: 'Hadda',
        comment: text,
        likes: 1,
      };
      setComments([fallbackItem, ...comments]);
    }

    setNewCommentText('');
    setNewCommentName('');
    setShowCommentInput(false);
  };

  const targetCount = campaignSettings.targetCount || 200;
  // Anti-fraud: Single mobile or laptop CANNOT fill 200 clicks!
  // Progress is strictly measured by UNIQUE devices (uniqueClicksCount) or registered referrals.
  const currentClicks = userData?.uniqueClicksCount ?? userData?.clicksCount ?? 0;
  const currentReferrals = userData?.registeredReferralsCount || 0;
  const currentProgressCount = Math.max(userData?.uniqueClicksCount || 0, currentReferrals);
  const progressPercent = Math.min(100, Math.round((currentProgressCount / targetCount) * 100));

  // Determine if user has fully met all 3 conditions
  const isFullyQualified =
    (currentProgressCount >= targetCount && !!userData?.appDownloaded && !!userData?.facebookFollowed) ||
    userData?.payoutStatus === 'QUALIFIED' ||
    userData?.payoutStatus === 'PAID';

  const faqs = [
    {
      q: `Sidee loo helayaa lacagta $${campaignSettings.rewardAmount} oo EVC Plus ah?`,
      a: `Markaad buuxiso 3-da shardi (La degto app-ka, u share gareyso ${targetCount} qof oo iska diiwaangeliya, oo aad follow dhahdo bogga Facebook), kooxda maamulka ayaa isla maalintaas si toos ah lambarkaaga ugu soo shubaysa lacagta.`,
    },
    {
      q: 'Sideen ku ogaan karaa tirada dadka link-gayga gujiyay ama kala degay?',
      a: `Boggayagu wuxuu leeyahay Live Tracking toos ah. Mar kasta oo qof gujiyo link-gaaga, "Gujisyada Link-ga" ayaa kordhaya. Marka qofku lambarkiisa geliyo oo uu soo dego, "Dadka Is-diiwaangeliyay" ayaa xisaabtamaya ilaa aad ${targetCount} ka gaarto.`,
    },
    {
      q: 'Miyaan wax lacag ah bixinayaa ka qaybgalka ololahan?',
      a: 'Maya, gabi ahaanba waa bilaash! Shirkadda Calafdoon ayaa kharashkan ugu talagashay ololaha suuq-geynta app-ka guurka xalaasha ah.',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans flex flex-col justify-between overflow-x-hidden m-0 p-0 box-border">
      {/* Top Admin / PWA Navigation Bar */}
      <nav className="w-full bg-[#0152a1] text-white py-2 px-3 sm:px-8 shadow-sm box-border m-0">
        <div className="w-full flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Calafdoon" className="w-7 h-7 rounded-md bg-white p-0.5 object-contain" />
            <span className="font-black tracking-wide text-xs sm:text-base">Calafdoon Campaign 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher minimal />
            <button
              onClick={handleInstallPWA}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition-all text-xs"
              title={language === 'en' ? 'Install to Home screen' : 'Ku shub Shaashadda'}
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-200" />
              <span>{language === 'en' ? 'Install App' : 'Degso App'}</span>
            </button>
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/20 hover:bg-black/30 text-amber-300 font-bold transition-all text-xs"
            >
              <Lock className="w-3.5 h-3.5 text-amber-300" />
              <span>{language === 'en' ? 'Admin' : 'Maamulka'}</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Container: 100% Full-Width Edge-to-Edge Without any Side Gaps or Max-Width Restriction */}
      <main className="w-full flex-1 m-0 p-0 box-border overflow-x-hidden">
        <div className="w-full max-w-none m-0 p-0 bg-white border-0 rounded-none shadow-none overflow-hidden box-border">
          {/* ========================================================================= */}
          {/* 1. FACEBOOK POST HEADER (Persistent Across All Steps) */}
          {/* ========================================================================= */}
          <div className="w-full p-3.5 sm:p-5 lg:px-8 flex items-center justify-between border-b border-slate-100 bg-white box-border">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-full p-0.5 border-2 border-[#1877F2]/40 shadow-xs bg-white flex items-center justify-center">
                  <img
                    src="/logo.png"
                    alt="Calafdoon"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" title="Active"></span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-extrabold text-[15px] text-slate-900 leading-tight">
                    Calafdoon
                  </h3>
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#1877F2] text-white text-[10px] font-black shadow-2xs" title="Bogga Xaqiijisan">
                    ✓
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {language === 'en' ? '(Official App)' : '(App-ka Rasmiga)'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                  <span className="font-semibold text-slate-600">
                    {language === 'en' ? 'Sponsored' : 'Xayeysiis Rasmi ah'}
                  </span>
                  <span>·</span>
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[11px] text-slate-400">
                    {language === 'en' ? 'Public Campaign' : 'Ololaha Dadweynaha'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={campaignSettings.facebookUrl || 'https://www.facebook.com/share/197rU6G3BX/'}
                target="_blank"
                rel="noreferrer"
                onClick={() => handleTaskClick('TASK_FB')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold shadow-xs transition-colors"
                title="Follow Calafdoon Facebook Page"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Follow' : 'Dheh Follow'}</span>
              </a>
              <button
                type="button"
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                title="Faahfaahin dheeraad ah"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>


          {/* Campaign Expired / Countdown Finished / Winner Calculating Banner */}
          {((campaignSettings.isExpired || (timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0)) && campaignSettings.luckyDrawStatus !== 'DRAWN') && (
            <div className="w-full bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-950 text-white p-3.5 sm:p-4 px-4 sm:px-8 border-b-2 border-amber-400/50 shadow-xl animate-in slide-in-from-top-2 duration-300">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto text-center sm:text-left">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center font-black text-2xl shrink-0 animate-bounce">
                    🏁
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5 justify-center sm:justify-start">
                      <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                      {language === 'en'
                        ? 'Campaign Countdown Finished'
                        : 'Waqtigii Saacaddu Wuu Dhammaaday (Countdown Finished)'}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-100 mt-0.5">
                      {language === 'en'
                        ? 'The campaign countdown has completed! The winner is being announced right now.'
                        : 'Saacaddii tartanku way dhammaatay! Guuleystaha waxaa si toos ah loogu dhawaaqayaa hadda marka uu maamulku shaaciyo lambarka guusha.'}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-xs font-black uppercase tracking-wider shrink-0 shadow-lg animate-pulse">
                  {language === 'en' ? '⏳ Announcing Winner...' : '⏳ Dhawaaqista Guuleystaha...'}
                </div>
              </div>
            </div>
          )}

          {/* Campaign Expired Warning Banner (When explicitly expired by admin and draw is done) */}
          {campaignSettings.isExpired && campaignSettings.luckyDrawStatus === 'DRAWN' && (
            <div className="w-full bg-slate-900 text-slate-300 p-2 text-center text-xs border-b border-slate-800">
              <span>
                {language === 'en'
                  ? 'This campaign cycle has ended. Get ready for the next round!'
                  : 'Wareeggan wuu dhammaaday. U diyaar garow wareegga xiga!'}
              </span>
            </div>
          )}

                      {/* ========================================================================= */}
                      {/* 2. PROMOTIONAL CAMPAIGN BANNER IMAGE WITH LIVE FLOATING COUNTDOWN TIMER */}
                      {/* ========================================================================= */}
                      <div className="w-full max-w-none m-0 p-0 relative overflow-hidden bg-[#001393] border-b border-slate-100 box-border flex items-center justify-center">
                        <img
                          src="/calafdoon_banner.jpg"
                          alt="Calafdoon Dabaaldegga Ololaha Abaalmarinta"
                          className="w-full max-w-none h-auto object-contain block m-0 p-0"
                        />

                        {/* Sleek Floating Glassmorphism Timer Badge (Directly On Banner Image) */}
                        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94%] sm:w-auto max-w-lg">
                          <div className="bg-slate-950/85 backdrop-blur-md rounded-2xl border border-amber-400/40 p-2 sm:p-2.5 px-3 sm:px-5 shadow-2xl flex items-center justify-between sm:justify-center gap-3 sm:gap-6 text-white box-border">
                            {/* Left: Urgency / End Info */}
                            <div className="text-left flex items-center gap-2">
                              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                                <Clock className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                              </div>
                              <div className="text-[11px] sm:text-xs leading-tight">
                                {campaignSettings.isExpired ? (
                                  <span className="text-red-300 font-extrabold flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                    {language === 'en' ? 'Expired' : 'Waqtigii Wuu Dhacay'}
                                  </span>
                                ) : (
                                  <span className="text-amber-300 font-extrabold flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                    {language === 'en' ? 'Limited Time' : 'Waqti Kooban'}
                                  </span>
                                )}
                                <span className="text-[10px] sm:text-[11px] text-slate-300 block">
                                  {language === 'en' ? 'Ends:' : 'Dhammaadka:'} <strong className="text-white">{campaignSettings.drawEndDate ? `${campaignSettings.drawEndDate} • ` : ''}{campaignSettings.campaignEndTime || '11:59 PM'}</strong>
                                </span>
                              </div>
                            </div>

                            {/* Right / Center: Sleek Live Countdown Digits (Saacad, Daqiiqad, Second) */}
                            <div className="flex items-center gap-1.5 sm:gap-2 font-mono font-black shrink-0">
                              {/* Hours */}
                              <div className="flex flex-col items-center">
                                <div className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-900/90 border border-amber-500/50 text-amber-400 text-sm sm:text-lg min-w-[34px] sm:min-w-[42px] text-center shadow-inner">
                                  {campaignSettings.isExpired ? '00' : String(timeLeft.hours).padStart(2, '0')}
                                </div>
                                <span className="text-[8px] sm:text-[9px] text-slate-300 font-sans font-bold uppercase mt-0.5">
                                  {language === 'en' ? 'Hours' : 'Saacad'}
                                </span>
                              </div>

                              <span className="text-amber-400 text-sm sm:text-base -mt-3 font-bold animate-pulse">:</span>

                              {/* Minutes */}
                              <div className="flex flex-col items-center">
                                <div className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-900/90 border border-amber-500/50 text-amber-400 text-sm sm:text-lg min-w-[34px] sm:min-w-[42px] text-center shadow-inner">
                                  {campaignSettings.isExpired ? '00' : String(timeLeft.minutes).padStart(2, '0')}
                                </div>
                                <span className="text-[8px] sm:text-[9px] text-slate-300 font-sans font-bold uppercase mt-0.5">
                                  {language === 'en' ? 'Minutes' : 'Daqiiqad'}
                                </span>
                              </div>

                              <span className="text-emerald-400 text-sm sm:text-base -mt-3 font-bold animate-pulse">:</span>

                              {/* Seconds */}
                              <div className="flex flex-col items-center">
                                <div className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl bg-slate-900/90 border border-emerald-500/60 text-emerald-400 text-sm sm:text-lg min-w-[34px] sm:min-w-[42px] text-center shadow-inner">
                                  {campaignSettings.isExpired ? '00' : String(timeLeft.seconds).padStart(2, '0')}
                                </div>
                                <span className="text-[8px] sm:text-[9px] text-emerald-300 font-sans font-bold uppercase mt-0.5">
                                  {language === 'en' ? 'Seconds' : 'Second'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ========================================================================= */}
                      {/* 3. STEP-BY-STEP FUNNEL ACTIONS (Matching Screenshots 1, 2, 3, 4) */}
                      {/* ========================================================================= */}
                      <div className="w-full max-w-none p-4 sm:p-8 lg:p-12 space-y-6 box-border">
                        {/* STEP 1: INITIAL LANDING / CTA (Screenshot 1) */}
                        {funnelStep === 1 && (
                          <div className="space-y-4 text-center animate-in fade-in duration-300">
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mx-auto">
                              <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                              <span>
                                {language === 'en'
                                  ? 'Official Halal Matrimony Promotion'
                                  : 'Ololaha Rasmiga ah ee Guurka Xalaasha ah'}
                              </span>
                            </div>

                            <h1 className="text-xl sm:text-3xl font-black text-slate-950 leading-snug">
                              {language === 'en'
                                ? `Calafdoon Celebration Campaign! Win $${campaignSettings.rewardAmount} in EVC Plus!`
                                : `Dabaaldegga Ololaha Calafdoon! Qaado $${campaignSettings.rewardAmount} oo EVC Plus ah!`}
                            </h1>

                            <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
                              {language === 'en' ? (
                                <>
                                  To celebrate the widespread success of Calafdoon App, we are rewarding our valued users with a cash reward of <strong>${campaignSettings.rewardAmount} in EVC Plus</strong> sent directly to your phone!
                                </>
                              ) : (
                                <>
                                  Si aan dhammaanteen ugu dabaaldegno guusha ballaadhan ee App-ka Calafdoon, waxaan macaamiisheena sharafta leh ugu deeqnay abaalmarin lacageed oo dhan <strong>${campaignSettings.rewardAmount} oo EVC Plus ah</strong> oo toos loogu shubayo moobilkaaga!
                                </>
                              )}
                            </p>

                            <div className="w-24 h-1 bg-[#16a34a] rounded-full mx-auto my-2" />

                            <div className="pt-2">
                              {campaignSettings.isExpired ? (
                                <button
                                  disabled
                                  className="w-full max-w-md mx-auto py-4 px-8 rounded-2xl bg-slate-400 text-white text-sm sm:text-base font-black tracking-wider uppercase shadow-md cursor-not-allowed opacity-90 flex items-center justify-center gap-2"
                                >
                                  <Lock className="w-4 h-4" />
                                  <span>
                                    {language === 'en'
                                      ? 'Campaign Expired (Please Wait For New Round)'
                                      : 'Waqtigii Wuu Dhacay (Fadlan Sug Wareeg Cusub)'}
                                  </span>
                                </button>
                              ) : (
                                <button
                                  onClick={() => setFunnelStep(2)}
                                  className="w-full max-w-md mx-auto py-4 px-8 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] active:scale-98 text-white text-sm sm:text-base font-black tracking-wider uppercase shadow-lg shadow-emerald-700/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                                >
                                  <span>{language === 'en' ? 'WATCH NOW & BEGIN' : 'DAAWO HADDA & BILOW'}</span>
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {/* STEP 2: PHONE NUMBER ENTRY FORM (Screenshot 2) */}
                        {funnelStep === 2 && (
                          <div className="space-y-4 text-center animate-in fade-in duration-300">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0152a1] text-xs font-bold border border-blue-200 mx-auto">
                              <Smartphone className="w-3.5 h-3.5 text-[#0152a1]" />
                              <span>{language === 'en' ? 'EVC Plus Verification' : 'Xaqiijinta EVC Plus'}</span>
                            </div>

                            <h2 className="text-lg sm:text-2xl font-black text-slate-950">
                              {language === 'en'
                                ? 'Enter Your Phone Number To Verify Your Reward!'
                                : 'Geli Lambarkaaga Si Aad U Xaqiijiso Abaalmarintaada!'}
                            </h2>

                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
                              {language === 'en' ? (
                                <>
                                  Please enter your Hormuud EVC Plus phone number so our system can verify your eligibility for the <strong>${campaignSettings.rewardAmount}</strong> reward.
                                </>
                              ) : (
                                <>
                                  Fadlan halkan geli lambarkaaga moobilka ee EVC Plus si nidaamku u xaqiijiyo xaq-u-yeelashadaada abaalmarinta lacageed ee <strong>${campaignSettings.rewardAmount}</strong>.
                                </>
                              )}
                            </p>

                            <div className="w-20 h-1 bg-[#16a34a] rounded-full mx-auto my-2" />

                            {error && (
                              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-semibold max-w-md mx-auto flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                                <span>{error}</span>
                              </div>
                            )}

                            <form onSubmit={handleRegister} className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-2.5 pt-2">
                              {campaignSettings.isExpired && (
                                <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-semibold max-w-md mx-auto flex items-center justify-center gap-1.5">
                                  <Lock className="w-4 h-4 text-red-600 shrink-0" />
                                  <span>
                                    {language === 'en'
                                      ? 'Campaign has expired. New registrations are paused until next round.'
                                      : 'Waqtigii ololuhu wuu dhacay. Lama diiwaangelin karo ilaa wareeg cusub laga bilaabo.'}
                                  </span>
                                </div>
                              )}

                              <div className="relative w-full">
                                <input
                                  type="tel"
                                  required
                                  disabled={campaignSettings.isExpired}
                                  placeholder={language === 'en' ? 'Enter EVC Plus number (e.g. 61XXXXXXX)' : 'Geli lambarkaaga EVC Plus (tusaale: 61XXXXXXX)'}
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  className="w-full px-4 py-3.5 text-sm font-semibold rounded-xl border-2 border-slate-300 focus:outline-none focus:border-[#16a34a] text-slate-900 bg-white placeholder-slate-400 shadow-xs disabled:bg-slate-100 disabled:cursor-not-allowed"
                                />
                              </div>
                              <button
                                type="submit"
                                disabled={loading || campaignSettings.isExpired}
                                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white text-sm font-black uppercase tracking-wider shadow-md shadow-emerald-700/20 transition-all shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <span>
                                  {loading
                                    ? (language === 'en' ? 'Verifying...' : 'Hubinayaa...')
                                    : campaignSettings.isExpired
                                      ? (language === 'en' ? 'Campaign Expired' : 'Waqtigii Wuu Dhacay')
                                      : (language === 'en' ? 'Verify & Submit' : 'Xaqiiji & Gudbi')}
                                </span>
                              </button>
                            </form>
                          </div>
                        )}

                        {/* STEP 3: CHECKING / VERIFYING ANIMATION (Screenshots 3 & 4) */}
                        {funnelStep === 3 && (
                          <div className="space-y-5 text-center py-6 px-2 sm:px-6 animate-in fade-in duration-300 max-w-xl mx-auto">
                            <div className="space-y-1.5">
                              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0152a1] text-xs font-bold border border-blue-200">
                                <Smartphone className="w-3.5 h-3.5 text-[#0152a1] animate-pulse" />
                                <span>{language === 'en' ? 'EVC Plus Server:' : 'Server-ka EVC Plus:'} {phone}</span>
                              </div>
                              <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                                {language === 'en'
                                  ? 'Verifying Your Phone Number with Server...'
                                  : 'Xaqiijinta Lambarka Moobilkaaga Ayaa Socota...'}
                              </h3>
                              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                                {language === 'en'
                                  ? 'Please wait a few seconds while EVC Plus system verification completes...'
                                  : 'Fadlan dhowr ilbiriqsi sug inta nidaamka xaqiijinta EVC Plus uu dhammaystirmayo...'}
                              </p>
                            </div>

                            {/* Process Box 1 (Screenshot 3) */}
                            <div className="relative border-2 border-slate-300 rounded-xl overflow-hidden bg-white shadow-sm flex items-center">
                              <div className="relative flex-1 py-3.5 px-3 sm:px-4 text-left overflow-hidden bg-slate-50 border-r border-slate-300">
                                <div
                                  className="absolute inset-0 bg-[#16a34a] transition-all duration-300 ease-out"
                                  style={{ width: `${stage1Progress}%` }}
                                />
                                <span
                                  className={`relative z-10 text-xs sm:text-sm font-black transition-colors duration-200 ${stage1Progress > 45 ? 'text-white' : 'text-slate-800'
                                    }`}
                                >
                                  {language === 'en'
                                    ? 'Please wait while process completes...'
                                    : 'Fadlan sug inta hawshu dhammaanayso...'}
                                </span>
                              </div>
                              <div className="px-3.5 py-3 flex items-center justify-center gap-2 font-mono font-black text-sm sm:text-base text-slate-900 bg-white shrink-0 min-w-[95px]">
                                {stage1Progress < 100 ? (
                                  <div className="w-6 h-6 rounded-full border-3 border-t-[#ec4899] border-r-[#06b6d4] border-b-[#10b981] border-l-slate-200 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="w-5 h-5 text-[#16a34a]" />
                                )}
                                <span>{stage1Progress}%</span>
                              </div>
                            </div>

                            {/* Process Box 2 (Screenshot 4) */}
                            {showStage2 && (
                              <div className="relative border-2 border-emerald-400 rounded-xl overflow-hidden bg-white shadow-sm flex items-center animate-in fade-in slide-in-from-top-3 duration-300">
                                <div className="relative flex-1 py-3.5 px-3 sm:px-4 text-left overflow-hidden bg-emerald-50/40 border-r border-slate-300">
                                  <div
                                    className="absolute inset-0 bg-[#16a34a] transition-all duration-300 ease-out"
                                    style={{ width: `${stage2Progress}%` }}
                                  />
                                  <span
                                    className={`relative z-10 text-xs sm:text-sm font-black transition-colors duration-200 ${stage2Progress > 45 ? 'text-white' : 'text-slate-800'
                                      }`}
                                  >
                                    {language === 'en'
                                      ? `Your number is verified! Complete the 3 tasks below to claim $${campaignSettings.rewardAmount} EVC Plus!`
                                      : `Lambarkaaga waa la xaqiijiyay! Buuxi 3-da shardi si aad u qaadato $${campaignSettings.rewardAmount} EVC Plus!`}
                                  </span>
                                </div>
                                <div className="px-3.5 py-3 flex items-center justify-center gap-2 font-mono font-black text-sm sm:text-base text-slate-900 bg-white shrink-0 min-w-[95px]">
                                  {stage2Progress < 100 ? (
                                    <div className="w-6 h-6 rounded-full border-3 border-t-[#ec4899] border-r-[#06b6d4] border-b-[#10b981] border-l-slate-200 animate-spin" />
                                  ) : (
                                    <CheckCircle2 className="w-5 h-5 text-[#16a34a]" />
                                  )}
                                  <span>{stage2Progress}%</span>
                                </div>
                              </div>
                            )}

                            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                              <span>
                                {language === 'en'
                                  ? 'Direct EVC Plus verification in progress...'
                                  : 'Xaqiijinta lambarkaaga EVC Plus ayaa socota...'}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* STEP 4: QUALIFIED REWARD + 3 CORE TASKS (Screenshot 4 & Core Requirements) */}
                        {funnelStep === 4 && userData && (
                          <div className="space-y-4 animate-in fade-in duration-300">
                            {isFullyQualified ? (
                              <div className="text-center space-y-2 p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-300 shadow-sm animate-in zoom-in-95 duration-300">
                                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black border border-emerald-300 shadow-2xs">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  <span>
                                    {language === 'en'
                                      ? '✅ 100% Requirements Completed (Official Winner)'
                                      : '✅ 100% Waad Buuxisay Shuruudihii (Guuleyste Rasmi ah)'}
                                  </span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-black text-emerald-700 leading-snug">
                                  {language === 'en'
                                    ? `🎉 Congratulations! You have qualified for $${campaignSettings.rewardAmount} in EVC Plus!`
                                    : `🎉 Hambalyo! Waxaad xaq u yeelatay $${campaignSettings.rewardAmount} oo EVC Plus ah!`}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-700 font-medium max-w-lg mx-auto">
                                  {language === 'en' ? (
                                    <>
                                      All requirements completed! Your reward of <strong>${campaignSettings.rewardAmount} in EVC Plus</strong> is now directly being disbursed to your phone (<strong>{userData.phone}</strong>)!
                                    </>
                                  ) : (
                                    <>
                                      Dhammaan 3-dii shardi waad buuxisay! Lacagtaada <strong>${campaignSettings.rewardAmount} oo EVC Plus ah</strong> waxaa hadda si toos ah loogu shubayaa lambarkaaga (<strong>{userData.phone}</strong>)!
                                    </>
                                  )}
                                </p>
                              </div>
                            ) : (
                              <div className="text-center space-y-2">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0152a1] text-xs font-bold border border-blue-200">
                                  <Smartphone className="w-3.5 h-3.5 text-[#0152a1]" />
                                  <span>
                                    {language === 'en' ? 'Your number is verified:' : 'Lambarkaaga waa la xaqiijiyay:'} <strong>{userData.phone}</strong>
                                  </span>
                                  <button
                                    onClick={handleSwitchAccount}
                                    className="text-[#0152a1] underline hover:text-blue-800 font-semibold text-[11px] ml-1 cursor-pointer"
                                    title={language === 'en' ? 'Start over with different number' : 'Ka bilow bilowga lambar kale'}
                                  >
                                    {language === 'en' ? 'Change' : 'Beddel'}
                                  </button>
                                </div>
                                <h3 className="text-lg sm:text-xl font-black text-slate-950">
                                  {language === 'en'
                                    ? `Special Opportunity: Claim $${campaignSettings.rewardAmount} in EVC Plus!`
                                    : `Fursad Gaar ah: Qaado $${campaignSettings.rewardAmount} oo EVC Plus ah!`}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                                  {language === 'en' ? (
                                    <>
                                      You are guaranteed a cash reward of <strong>${campaignSettings.rewardAmount} in EVC Plus</strong> sent directly to your phone once you complete the <strong>3 simple requirements</strong> below:
                                    </>
                                  ) : (
                                    <>
                                      Waxaa kuu ballan ah lacag caddaan ah oo dhan <strong>${campaignSettings.rewardAmount} oo EVC Plus ah</strong> oo toos loogu soo shubayo lambarkaaga marka aad buuxiso <strong>3-da shardi ee fudud</strong> ee hoos ku xusan:
                                    </>
                                  )}
                                </p>
                              </div>
                            )}

                            {/* LUCKY DRAW TICKET BADGE (1 - 100) - 1 CHANCE SELECTION & LOCK */}
                            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-orange-500/10 border-2 border-amber-400/60 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 box-border">
                              <div className="flex items-center gap-3">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-md shrink-0">
                                  #{userData.luckyNumber ?? 42}
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-xs font-black text-amber-800 uppercase tracking-wide flex items-center gap-1">
                                      <Gift className="w-3.5 h-3.5 text-amber-600" />
                                      {language === 'en'
                                        ? 'Your Lucky Number (1 - 1,000)'
                                        : 'Lambarkaaga Baqti-Nasiibka (1 - 1,000)'}
                                    </span>
                                    {!userData.isLuckyNumberLocked ? (
                                      <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase shadow-xs">
                                        {language === 'en' ? '🎯 1 Chance Available' : '🎯 1 Jaanis Ayaad Haysataa'}
                                      </span>
                                    ) : (
                                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-800 border border-emerald-500/30 text-[10px] font-black uppercase">
                                        {language === 'en' ? '🔒 1 Chance Used' : '🔒 1 Jaanis Waad Isticmaashay'}
                                      </span>
                                    )}
                                    {userData.isWinner && (
                                      <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase animate-bounce">
                                        {language === 'en' ? '🏆 Winner!' : '🏆 Guuleyste!'}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-700 mt-1 leading-snug">
                                    {!userData.isLuckyNumberLocked ? (
                                      <span>
                                        {language === 'en' ? (
                                          <>
                                            You have <strong>1 CHANCE</strong> to choose your lucky number (1 to 1,000). Once confirmed, it is locked permanently. The winner will be announced automatically <strong>when the timer ends!</strong>
                                          </>
                                        ) : (
                                          <>
                                            Waxaad haysataa <strong>1 JAANIS</strong> oo aad ku doorato lambarkaaga nasiibka (1 ilaa 1,000). Marka aad xaqiijiso waa la xirayaa dibna looma bedeli karo. Guuleystaha waxaa si toos ah loogu dhawaaqi doonaa <strong>marka saacaddu ay dhammaato!</strong>
                                          </>
                                        )}
                                      </span>
                                    ) : (
                                      <span>
                                        {language === 'en' ? (
                                          <>
                                            Period: <strong>{campaignSettings.drawStartDate || '2026-11-26'}</strong> to <strong>{campaignSettings.drawEndDate || '2026-11-30'}</strong>. Your number is <strong>#{userData.luckyNumber}</strong>. <strong>The winner is announced automatically when the countdown ends!</strong>
                                          </>
                                        ) : (
                                          <>
                                            Tartanka: <strong>{campaignSettings.drawStartDate || '2026-11-26'}</strong> ilaa <strong>{campaignSettings.drawEndDate || '2026-11-30'}</strong>. Lambarkaaga waa <strong>#{userData.luckyNumber}</strong>. <strong>Guuleystaha waxaa si toos ah loogu dhawaaqi doonaa marka saacaddu ay dhammaato!</strong>
                                          </>
                                        )}
                                      </span>
                                    )}
                                  </p>
                                </div>
                              </div>

                              {!userData.isLuckyNumberLocked ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const currentLucky = userData.luckyNumber ?? 42;
                                    setCustomLuckyInput(currentLucky);
                                    setCustomLuckyText(String(currentLucky));
                                    setShowPickNumberModal(true);
                                  }}
                                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer shrink-0 animate-pulse"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                                  <span>{language === 'en' ? '🎯 Pick Number (1 Chance)' : '🎯 Dooro Lambarkaaga (1 Jaanis)'}</span>
                                </button>
                              ) : (
                                <div className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-900 text-xs font-bold flex items-center gap-1.5 shrink-0 select-none shadow-xs">
                                  <Lock className="w-3.5 h-3.5 text-emerald-700" />
                                  <span>{language === 'en' ? '🔒 Locked (1 Chance Used)' : '🔒 Waa Xiran Yahay (1 Jaanis Waad Isticmaashay)'}</span>
                                </div>
                              )}
                            </div>

                              {/* Live Progress Bar & Accurate Tracking Breakdown */}
                              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                                  <span className="flex items-center gap-1.5">
                                    <Users className="w-4 h-4 text-[#0152a1]" />
                                    {language === 'en' ? `Target Progress (${targetCount} people):` : `Horumarka ${targetCount} Qof:`}
                                  </span>
                                  <span className="text-[#0152a1] font-black text-sm">
                                    {currentProgressCount} / {targetCount} {language === 'en' ? 'people' : 'qof'} ({progressPercent}%)
                                  </span>
                                </div>

                                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden p-0.5 shadow-inner">
                                  <div
                                    className="bg-gradient-to-r from-[#0152a1] via-[#0284c7] to-emerald-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${progressPercent}%` }}
                                  />
                                </div>

                                {/* Distinction Metrics: Total Clicks vs New Unique Visitors vs Returning Visitors */}
                                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                                  <div className="p-2 bg-blue-50/80 border border-blue-200 rounded-xl">
                                    <span className="text-[10px] text-blue-800 font-semibold block">
                                      {language === 'en' ? 'Total Clicks' : 'Wadarta Gujis'}
                                    </span>
                                    <span className="text-base font-black text-blue-900">{userData.clicksCount}</span>
                                    <span className="text-[9px] text-blue-600 block">Total Clicks</span>
                                  </div>

                                  <div className="p-2 bg-emerald-50/80 border border-emerald-200 rounded-xl">
                                    <span className="text-[10px] text-emerald-800 font-semibold block">
                                      {language === 'en' ? 'Unique People' : 'Dad Cusub'}
                                    </span>
                                    <span className="text-base font-black text-emerald-900">{userData.uniqueClicksCount ?? userData.clicksCount}</span>
                                    <span className="text-[9px] text-emerald-600 block">Unique</span>
                                  </div>

                                  <div className="p-2 bg-amber-50/80 border border-amber-200 rounded-xl">
                                    <span className="text-[10px] text-amber-800 font-semibold block">
                                      {language === 'en' ? 'Returning' : 'Dad Soo Noqday'}
                                    </span>
                                    <span className="text-base font-black text-amber-900">{userData.returningClicksCount ?? 0}</span>
                                    <span className="text-[9px] text-amber-600 block">Repeat</span>
                                  </div>
                                </div>

                                {/* Smart System Explanation Note */}
                                <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1">
                                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#16a34a]" />
                                    <span>
                                      {language === 'en'
                                        ? 'Smart Anti-Fraud & Live Verification:'
                                        : 'Kala Saarista Tooska ah (Smart Tracking):'}
                                    </span>
                                  </div>
                                  <p className="text-[10.5px] leading-relaxed text-slate-500">
                                    {language === 'en'
                                      ? `Our system automatically separates Unique New Visitors from Repeated Clicks. Only genuine new visitors who verify their Somali phone number count toward your ${targetCount} people reward!`
                                      : `Nidaamku wuxuu si toos ah u kala saarayaa Dadka Cusub iyo Dadka Hore. Qof kasta oo link-gaaga gujiya waxaa la hubinayaa haddii uu hore u jiray iyo haddii uu cusub yahay. Kaliya dadka cusub ee diiwaangeliya lambarkooda ayaa loo xisaabinayaa abaalmarintaada ${targetCount} qof!`}
                                  </p>
                                </div>

                                {/* Live Stream of Recent Referrals under this Link */}
                                {userData.recentReferrals && userData.recentReferrals.length > 0 && (
                                  <div className="pt-1 border-t border-slate-200">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 pb-1.5">
                                      <span>
                                        {language === 'en'
                                          ? 'Recent visitors through your link:'
                                          : 'Dadkii ugu dambeeyay ee link-gaaga soo maray:'}
                                      </span>
                                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        {language === 'en' ? 'Live' : 'Toos (Live)'}
                                      </span>
                                    </div>
                                    <div className="space-y-1 max-h-32 overflow-y-auto">
                                      {userData.recentReferrals.map((r, i) => (
                                        <div key={i} className="flex items-center justify-between py-1 px-2.5 bg-white rounded-lg border border-slate-100 text-[11px]">
                                          <div className="flex items-center gap-1.5">
                                            <span className="font-mono font-bold text-slate-900">{r.maskedPhone}</span>
                                            <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-full">
                                              {language === 'en' ? 'New' : 'Qof Cusub'}
                                            </span>
                                          </div>
                                          <span className="text-[10px] text-slate-500">
                                            {r.appDownloaded
                                              ? (language === 'en' ? '✓ App downloaded' : '✓ App-ka degay')
                                              : (language === 'en' ? 'Registered' : 'Is-diiwaangeliyay')}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* 3 Core Interactive Tasks */}
                              <div className="space-y-3">
                                {/* Task 1 */}
                                <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-xs space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                      {language === 'en'
                                        ? '1. Download Official Calafdoon App'
                                        : '1. La deg App-ka Rasmiga ah ee Calafdoon'}
                                    </span>
                                    {userData.appDownloaded ? (
                                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                        {language === 'en' ? '✓ Downloaded' : '✓ Waa Degay'}
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                        {language === 'en' ? '⏳ Pending' : '⏳ Sugaya'}
                                      </span>
                                    )}
                                  </div>
                                  <a
                                    href={campaignSettings.appDownloadUrl || 'https://play.google.com/store/apps/details?id=app.calafdoon.so'}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => handleTaskClick('TASK_APP')}
                                    className="w-full py-2.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5 text-cyan-300" />
                                    <span>
                                      {language === 'en'
                                        ? 'DOWNLOAD ON GOOGLE PLAY (FREE)'
                                        : 'LA DEG GOOGLE PLAY STORE (BILAASH)'}
                                    </span>
                                  </a>
                                </div>

                                {/* Task 2 */}
                                <div className="p-3.5 rounded-xl border-2 border-blue-400 bg-blue-50/20 space-y-2.5">
                                  <div className="flex items-center justify-between">
                                    <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                      {language === 'en'
                                        ? `2. Share your link with ${targetCount} people or 5 groups`
                                        : `2. Link-gaaga u dir ${targetCount} qof ama 5 kooxood`}
                                    </span>
                                    <span className="text-[10px] font-black text-blue-900 bg-blue-100 px-2.5 py-0.5 rounded-full">
                                      {currentProgressCount}/{targetCount}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="text"
                                      readOnly
                                      value={referralLink}
                                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg text-slate-800 select-all"
                                    />
                                    <button
                                      onClick={handleCopyLink}
                                      className="py-1.5 px-3 rounded-lg bg-[#0152a1] hover:bg-[#0264be] text-white text-xs font-bold shrink-0 transition-colors shadow-2xs cursor-pointer"
                                    >
                                      {copied
                                        ? (language === 'en' ? '✓ Copied' : '✓ Koobiyeeyay')
                                        : (language === 'en' ? 'Copy Link' : 'Koobiyeey')}
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-3 gap-2 pt-0.5">
                                    <button
                                      onClick={handleWhatsAppShare}
                                      className="py-2 px-1 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                                    >
                                      <Share2 className="w-3.5 h-3.5" />
                                      <span>WhatsApp</span>
                                    </button>
                                    <button
                                      onClick={handleTelegramShare}
                                      className="py-2 px-1 rounded-lg bg-[#0088cc] hover:bg-[#0077b5] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                                    >
                                      <Send className="w-3.5 h-3.5" />
                                      <span>Telegram</span>
                                    </button>
                                    <button
                                      onClick={handleFacebookShare}
                                      className="py-2 px-1 rounded-lg bg-[#1877F2] hover:bg-[#166fe5] text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                                    >
                                      <ThumbsUp className="w-3.5 h-3.5" />
                                      <span>Facebook</span>
                                    </button>
                                  </div>
                                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 font-medium">
                                    {language === 'en'
                                      ? '💡 Tip: Wait 2 seconds in WhatsApp until the promo image appears before pressing Send!'
                                      : '💡 Talo: Sug 2 ilbiriqsi gudaha WhatsApp inta sawirku soo baxayo ka hor inta aadan dirin!'}
                                  </p>
                                </div>

                                {/* Task 3 */}
                                <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                      {language === 'en'
                                        ? '3. Like & Follow Official Facebook Page'
                                        : '3. Like & Follow saar Bogga Rasmiga ah ee Facebook'}
                                    </span>
                                    {userData.facebookFollowed ? (
                                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                        {language === 'en' ? '✓ Followed' : '✓ Waa Followed'}
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                        {language === 'en' ? '⏳ Pending' : '⏳ Sugaya'}
                                      </span>
                                    )}
                                  </div>
                                  <a
                                    href={campaignSettings.facebookUrl || 'https://www.facebook.com/share/197rU6G3BX/'}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => handleTaskClick('TASK_FB')}
                                    className="w-full py-2.5 px-3 rounded-lg bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                                  >
                                    <ThumbsUp className="w-3.5 h-3.5" />
                                    <span>{language === 'en' ? 'FOLLOW ON FACEBOOK' : 'FOLLOW DHEH FACEBOOK'}</span>
                                  </a>
                                </div>
                              </div>

                              {/* Claim Button */}
                              {isFullyQualified ? (
                                <button
                                  onClick={handleClaimReward}
                                  className="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-600/30 hover:brightness-105 flex items-center justify-center gap-2 animate-pulse cursor-pointer"
                                >
                                  <CheckCircle2 className="w-5 h-5 text-white" />
                                  <span>
                                    {language === 'en'
                                      ? `CLAIM $${campaignSettings.rewardAmount} EVC PLUS (INSTANT PAYOUT)`
                                      : `QAADO $${campaignSettings.rewardAmount} EVC PLUS (TOOS LOOGU SHUBO)`}
                                  </span>
                                </button>
                              ) : (
                                <button
                                  onClick={handleClaimReward}
                                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-400/30 hover:brightness-105 flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <Award className="w-4 h-4" />
                                  <span>
                                    {language === 'en'
                                      ? `CLAIM $${campaignSettings.rewardAmount} EVC PLUS (CHECK TASKS)`
                                      : `QAADO $${campaignSettings.rewardAmount} EVC PLUS (HUBI SHURUUDAHA)`}
                                  </span>
                                </button>
                              )}
                            </div>
            )}
                          </div>

          {/* ========================================================================= */}
                        {/* 4. FACEBOOK ENGAGEMENT & COMMENTS (Persistent Across All Steps) */}
                        {/* ========================================================================= */}
                        <div className="w-full max-w-none px-4 sm:px-8 lg:px-12 pt-4 pb-8 border-t border-slate-100 bg-white box-border">
                          {/* 1. Reactions Stats */}
                          <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                            <div className="flex items-center gap-1.5">
                              <div className="flex items-center -space-x-1.5">
                                <img
                                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80"
                                  alt="User"
                                  className="w-4 h-4 rounded-full border border-white object-cover shadow-xs"
                                />
                                <img
                                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80"
                                  alt="User"
                                  className="w-4 h-4 rounded-full border border-white object-cover shadow-xs"
                                />
                                <img
                                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&auto=format&fit=crop&q=80"
                                  alt="User"
                                  className="w-4 h-4 rounded-full border border-white object-cover shadow-xs"
                                />
                              </div>
                              <span className="text-[11px] text-[#0152a1] font-bold">138K</span>
                            </div>
                            <span className="text-[11px] text-slate-500 font-medium">
                              {likesCount.toLocaleString()} Likes · {comments.length} Comments · {sharesCount.toLocaleString()} Shares
                            </span>
                          </div>

                          {/* 2. Action Buttons */}
                          <div className="grid grid-cols-3 border-t border-b border-slate-100 py-1.5 text-xs font-semibold text-slate-600 text-center">
                            <button
                              onClick={handleLikeClick}
                              className={`flex items-center justify-center gap-1.5 py-1 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors ${userLiked ? 'text-blue-600 font-bold' : ''
                                }`}
                            >
                              <ThumbsUp className="w-4 h-4" />
                              <span>Like</span>
                            </button>
                            <button
                              onClick={() => setShowCommentInput(!showCommentInput)}
                              className="flex items-center justify-center gap-1.5 py-1 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors text-slate-600"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Comment</span>
                            </button>
                            <button
                              onClick={handleShareClick}
                              className="flex items-center justify-center gap-1.5 py-1 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-slate-600"
                            >
                              <Share2 className="w-4 h-4" />
                              <span>Share</span>
                            </button>
                          </div>

                          {/* 3. Comment Input Form (Toggleable) */}
                          {showCommentInput && (
                            <form onSubmit={handleAddComment} className="mt-2.5 p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                              <input
                                type="text"
                                placeholder={language === 'en' ? 'Your name...' : 'Magacaaga...'}
                                value={newCommentName}
                                onChange={(e) => setNewCommentName(e.target.value)}
                                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                              <textarea
                                rows={2}
                                placeholder={language === 'en' ? 'Write your comment...' : 'Qor faalladaada...'}
                                value={newCommentText}
                                onChange={(e) => setNewCommentText(e.target.value)}
                                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                              <button
                                type="submit"
                                className="w-full py-1.5 bg-gradient-to-r from-[#0152a1] to-[#0a8ff6] text-white text-xs font-bold rounded-lg active:scale-95 transition-all shadow-xs cursor-pointer"
                              >
                                {language === 'en' ? 'Post Comment' : 'Dir Faallada'}
                              </button>
                            </form>
                          )}

                          {/* 4. Facebook-Style Comments Stream */}
                          <div className="mt-3 space-y-3">
                            {comments.map((c) => (
                              <div key={c.id} className="flex items-start gap-2 text-xs">
                                <img
                                  src={c.avatar}
                                  alt={c.name}
                                  className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-200 shadow-xs"
                                />
                                <div className="flex-1 space-y-0.5">
                                  <div className="bg-[#f0f2f5] px-3.5 py-2 rounded-2xl inline-block max-w-[95%] shadow-2xs">
                                    <p className="font-bold text-[#0152a1] text-xs leading-tight">{c.name}</p>
                                    <p className="text-slate-800 text-[11px] leading-relaxed mt-0.5">{c.comment}</p>
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] text-slate-500 pl-2.5 font-medium">
                                    <button
                                      type="button"
                                      onClick={() => handleCommentLike(c.id)}
                                      className="hover:underline font-bold text-blue-600"
                                    >
                                      {language === 'en' ? 'Like' : 'Like'} {c.likes > 1 ? `(${c.likes})` : ''}
                                    </button>
                                    <span>·</span>
                                    <button
                                      type="button"
                                      onClick={() => setShowCommentInput(true)}
                                      className="hover:underline font-bold text-slate-600"
                                    >
                                      {language === 'en' ? 'Reply' : 'Jawaab'}
                                    </button>
                                    <span>·</span>
                                    <span>{c.time}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </main>

                    {/* Compact Clean Footer with All Rights Reserved */}
                    <footer className="w-full py-4 px-4 border-t border-slate-200 bg-slate-900 text-slate-300 box-border">
                      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold text-white text-xs tracking-wider">Calafdoon</span>
                        </div>

                        <div className="text-[11px] text-slate-400 font-medium text-center sm:text-right">
                          © 2026 Calafdoon. {language === 'en' ? 'All Rights Reserved.' : 'Dhammaan xuquuqdu way dhowran tahay.'}
                        </div>
                      </div>
                    </footer>

                    {/* INCOMPLETE MODAL (When user tries to claim without 200 users) */}
                    {showIncompleteModal && (
                      <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-slate-100 animate-in zoom-in-95 text-slate-800">
                          <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                            <AlertCircle className="w-8 h-8" />
                          </div>

                          <h3 className="text-lg font-black text-slate-900">
                            {language === 'en' ? 'Requirements Not Yet Completed!' : 'Shuruudaha Weli Ma Buuxsamin!'}
                          </h3>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {language === 'en' ? (
                              <>
                                To claim your <strong>${campaignSettings.rewardAmount} in EVC Plus</strong>, please make sure you have completed all 3 requirements:
                              </>
                            ) : (
                              <>
                                Si aad u qaadato <strong>${campaignSettings.rewardAmount} oo EVC Plus ah</strong>, fadlan hubi inaad dhammaystirtay dhammaan 3-da shardi:
                              </>
                            )}
                          </p>

                          <div className="space-y-2 text-xs text-left p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                            <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                              <span className="font-semibold text-slate-700">
                                {language === 'en' ? '1. Calafdoon App (Play Store):' : '1. App-ka Calafdoon (Play Store):'}
                              </span>
                              <span className={`font-bold ${userData?.appDownloaded ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {userData?.appDownloaded
                                  ? (language === 'en' ? '✓ Downloaded' : '✓ Waa degay')
                                  : (language === 'en' ? '⏳ Not yet' : '⏳ Weli ma degsan')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                              <span className="font-semibold text-slate-700">
                                {language === 'en' ? `2. Referred People (${targetCount}):` : `2. Dadka ama Gujisyada (${targetCount} qof):`}
                              </span>
                              <span className={`font-bold ${currentProgressCount >= targetCount ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {currentProgressCount} / {targetCount} ({progressPercent}%)
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-slate-700">
                                {language === 'en' ? '3. Facebook Follow:' : '3. Facebook Follow:'}
                              </span>
                              <span className={`font-bold ${userData?.facebookFollowed ? 'text-emerald-600' : 'text-amber-600'}`}>
                                {userData?.facebookFollowed
                                  ? (language === 'en' ? '✓ Followed' : '✓ Waa Followed')
                                  : (language === 'en' ? '⏳ Not yet' : '⏳ Weli lama follow-gareyn')}
                              </span>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-500 leading-tight">
                            {language === 'en'
                              ? `Please share your referral link with your friends or groups to reach ${targetCount} people and win $${campaignSettings.rewardAmount} EVC Plus directly!`
                              : `Fadlan link-gaaga u share gareey asxaabtaada ama 5 group si aad u gaarto ${targetCount} qof oo aad toos ugu guuleysato $${campaignSettings.rewardAmount} EVC Plus!`}
                          </p>

                          <div className="space-y-2 pt-2">
                            <button
                              onClick={() => {
                                setShowIncompleteModal(false);
                                handleWhatsAppShare();
                              }}
                              className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-black flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                            >
                              <Share2 className="w-4 h-4" />
                              <span>{language === 'en' ? 'SHARE ON WHATSAPP NOW' : 'U SHARE GAREEY WHATSAPP HADDA'}</span>
                            </button>

                            <button
                              onClick={() => setShowIncompleteModal(false)}
                              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                            >
                              {language === 'en' ? 'Understood, Go Back' : 'Waan Fahmay, Dib U Laabo'}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Floating System / User Action Toast Notification */}
                    {appToast && (
                      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-300 max-w-sm sm:max-w-md w-full px-4">
                        <div
                          className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl shadow-2xl border text-xs font-bold ${appToast.type === 'success'
                            ? 'bg-emerald-950 border-emerald-500/50 text-emerald-200'
                            : appToast.type === 'error'
                              ? 'bg-red-950 border-red-500/50 text-red-200'
                              : appToast.type === 'warning'
                                ? 'bg-amber-950 border-amber-500/50 text-amber-200'
                                : 'bg-blue-950 border-blue-500/50 text-blue-200'
                            }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {appToast.type === 'success' ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                            ) : appToast.type === 'error' ? (
                              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                            ) : (
                              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                            )}
                            <span className="leading-snug">{appToast.message}</span>
                          </div>
                          <button
                            onClick={() => setAppToast(null)}
                            className="p-1 hover:opacity-75 transition-opacity rounded-full shrink-0"
                            title="Xir"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Floating Live Activity Ticker Toast (Placed at bottom-4 left-4 as requested) */}
                    {activeNotification && (
                      <div className="fixed bottom-4 left-4 z-40 max-w-[280px] sm:max-w-sm bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-2xl border border-slate-200/90 animate-in slide-in-from-bottom-4 duration-300 flex items-center justify-between gap-2.5 text-slate-900 box-border">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={activeNotification.avatar}
                            alt={activeNotification.name}
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-200"
                          />
                          <div className="text-[11px] leading-tight min-w-0">
                            <p className="font-bold text-slate-900 truncate">{activeNotification.name}</p>
                            <p className="text-slate-600 mt-0.5 line-clamp-2">{activeNotification.action}</p>
                            <span className="text-[10px] text-emerald-600 font-semibold">{activeNotification.time}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveNotification(null)}
                          className="text-slate-400 hover:text-slate-700 p-1 rounded-full shrink-0"
                          title="Xir"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                    {/* ========================================================================= */}
                    {/* 8. WINNER CELEBRATION MODAL (Confetti, Gold, $2000 EVC Plus) */}
                    {/* ========================================================================= */}
                    {showWinnerModal && (
                      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-300">
                        <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-black rounded-3xl max-w-md w-full border-2 border-amber-400 shadow-2xl overflow-hidden text-center p-6 sm:p-8 space-y-5 relative">
                          <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />
                          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

                          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/30 font-black text-4xl">
                            #{campaignSettings.winningLuckyNumber ?? userData?.luckyNumber ?? 42}
                          </div>

                          <div className="space-y-2">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black border border-amber-400/30">
                              <Trophy className="w-4 h-4 text-amber-400" />
                              {language === 'en' ? 'CONGRATULATIONS! YOU ARE THE WINNER!' : 'HAMBALYO! WAXAAD TAHAY GUULEYSTE!'}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                              {language === 'en' ? 'You Won The Lucky Draw!' : 'Waxaad Ku Guuleysatay Baqti-Nasiibka!'}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {language === 'en' ? (
                                <>
                                  Your number (<strong className="text-amber-400">#{campaignSettings.winningLuckyNumber ?? userData?.luckyNumber}</strong>) is the winning number! Your reward of <strong>${campaignSettings.rewardAmount} in EVC Plus</strong> has been sent to your phone (<strong>{userData?.phone}</strong>).
                                </>
                              ) : (
                                <>
                                  Lambarkaaga (<strong className="text-amber-400">#{campaignSettings.winningLuckyNumber ?? userData?.luckyNumber}</strong>) ayaa noqday lambarka nasiibka leh! Waxaa laguu soo diray lacagtaada oo dhan <strong>${campaignSettings.rewardAmount} oo EVC Plus ah</strong> lambarkaaga (<strong>{userData?.phone}</strong>).
                                </>
                              )}
                            </p>
                          </div>

                          <div className="p-4 bg-slate-900/90 rounded-2xl border border-amber-500/30 space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-400">{language === 'en' ? 'Payout Status:' : 'Xaaladda Bixinta:'}</span>
                              <span className="text-emerald-400 font-black uppercase">
                                {language === 'en' ? '✓ SENT (PAID)' : '✓ LA DIRAY (PAID)'}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-400">{language === 'en' ? 'EVC Plus Phone:' : 'Telefoonka EVC Plus:'}</span>
                              <span className="text-white font-mono font-bold">{userData?.phone}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-400">{language === 'en' ? 'Reward Amount:' : 'Qadarka Lacagta:'}</span>
                              <span className="text-amber-400 font-black">${campaignSettings.rewardAmount} USD</span>
                            </div>
                          </div>

                          <button
                            onClick={() => setShowWinnerModal(false)}
                            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
                          >
                            {language === 'en' ? 'THANK YOU, I RECEIVED THE PRIZE!' : 'MAHADSANIDIIN, WAAN HELAY LACAGTA!'}
                          </button>
                        </div>
                      </div>
                    )}

      {/* Pick Custom Lucky Number Modal (1 Chance Only) */}
      {showPickNumberModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full border border-slate-200 shadow-2xl p-6 space-y-4 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center mx-auto border border-amber-400/30">
              <Gift className="w-7 h-7 text-amber-600" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-black uppercase mb-1.5 border border-amber-300">
                <span>{language === 'en' ? '🎯 1 CHANCE ONLY' : '🎯 1 JAANIS OO KELIYA'}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900">
                {language === 'en' ? 'Choose Your Lucky Number' : 'Dooro Lambarkaaga Nasiibka'}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                {language === 'en' ? (
                  <>
                    Enter a number between <strong>1 and 1,000</strong>. You have <strong>1 chance</strong> only!
                  </>
                ) : (
                  <>
                    Geli lambar aad jeceshahay oo u dhexeeya <strong>1 ilaa 1,000</strong>. Waxaad haysataa <strong>1 fursad</strong> oo keliya!
                  </>
                )}
              </p>
            </div>

            {/* Warning notice */}
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-left text-[11px] text-amber-900 space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-amber-800">
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                <span>{language === 'en' ? 'Important Notice:' : 'Ogaysiis Muhiim ah:'}</span>
              </p>
              <p className="text-slate-700">
                {language === 'en' ? (
                  <>
                    Once you click <strong>"Confirm & Lock Number"</strong>, this number cannot be changed and the winner will be announced when the countdown ends.
                  </>
                ) : (
                  <>
                    Marka aad riixdo <strong>"Xaqiiji & Xiro Lambarka"</strong>, lambarkan dib looma bedeli karo waxaana lagu dhawaaqi doonaa guuleystaha marka saacaddu ay dhammaato.
                  </>
                )}
              </p>
            </div>

            {/* Input & Random Button */}
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-3">
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="1"
                  value={customLuckyText}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                    const cleaned = digitsOnly.replace(/^0+(?=\d)/, '');
                    if (cleaned === '') {
                      setCustomLuckyText('');
                      return;
                    }
                    const parsed = Number(cleaned);
                    const capped = Math.min(1000, parsed);
                    setCustomLuckyText(parsed > 1000 ? '1000' : cleaned);
                    setCustomLuckyInput(capped);
                  }}
                  className="w-32 px-4 py-3 text-center text-3xl font-black font-mono rounded-2xl border-2 border-amber-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => {
                    const rnd = Math.floor(Math.random() * 1000) + 1;
                    setCustomLuckyInput(rnd);
                    setCustomLuckyText(String(rnd));
                  }}
                  className="px-3.5 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  title={language === 'en' ? 'Pick Random' : 'Dooro Random'}
                >
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>🎲 {language === 'en' ? 'Random' : 'Random'}</span>
                </button>
              </div>

              {/* Quick Preset Number Chips */}
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {[1, 7, 77, 100, 250, 500, 777, 888, 999, 1000].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setCustomLuckyInput(num);
                      setCustomLuckyText(String(num));
                    }}
                    className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      customLuckyText !== '' && customLuckyInput === num
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    #{num}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowPickNumberModal(false)}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                {language === 'en' ? 'Cancel' : 'Ka Noqo'}
              </button>
              <button
                type="button"
                disabled={savingLuckyNumber}
                onClick={() => {
                  const num = Number(customLuckyText);
                  if (customLuckyText === '' || isNaN(num) || num < 1 || num > 1000) {
                    showAppToast(
                      language === 'en' ? 'Please enter a number between 1 and 1,000.' : 'Fadlan geli lambar u dhexeeya 1 ilaa 1,000.',
                      'error'
                    );
                    return;
                  }
                  handlePickLuckyNumber(num);
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md disabled:opacity-50 cursor-pointer"
              >
                {savingLuckyNumber
                  ? (language === 'en' ? 'Confirming...' : 'Xaqiijinayaa...')
                  : (language === 'en' ? `🔒 Confirm & Lock (#${customLuckyText || '--'})` : `🔒 Xaqiiji & Xiro (#${customLuckyText || '--'})`)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  MousePointerClick,
  Award,
  CheckCircle2,
  Clock,
  Search,
  RefreshCw,
  PhoneCall,
  Share2,
  ExternalLink,
  ShieldCheck,
  ArrowLeft,
  Smartphone,
  ThumbsUp,
  X,
  FileSpreadsheet,
  TrendingUp,
  BarChart3,
  PieChart,
  Eye,
  Link2,
  Save,
  Globe,
  Settings,
  Send,
  Lock,
  ArrowRight,
  Gift,
  Sparkles,
  Trophy,
  Dice5,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useLanguage, LanguageSwitcher } from '@/context/LanguageContext';

interface ReferralUserItem {
  id: string;
  phone: string;
  referralCode: string;
  referredBy: string | null;
  source: string | null;
  appDownloaded: boolean;
  facebookFollowed: boolean;
  clicksCount: number;
  uniqueClicksCount?: number;
  returningClicksCount?: number;
  registeredReferralsCount: number;
  luckyNumber?: number | null;
  isWinner?: boolean;
  payoutStatus: string;
  notes: string | null;
  createdAt: string;
}

interface ReferralClickItem {
  id: string;
  referralCode: string;
  visitorIp: string | null;
  userAgent: string | null;
  isNewVisitor?: boolean;
  createdAt: string;
  referralUser?: { phone: string };
}

interface SourceBreakdownItem {
  name: string;
  count: number;
  percent: number;
}

interface CampaignSettingsData {
  id: string;
  appDownloadUrl: string;
  facebookUrl: string;
  telegramUrl?: string | null;
  rewardAmount: string;
  targetCount: number;
  campaignStartTime?: string | null;
  campaignEndTime?: string | null;
  countdownHours?: number;
  countdownMinutes?: number;
  winningLuckyNumber?: number | null;
  luckyDrawStatus?: string;
  luckyDrawWinnerPhone?: string | null;
  luckyDrawAnnounced?: boolean;
  drawStartDate?: string | null;
  drawEndDate?: string | null;
  isExpired?: boolean;
  isCampaignActive?: boolean;
}

interface AdminData {
  users: ReferralUserItem[];
  clicks: ReferralClickItem[];
  settings: CampaignSettingsData;
  topReferrers: ReferralUserItem[];
  sourceBreakdown: SourceBreakdownItem[];
  stats: {
    totalUsers: number;
    totalClicks: number;
    qualifiedCount: number;
    paidCount: number;
    conversionRate: string;
  };
}

interface DrillDownData {
  user: ReferralUserItem & { clicks: ReferralClickItem[] };
  referredFriends: {
    id: string;
    phone: string;
    referralCode: string;
    source: string | null;
    appDownloaded: boolean;
    createdAt: string;
  }[];
}

export default function AdminDashboardPage() {
  const { language } = useLanguage();
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'campaign' | 'users' | 'reports' | 'clicks'>('campaign');

  // Lucky Draw State
  const [adminLuckyNumber, setAdminLuckyNumber] = useState<number>(1000);
  const [adminLuckyInput, setAdminLuckyInput] = useState<string>('1000');
  const [drawStartDate, setDrawStartDate] = useState('2026-11-26');
  const [drawEndDate, setDrawEndDate] = useState('2026-11-30');
  const [savingDrawConfig, setSavingDrawConfig] = useState(false);
  const [selectedWinnerPhone, setSelectedWinnerPhone] = useState<string>('');
  const [drawingWinner, setDrawingWinner] = useState(false);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);

  // Campaign Links Form State
  const [appLink, setAppLink] = useState('');
  const [fbLink, setFbLink] = useState('');
  const [telegramLink, setTelegramLink] = useState('');
  const [rewardAmount, setRewardAmount] = useState('2000');
  const [targetCount, setTargetCount] = useState(200);
  const [campaignStartTime, setCampaignStartTime] = useState('08:00 AM');
  const [campaignEndTime, setCampaignEndTime] = useState('11:59 PM');
  const [countdownHours, setCountdownHours] = useState(24);
  const [countdownMinutes, setCountdownMinutes] = useState(59);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  // Drill-down Modal State
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [drillData, setDrillData] = useState<DrillDownData | null>(null);
  const [drillLoading, setDrillLoading] = useState(false);

  // Admin Token & Toast State
  const [adminToken, setAdminToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [toast, setToast] = useState<{
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
  } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const fetchAdminData = async (token = adminToken) => {
    if (!token) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/referral?admin=true', {
        headers: { 'x-admin-key': token },
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        setLoading(false);
        showToast('Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn (Access Denied).', 'error');
        return;
      }
      const json = await res.json();
      if (json.ok && json.data) {
        setData(json.data);
        setIsAuthenticated(true);
        if (json.data.settings) {
          setAppLink(json.data.settings.appDownloadUrl || '');
          setFbLink(json.data.settings.facebookUrl || '');
          setTelegramLink(json.data.settings.telegramUrl || '');
          setRewardAmount(json.data.settings.rewardAmount || '2000');
          setTargetCount(json.data.settings.targetCount || 200);
          if (json.data.settings.campaignStartTime) setCampaignStartTime(json.data.settings.campaignStartTime);
          if (json.data.settings.campaignEndTime) setCampaignEndTime(json.data.settings.campaignEndTime);
          if (json.data.settings.countdownHours !== undefined) setCountdownHours(json.data.settings.countdownHours);
          if (json.data.settings.countdownMinutes !== undefined) setCountdownMinutes(json.data.settings.countdownMinutes);
          if (json.data.settings.winningLuckyNumber !== null && json.data.settings.winningLuckyNumber !== undefined) {
            const loadedLucky = Number(json.data.settings.winningLuckyNumber);
            const normalizedLucky = loadedLucky >= 1000 ? loadedLucky : 1000;
            setAdminLuckyNumber(normalizedLucky);
            setAdminLuckyInput(String(normalizedLucky));
          }
          if (json.data.settings.drawStartDate) setDrawStartDate(json.data.settings.drawStartDate);
          if (json.data.settings.drawEndDate) setDrawEndDate(json.data.settings.drawEndDate);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    try {
      const savedToken = sessionStorage.getItem('calafdoon_admin_token');
      if (savedToken) {
        setAdminToken(savedToken);
        fetchAdminData(savedToken);
      } else {
        setIsAuthenticated(false);
        setLoading(false);
      }
    } catch {
      setIsAuthenticated(false);
      setLoading(false);
    }
  }, []);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;

    setLoading(true);
    setAuthError('');

    try {
      const res = await fetch('/api/referral/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput.trim() }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        const errorMsg = json.error || 'Ma lihid oggolaansho! Halkan looma oggola dadka aan maamulka ahayn.';
        setAuthError(errorMsg);
        showToast(errorMsg, 'error');
        setIsAuthenticated(false);
        return;
      }

      const token = json.token;
      setAdminToken(token);
      try {
        sessionStorage.setItem('calafdoon_admin_token', token);
      } catch {}

      setIsAuthenticated(true);
      showToast(json.message || 'Ku soo dhowow Maamulka Calafdoon! Si guul leh ayaad u soo gashay.', 'success');
      fetchAdminData(token);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Khalad ayaa dhacay';
      setAuthError(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('calafdoon_admin_token');
    } catch {}
    setAdminToken('');
    setIsAuthenticated(false);
    setData(null);
    showToast('Waad ka baxday xisaabta maamulka (Logged out).', 'info');
  };

  // Save Links and Campaign Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSuccess(false);

    try {
      const res = await fetch('/api/referral/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
        body: JSON.stringify({
          appDownloadUrl: appLink.trim(),
          facebookUrl: fbLink.trim(),
          telegramUrl: telegramLink.trim(),
          rewardAmount: rewardAmount.trim(),
          targetCount: Number(targetCount),
          campaignStartTime: campaignStartTime.trim(),
          campaignEndTime: campaignEndTime.trim(),
          countdownHours: Number(countdownHours),
          countdownMinutes: Number(countdownMinutes),
        }),
      });

      const json = await res.json();
      if (json.ok) {
        setSettingsSuccess(true);
        showToast('Xogta ololaha iyo link-yada si guul leh ayaa loo kaydiyay!', 'success');
        setTimeout(() => setSettingsSuccess(false), 3000);
        fetchAdminData();
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        showToast('Ma lihid oggolaansho (Session expired)', 'error');
      } else {
        showToast(json.error || 'Khalad ayaa dhacay xilliga kaydinta', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Khalad ayaa dhacay xilliga kaydinta', 'error');
    } finally {
      setSavingSettings(false);
    }
  };

  // Fetch Lucky Draw Candidates
  const fetchCandidates = async (number = adminLuckyNumber, token = adminToken) => {
    if (!token) return;
    setLoadingCandidates(true);
    try {
      const res = await fetch(`/api/referral/lucky-draw/candidates?winningNumber=${number}`, {
        headers: { 'x-admin-key': token },
      });
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) {
        setCandidates(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCandidates(false);
    }
  };

  // Draw and Reward Lucky Winner (With custom reward amount 1 to 3000)
  const handleDrawWinner = async (chosenNumber = adminLuckyNumber, specificPhone = selectedWinnerPhone) => {
    if (!adminToken) return;
    if (!specificPhone && (adminLuckyInput === '' || chosenNumber < 1000 || chosenNumber > 10000)) {
      showToast('Fadlan geli Lambarka Guusha oo u dhexeeya 1,000 ilaa 10,000.', 'error');
      return;
    }
    setDrawingWinner(true);
    try {
      const res = await fetch('/api/referral/lucky-draw/draw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
        body: JSON.stringify({
          winningNumber: chosenNumber,
          winnerPhone: specificPhone || undefined,
          drawStartDate,
          drawEndDate,
          rewardAmount: rewardAmount || '2000',
        }),
      });
      const json = await res.json();
      if (json.ok) {
        showToast(`🎉 Guuleystaha Baqti-Nasiibka Lambarka #${chosenNumber} si guul leh ayaa loo shaaciyay waxaana loo diray $${rewardAmount || '2000'} EVC Plus!`, 'success');
        fetchAdminData(adminToken);
        fetchCandidates(chosenNumber, adminToken);
      } else {
        showToast(json.error || 'Khalad ayaa dhacay xilliga shaacinta', 'error');
      }
    } catch {
      showToast('Khalad ayaa dhacay xilliga shaacinta', 'error');
    } finally {
      setDrawingWinner(false);
    }
  };

  // Convert time like "08:00 AM" or "11:59 PM" or "23:59" to 24h format "HH:MM:SS"
  const convertTimeTo24h = (timeStr: string): string => {
    if (!timeStr) return '23:59:59';
    const clean = timeStr.trim().toUpperCase();
    const isPM = clean.includes('PM');
    const isAM = clean.includes('AM');
    const raw = clean.replace(/[A-Z]/g, '').trim();
    const parts = raw.split(':');
    let hours = parseInt(parts[0] || '0', 10);
    const minutes = parseInt(parts[1] || '0', 10);
    if (isPM && hours < 12) hours += 12;
    if (isAM && hours === 12) hours = 0;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
  };

  // Calculate Countdown Hours & Minutes between Start Date/Time and End Date/Time
  const calculateDurationFromDates = () => {
    try {
      const startTime24 = convertTimeTo24h(campaignStartTime);
      const endTime24 = convertTimeTo24h(campaignEndTime);
      const startDateTime = new Date(`${drawStartDate}T${startTime24}`);
      const endDateTime = new Date(`${drawEndDate}T${endTime24}`);

      const diffMs = endDateTime.getTime() - startDateTime.getTime();
      if (diffMs > 0) {
        const totalMinutes = Math.floor(diffMs / (1000 * 60));
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        setCountdownHours(hours);
        setCountdownMinutes(minutes);
        showToast(`Saacadaha si toos ah ayaa loo xisaabiyay: ${hours} Saac iyo ${minutes} Daqiiqo!`, 'success');
      } else {
        showToast('Digniin: Waqtiga dhammaadku waa inuu ka dambeeyaa waqtiga bilowga!', 'warning');
      }
    } catch {
      showToast('Khalad ayaa ku jira taariikhda ama waqtiga la galiyay', 'error');
    }
  };

  // Helper to set quick preset duration for Unified Timer
  const setPresetDuration = (hoursToAdd: number) => {
    const now = new Date();
    const future = new Date(now.getTime() + hoursToAdd * 60 * 60 * 1000);
    const yyyy = future.getFullYear();
    const mm = String(future.getMonth() + 1).padStart(2, '0');
    const dd = String(future.getDate()).padStart(2, '0');
    const hh = String(future.getHours()).padStart(2, '0');
    const min = String(future.getMinutes()).padStart(2, '0');

    if (!drawStartDate) {
      const todayY = now.getFullYear();
      const todayM = String(now.getMonth() + 1).padStart(2, '0');
      const todayD = String(now.getDate()).padStart(2, '0');
      setDrawStartDate(`${todayY}-${todayM}-${todayD}`);
    }
    setDrawEndDate(`${yyyy}-${mm}-${dd}`);
    setCampaignEndTime(`${hh}:${min}`);
    setCountdownHours(hoursToAdd);
    setCountdownMinutes(0);
    showToast(`Waqtiga ololaha waxaa loo asteeyay +${hoursToAdd} saacadood (${yyyy}-${mm}-${dd} ${hh}:${min})!`, 'info');
  };

  // Save All Unified Campaign Config (Links, Reward, Target, Unified Timer, Winning Number)
  const handleSaveDrawConfig = async () => {
    if (!adminToken) return;
    if (adminLuckyInput === '' || Number(adminLuckyInput) < 1000 || Number(adminLuckyInput) > 10000) {
      showToast('Fadlan geli Lambarka Guusha oo u dhexeeya 1,000 ilaa 10,000.', 'error');
      return;
    }
    setSavingDrawConfig(true);
    try {
      let computedTimerEndIso: string | undefined = undefined;
      if (drawEndDate) {
        try {
          const timeClean = convertTimeTo24h(campaignEndTime);
          computedTimerEndIso = new Date(`${drawEndDate}T${timeClean}`).toISOString();
        } catch {
          computedTimerEndIso = new Date(`${drawEndDate}T23:59:59`).toISOString();
        }
      }

      const res = await fetch('/api/referral/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
        body: JSON.stringify({
          appDownloadUrl: appLink,
          facebookUrl: fbLink,
          telegramUrl: telegramLink,
          rewardAmount: String(rewardAmount),
          targetCount: Number(targetCount),
          winningLuckyNumber: adminLuckyNumber,
          drawStartDate: drawStartDate.trim(),
          drawEndDate: drawEndDate.trim(),
          campaignStartTime,
          campaignEndTime,
          countdownHours,
          countdownMinutes,
          timerEndIso: computedTimerEndIso,
          isExpired: false,
          isCampaignActive: true,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        showToast('Dhammaan xogtii ololaha, linkiyada, waqtiga iyo baqti-nasiibka si guul leh ayaa loo wada keydiyay!', 'success');
        fetchAdminData(adminToken);
      } else {
        showToast(json.error || 'Khalad ayaa dhacay', 'error');
      }
    } catch {
      showToast('Khalad ayaa dhacay', 'error');
    } finally {
      setSavingDrawConfig(false);
    }
  };

  // Restart Campaign for a new round
  const handleRestartCampaign = async () => {
    if (!adminToken) return;
    if (!confirm('Ma hubtaa inaad bilaabayso wareeg cusub oo ololaha ah? Waqtiga iyo xaaladda expired dib ayaa loo kicin doonaa.')) return;
    try {
      const res = await fetch('/api/referral/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
        body: JSON.stringify({
          isExpired: false,
          isCampaignActive: true,
          luckyDrawStatus: 'PENDING',
          winningLuckyNumber: adminLuckyNumber,
          drawStartDate: drawStartDate.trim(),
          drawEndDate: drawEndDate.trim(),
        }),
      });
      const json = await res.json();
      if (json.ok) {
        showToast('Wareeg cusub oo ololaha ah si guul leh ayaa loo bilaabay! (Campaign Active)', 'success');
        fetchAdminData(adminToken);
      } else {
        showToast(json.error || 'Khalad ayaa dhacay', 'error');
      }
    } catch {
      showToast('Khalad ayaa dhacay', 'error');
    }
  };

  // Reset Lucky Draw
  const handleResetDraw = async () => {
    if (!adminToken) return;
    if (!confirm('Ma hubtaa inaad dib u bilaabayso Baqti-Nasiibka oo aad tirtirayso guuleystihii hore?')) return;
    try {
      const res = await fetch('/api/referral/lucky-draw/reset', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
      });
      const json = await res.json();
      if (json.ok) {
        showToast('Baqti-Nasiibkii hore waa la tirtiray, waxaad bilaabi kartaa wareeg cusub.', 'info');
        fetchAdminData(adminToken);
        fetchCandidates(adminLuckyNumber, adminToken);
      }
    } catch {
      showToast('Khalad ayaa dhacay', 'error');
    }
  };

  // Fetch drill-down details when user clicks a phone number
  const handleOpenUserDrillDown = async (userId: string) => {
    setSelectedUserId(userId);
    setDrillLoading(true);
    try {
      const res = await fetch(`/api/referral?admin=true&drillUserId=${encodeURIComponent(userId)}`, {
        headers: { 'x-admin-key': adminToken },
      });
      const json = await res.json();
      if (json.ok && json.data) {
        setDrillData(json.data);
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        showToast('Ma lihid oggolaansho (Unauthorized)', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDrillLoading(false);
    }
  };

  const handleUpdatePayout = async (userId: string, newStatus: string) => {
    setUpdatingId(userId);
    try {
      const res = await fetch('/api/referral', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminToken,
        },
        body: JSON.stringify({
          action: 'UPDATE_PAYOUT',
          userId,
          payoutStatus: newStatus,
        }),
      });

      const json = await res.json();
      if (json.ok) {
        showToast('Heerka bixinta lacagta (Payout Status) waa la cusbooneysiiyay!', 'success');
        fetchAdminData();
        if (drillData && drillData.user.id === userId) {
          setDrillData({
            ...drillData,
            user: { ...drillData.user, payoutStatus: newStatus },
          });
        }
      } else if (res.status === 401) {
        setIsAuthenticated(false);
        showToast('Ma lihid oggolaansho (Unauthorized)', 'error');
      } else {
        showToast(json.error || 'Khalad ayaa dhacay', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Khalad ayaa dhacay xilliga bixinta', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCSV = () => {
    if (!data?.users.length) return;
    const headers = ['Phone', 'ReferralCode', 'Source', 'ReferredBy', 'Clicks', 'Referrals', 'Status', 'Date'];
    const rows = data.users.map((u) => [
      u.phone,
      u.referralCode,
      u.source || 'N/A',
      u.referredBy || 'Direct',
      u.clicksCount,
      u.registeredReferralsCount,
      u.payoutStatus,
      new Date(u.createdAt).toISOString(),
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `calafdoon_campaign_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredUsers = (data?.users || []).filter((u) => {
    const matchesSearch =
      u.phone.includes(searchTerm) ||
      u.referralCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.source && u.source.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'QUALIFIED' && u.registeredReferralsCount >= (data?.settings?.targetCount || 200)) ||
      (statusFilter === 'PAID' && u.payoutStatus === 'PAID') ||
      (statusFilter === 'IN_PROGRESS' && u.payoutStatus !== 'PAID');

    const matchesSource =
      sourceFilter === 'ALL' || (u.source && u.source.toLowerCase() === sourceFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col">
      {/* Top Header */}
      <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Ku noqo bogga hore"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-xl object-cover bg-white" />
              <div>
                <h1 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  {language === 'en' ? 'Calafdoon Admin & App Analytics' : 'Calafdoon Admin & App Analytics'}
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                    LIVE LOG
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">
                  {language === 'en'
                    ? 'Click any number to view detailed referrals and activity'
                    : 'Guji number kasta si aad u hesho xogtiisa buuxda'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher minimal />

            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language === 'en' ? 'Export CSV' : 'Daji CSV (Export)'}</span>
            </button>

            <button
              onClick={() => fetchAdminData()}
              disabled={loading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{language === 'en' ? 'Refresh' : 'Cusbooneysii'}</span>
            </button>

            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs font-bold border border-red-500/30 transition-all cursor-pointer"
                title={language === 'en' ? 'Sign out from admin' : 'Ka bax xisaabta admin-ka'}
              >
                <Lock className="w-3.5 h-3.5 text-red-400" />
                <span>{language === 'en' ? 'Sign Out' : 'Ka Bax'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Body */}
      {!isAuthenticated ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-800/90 backdrop-blur-md rounded-3xl p-8 border border-slate-700 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/20">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-black text-white">
                {language === 'en' ? 'Admin Portal Login' : 'Galitaanka Maamulka (Admin Portal)'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {language === 'en'
                  ? 'This area is restricted to authorized admins. Please enter Admin Secret PIN.'
                  : 'Aaggan waxaa loo oggol yahay kaliya maamulka rasmiga ah. Fadlan geli Admin Secret PIN.'}
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl font-medium">
                {authError}
              </div>
            )}

            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  required
                  placeholder={language === 'en' ? 'Enter Admin PIN...' : 'Geli Admin PIN-kaaga...'}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full px-4 py-3.5 text-center tracking-widest text-base font-bold rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-98 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {loading
                    ? (language === 'en' ? 'Verifying...' : 'Hubinayaa...')
                    : (language === 'en' ? 'VERIFY & SIGN IN' : 'XAQIIJI OO GAL')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {language === 'en'
                  ? 'Secured portal with rate-limiting and access controls'
                  : 'Nidaam ammaan ah oo xannibaya weerarrada brute-force'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-1">
        {/* Metric Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>{language === 'en' ? 'Total Users' : 'Wadarta Users-ka'}</span>
              <Users className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-2xl font-black text-white">
              {data?.stats.totalUsers.toLocaleString() || 0}
            </p>
            <p className="text-[11px] text-slate-400">
              {language === 'en' ? 'Registered phone numbers' : 'Lambarrada diiwaangashan'}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>{language === 'en' ? 'Total Clicks' : 'Wadarta Gujisyada'}</span>
              <MousePointerClick className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-white">
              {data?.stats.totalClicks.toLocaleString() || 0}
            </p>
            <p className="text-[11px] text-emerald-400">
              {language === 'en' ? 'Tracked referral clicks' : 'Link Clicks recorded'}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>{language === 'en' ? 'Conversion Rate' : 'Conversion Rate'}</span>
              <TrendingUp className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-2xl font-black text-sky-300">
              {data?.stats.conversionRate || 0}%
            </p>
            <p className="text-[11px] text-slate-400">
              {language === 'en' ? 'Click-to-signup ratio' : 'Click to Signup Ratio'}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>{language === 'en' ? `Reached ${data?.settings?.targetCount || 200} (Qualified)` : `Gaaray ${data?.settings?.targetCount || 200} (Qualified)`}</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-black text-amber-300">
              {data?.stats.qualifiedCount.toLocaleString() || 0}
            </p>
            <p className="text-[11px] text-amber-400">
              {language === 'en' ? `Qualifies for $${data?.settings?.rewardAmount || '2000'} EVC` : `U qalma $${data?.settings?.rewardAmount || '2000'} EVC`}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>{language === 'en' ? 'Paid Out' : 'La Bixiyay (Paid)'}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-black text-emerald-400">
              {data?.stats.paidCount.toLocaleString() || 0}
            </p>
            <p className="text-[11px] text-slate-400">
              {language === 'en' ? 'Winners paid via EVC Plus' : 'Macaamiisha la siiyay lacagta'}
            </p>
          </div>
        </div>

        {/* Navigation Tabs - Unified Campaign Hub & Logs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 flex-wrap">
          <button
            onClick={() => {
              setActiveTab('campaign');
              fetchCandidates(adminLuckyNumber);
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'campaign'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 ring-2 ring-amber-400/50'
                : 'text-amber-400 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-amber-500/30'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-950" />
            <span>
              {language === 'en'
                ? '🎯 Unified Campaign Hub'
                : '🎯 Maamulka Guud ee Ololaha (Unified Campaign Hub)'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {language === 'en'
              ? `Users List (${data?.users.length || 0})`
              : `Liiska Isticmaalayaasha (${data?.users.length || 0})`}
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reports'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
            <span>{language === 'en' ? 'Analytics & Reports' : 'Warbixin & Xog'}</span>
          </button>

          <button
            onClick={() => setActiveTab('clicks')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'clicks'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {language === 'en'
              ? `Live Click Logs (${data?.clicks.length || 0})`
              : `Dhaqdhaqaaqa Gujisyada (${data?.clicks.length || 0})`}
          </button>
        </div>

        {/* TAB 1: USERS LIST WITH CLICK-TO-INSPECT */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            {/* Search & Filter Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-800/60 p-3 rounded-2xl border border-slate-700">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Raadi Telefoon, Code, ama Source..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ALL">Dhammaan Sources</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Telegram">Telegram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Saaxiib">Saaxiib</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ALL">Dhammaan Xaaladaha</option>
                  <option value="IN_PROGRESS">Waa Socotaa</option>
                  <option value="QUALIFIED">Gaaray {data?.settings?.targetCount || 200}</option>
                  <option value="PAID">La Bixiyay (${data?.settings?.rewardAmount || '2000'})</option>
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-slate-800/60 rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-extrabold text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="py-3.5 px-4">Telefoonka (Guji Xogtiisa)</th>
                      <th className="py-3.5 px-4">Referral Code</th>
                      <th className="py-3.5 px-4">Source (Xagee Ka Helay)</th>
                      <th className="py-3.5 px-4">Clicks</th>
                      <th className="py-3.5 px-4">Referrals ({data?.settings?.targetCount || 200} Target)</th>
                      <th className="py-3.5 px-4">Shardi 1 & 3</th>
                      <th className="py-3.5 px-4">Baqti-Nasiib (#0-10,000)</th>
                      <th className="py-3.5 px-4">Xaaladda Payout</th>
                      <th className="py-3.5 px-4 text-right">Ficilka Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-500">
                          Wax xog ah lama helin
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => {
                        const target = data?.settings?.targetCount || 200;
                        const isQualified = u.registeredReferralsCount >= target;
                        return (
                          <tr key={u.id} className="hover:bg-slate-800/90 transition-colors">
                            <td className="py-3 px-4 font-bold text-white">
                              <button
                                onClick={() => handleOpenUserDrillDown(u.id)}
                                className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 hover:underline text-left group"
                                title="Guji si aad u hesho xogta buuxda ee number-kan"
                              >
                                <PhoneCall className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
                                <span className="font-mono text-sm">{u.phone}</span>
                                <Eye className="w-3 h-3 text-slate-500 opacity-60" />
                              </button>
                            </td>
                            <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                              {u.referralCode}
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-300">
                                {u.source || 'Lama cayimin'}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold text-white">{u.clicksCount.toLocaleString()}</div>
                              <div className="text-[10px] text-slate-400">
                                <span className="text-emerald-400 font-semibold">{u.uniqueClicksCount ?? u.clicksCount} cusub</span> ·{' '}
                                <span className="text-amber-400 font-semibold">{u.returningClicksCount ?? 0} hore</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`font-black ${
                                    isQualified ? 'text-emerald-400' : 'text-slate-300'
                                  }`}
                                >
                                  {u.registeredReferralsCount} / {target}
                                </span>
                                {isQualified && (
                                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                                    BUUXIYAY
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-1 text-[11px]">
                                <span
                                  title={u.appDownloaded ? 'App-ka wuu degsaday' : 'App-ka ma degsan'}
                                  className={`p-1 rounded-md ${
                                    u.appDownloaded
                                      ? 'bg-emerald-500/20 text-emerald-400 font-bold'
                                      : 'bg-slate-700 text-slate-500'
                                  }`}
                                >
                                  App
                                </span>
                                <span
                                  title={u.facebookFollowed ? 'Facebook wuu follow dhahay' : 'Facebook follow ma dhihin'}
                                  className={`p-1 rounded-md ${
                                    u.facebookFollowed
                                      ? 'bg-blue-500/20 text-blue-400 font-bold'
                                      : 'bg-slate-700 text-slate-500'
                                  }`}
                                >
                                  FB
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl font-mono font-black text-xs bg-amber-500/10 text-amber-400 border border-amber-500/30">
                                #{u.luckyNumber ?? '--'}
                                {u.isWinner && (
                                  <span className="text-[10px] text-amber-300 font-sans font-bold flex items-center gap-0.5 ml-1">
                                    <Trophy className="w-3 h-3 text-amber-400" />
                                    Guuleyste!
                                  </span>
                                )}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  u.payoutStatus === 'PAID'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                    : isQualified
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                    : 'bg-slate-700/60 text-slate-400'
                                }`}
                              >
                                {u.payoutStatus === 'PAID'
                                  ? 'La Bixiyay'
                                  : isQualified
                                  ? 'U Qalma Payout'
                                  : 'Socota'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              {u.payoutStatus === 'PAID' ? (
                                <button
                                  onClick={() => handleUpdatePayout(u.id, 'IN_PROGRESS')}
                                  disabled={updatingId === u.id}
                                  className="text-[11px] text-slate-400 hover:text-white underline"
                                >
                                  Ka Noqo
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleUpdatePayout(u.id, 'PAID')}
                                  disabled={updatingId === u.id}
                                  className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition-all shadow-sm disabled:opacity-50"
                                >
                                  {updatingId === u.id ? '...' : `DIR $${data?.settings?.rewardAmount || '2000'}`}
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: VISUAL REPORTS & APP ANALYSIS */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Visual Source Breakdown */}
              <div className="lg:col-span-6 bg-slate-800/70 p-6 rounded-3xl border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-emerald-400" />
                    <span>Xagee Dadku Link-ga Ka Heleen? (Traffic Analysis)</span>
                  </h3>
                  <span className="text-xs text-slate-400">Total: {data?.stats.totalUsers || 0} Users</span>
                </div>

                <div className="space-y-3 pt-2">
                  {(data?.sourceBreakdown || []).map((s) => (
                    <div key={s.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-200">{s.name}</span>
                        <span className="text-slate-400">
                          <strong className="text-white">{s.count}</strong> qof ({s.percent}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-blue-500 to-emerald-400"
                          style={{ width: `${s.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversion Funnel Analysis */}
              <div className="lg:col-span-6 bg-slate-800/70 p-6 rounded-3xl border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-sky-400" />
                    <span>Conversion Funnel (Socodka Macaamiisha)</span>
                  </h3>
                  <span className="text-xs text-sky-400 font-bold">
                    {data?.stats.conversionRate || 0}% Conversion
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-slate-400">Heerka 1: Link Clicks (Dadka soo booqday)</p>
                      <p className="text-lg font-black text-white">{data?.stats.totalClicks || 0}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-400">100% Traffic</span>
                  </div>

                  <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-slate-400">Heerka 2: Registered (Lambarkooda geliyay)</p>
                      <p className="text-lg font-black text-blue-400">{data?.stats.totalUsers || 0}</p>
                    </div>
                    <span className="text-xs font-bold text-blue-400">
                      {data?.stats.conversionRate || 0}% Clicks to Signups
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-slate-400">Heerka 3: Qualified ({data?.settings?.targetCount || 200} buuxiyay)</p>
                      <p className="text-lg font-black text-amber-300">{data?.stats.qualifiedCount || 0}</p>
                    </div>
                    <span className="text-xs font-bold text-amber-400">Diyaar u ah Payout</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top 5 Referrers Leaderboard */}
            <div className="bg-slate-800/70 p-6 rounded-3xl border border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Leaderboard: 5-ta Qof ee Ugu Referrals Badan</span>
                </h3>
                <span className="text-xs text-slate-400">Xisaabinta tooska ah</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
                {(data?.topReferrers || []).map((user, idx) => (
                  <div
                    key={user.id}
                    onClick={() => handleOpenUserDrillDown(user.id)}
                    className="bg-slate-900 p-4 rounded-2xl border border-slate-800 hover:border-blue-500 cursor-pointer transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-6 h-6 rounded-full bg-slate-800 text-[11px] font-bold text-amber-400 flex items-center justify-center">
                        #{idx + 1}
                      </span>
                      <span className="text-[10px] font-mono text-blue-400">{user.referralCode}</span>
                    </div>
                    <div>
                      <p className="font-bold text-xs text-white truncate">{user.phone}</p>
                      <p className="text-xs font-black text-emerald-400 mt-1">
                        {user.registeredReferralsCount} / {data?.settings?.targetCount || 200} Qof
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: CLICKS LOG */}
        {activeTab === 'clicks' && (
          <div className="bg-slate-800/60 rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-sm text-white">Booqashooyinkii ugu Dambeeyay ee Linkiyada</h3>
              <span className="text-xs text-slate-400">100-kii gujis ee ugu dambeeyay</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-extrabold text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Referral Code</th>
                    <th className="py-3 px-4">Qofka Iska Leh</th>
                    <th className="py-3 px-4">Nooca Booqdaha</th>
                    <th className="py-3 px-4">Visitor IP</th>
                    <th className="py-3 px-4">Device / User Agent</th>
                    <th className="py-3 px-4 text-right">Waqtiga</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {(data?.clicks || []).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        Wax gujis ah weli lama diiwaangelin
                      </td>
                    </tr>
                  ) : (
                    (data?.clicks || []).map((c) => (
                      <tr key={c.id} className="hover:bg-slate-800/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-blue-400">
                          {c.referralCode}
                        </td>
                        <td className="py-3 px-4 font-semibold text-white">
                          {c.referralUser?.phone || 'Lama helin'}
                        </td>
                        <td className="py-3 px-4">
                          {c.isNewVisitor !== false ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              Qof Cusub (Unique)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              Qof Hore (Repeat)
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-400">
                          {c.visitorIp || '127.0.0.1'}
                        </td>
                        <td className="py-3 px-4 text-[11px] text-slate-400 max-w-xs truncate">
                          {c.userAgent || 'Unknown'}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-400">
                          {new Date(c.createdAt).toLocaleTimeString()} •{' '}
                          {new Date(c.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: UNIFIED CAMPAIGN MANAGEMENT HUB (ALL-IN-ONE) */}
        {activeTab === 'campaign' && (
          <div className="space-y-6">
            {/* Winner Announcement Banner if already drawn */}
            {data?.settings?.luckyDrawStatus === 'DRAWN' && (
              <div className="p-6 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 rounded-3xl border-2 border-amber-400/60 shadow-2xl relative overflow-hidden space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-lg shrink-0">
                      #{data.settings.winningLuckyNumber}
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black border border-amber-400/30">
                        <Trophy className="w-3.5 h-3.5 text-amber-400" />
                        GUULEYSTAHA BAQTI-NASIIBKA EE MAANTA
                      </span>
                      <h3 className="text-xl font-black text-white mt-1">
                        Telefoonka: <span className="text-amber-300 font-mono">{data.settings.luckyDrawWinnerPhone || 'Lama cayimin'}</span>
                      </h3>
                      <p className="text-xs text-emerald-400 font-bold">
                        ✅ Abaalmarinta ${data.settings.rewardAmount || '2000'} EVC Plus si toos ah ayaa loogu shubay (Status: PAID)
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleResetDraw}
                    className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-white text-xs font-bold border border-slate-700 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Dib u Bilow Wareeg Cusub</span>
                  </button>
                </div>
              </div>
            )}

            {/* Status of Campaign: Active vs Expired Banner */}
            <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${
              data?.settings?.isExpired
                ? 'bg-red-500/15 border-red-500/40 text-red-200 shadow-lg shadow-red-500/10'
                : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200 shadow-lg shadow-emerald-500/10'
            }`}>
              <div className="flex items-center gap-2.5">
                <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${data?.settings?.isExpired ? 'bg-red-500 animate-ping' : 'bg-emerald-400 animate-pulse'}`} />
                <div>
                  <span className="text-xs font-black uppercase tracking-wider block">
                    {data?.settings?.isExpired ? '⏳ WAQTIGII OLOLAHA WUU DHACAY (CAMPAIGN EXPIRED)' : '🟢 OLOLAHA & BAQTI-NASIIBKU WAA FIRFIRCOON YIHIIN (ACTIVE)'}
                  </span>
                  <span className="text-[11px] text-slate-300">
                    Muddada: <strong>{drawStartDate}</strong> ilaa <strong>{drawEndDate}</strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRestartCampaign}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Bilaaw Wareeg Cusub (Restart Campaign)</span>
              </button>
            </div>

            {/* Unified Master Campaign Control Hub (All-In-One: Links, Process, Timer, Target & Lucky Draw) */}
            <div className="bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl space-y-7">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700/80 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-300 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/30 mb-2 shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Xarunta Guud ee Maamulka Ololaha (Unified Campaign Hub)</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Maamulka Ololaha, Saacadda, Linkiyada & Baqti-Nasiibka
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                    Halkan waxaad hal meel kaga maamulaysaa dhammaan linkiyada app-ka, tirada shardiga (100, 200, 300), saacadda ololaha (Hal Timer oo Midaysan), lambarka guusha (1,000-10,000), iyo qadarka abaalmarinta ($1 ilaa $3000).
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const rnd = Math.floor(Math.random() * 9001) + 1000;
                      setAdminLuckyNumber(rnd);
                      setAdminLuckyInput(String(rnd));
                      fetchCandidates(rnd);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-2 transition-all shrink-0 cursor-pointer shadow-xs"
                  >
                    <Dice5 className="w-4 h-4 text-amber-400" />
                    <span>🎲 Dooro Random (1,000-10,000)</span>
                  </button>
                </div>
              </div>

              {/* 4 CORE PILLARS IN A CLEAN GRID */}
              <div className="space-y-6">
                {/* PILLAR 1 & 2: WINNING NUMBER & REWARD AMOUNT ($1 - $3000) */}
                <div>
                  <h4 className="text-xs font-black text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-amber-400" />
                    <span>1. Baqti-Nasiibka & Qadarka Abaalmarinta ($1 ilaa $3000)</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Winning Number (1,000 - 10,000) */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-amber-300 flex items-center justify-between">
                        <span>Lambarka Guusha (1,000 - 10,000) *</span>
                        <button
                          type="button"
                          onClick={() => {
                            const rnd = Math.floor(Math.random() * 9001) + 1000;
                            setAdminLuckyNumber(rnd);
                            setAdminLuckyInput(String(rnd));
                            fetchCandidates(rnd);
                          }}
                          className="text-[11px] text-amber-400 hover:text-white underline font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Dice5 className="w-3 h-3" />
                          <span>Dooro Random</span>
                        </button>
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="1000"
                        value={adminLuckyInput}
                        onChange={(e) => {
                          const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                          const cleaned = digitsOnly.replace(/^0+(?=\d)/, '');
                          if (cleaned === '') {
                            setAdminLuckyInput('');
                            return;
                          }
                          const parsed = Number(cleaned);
                          const capped = Math.min(10000, parsed);
                          const display = parsed > 10000 ? '10000' : cleaned;
                          setAdminLuckyInput(display);
                          setAdminLuckyNumber(capped);
                          if (capped >= 1000) {
                            fetchCandidates(capped);
                          }
                        }}
                        onBlur={() => {
                          if (adminLuckyInput === '') {
                            setAdminLuckyInput('1000');
                            setAdminLuckyNumber(1000);
                            fetchCandidates(1000);
                            return;
                          }
                          const parsed = Number(adminLuckyInput);
                          const clamped = isNaN(parsed) ? 1000 : Math.max(1000, Math.min(10000, parsed));
                          setAdminLuckyNumber(clamped);
                          setAdminLuckyInput(String(clamped));
                          fetchCandidates(clamped);
                        }}
                        className="w-full px-4 py-3 text-center text-2xl font-black font-mono rounded-xl bg-slate-950 border-2 border-amber-500/70 text-amber-400 focus:outline-none focus:border-amber-400 shadow-inner"
                      />
                      <p className="text-[11px] text-slate-400">Geli lambar u dhexeeya 1,000 ilaa 10,000 ama riix Random</p>
                    </div>

                    {/* Reward Amount ($1 to $3000) */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-emerald-300 flex items-center justify-between">
                        <span>Qadarka Abaalmarinta ($1 ilaa $3000) *</span>
                        <span className="text-[10px] text-emerald-400 font-mono">EVC Plus</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-400 font-black text-xl">$</span>
                        <input
                          type="number"
                          min={1}
                          max={5000}
                          value={rewardAmount}
                          onChange={(e) => setRewardAmount(e.target.value)}
                          placeholder="2000"
                          className="w-full pl-9 pr-4 py-3 text-xl font-black font-mono rounded-xl bg-slate-950 border-2 border-emerald-500/70 text-emerald-400 focus:outline-none focus:border-emerald-400 shadow-inner"
                        />
                      </div>
                      <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                        {['200', '500', '1000', '2000', '3000'].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setRewardAmount(amt)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                              rewardAmount === amt
                                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                            }`}
                          >
                            ${amt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PILLAR 3: HAL TIMER OO MIDAYSAN (CAMPAIGN TIMER & COUNTDOWN TIMER MANAGEMENT) */}
                <div className="pt-2 border-t border-slate-800">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                    <h4 className="text-xs font-black text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-sky-400" />
                      <span>2. Hal Timer oo Midaysan (Campaign & Countdown Timer)</span>
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      Hal meel oo keliya ayaa saacadda iyo taariikhda laga maamulayaa
                    </span>
                  </div>

                  {/* Campaign Start / End & Countdown Hours / Minutes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    {/* Start Date */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        <span>Taariikhda Bilowga (Start Date)</span>
                      </label>
                      <input
                        type="date"
                        value={drawStartDate}
                        onChange={(e) => setDrawStartDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    {/* Start Time */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1">
                        Waqtiga Bilowga (Campaign Start Time)
                      </label>
                      <input
                        type="text"
                        placeholder="08:00 AM"
                        value={campaignStartTime}
                        onChange={(e) => setCampaignStartTime(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                      />
                      <div className="flex items-center gap-1 mt-1">
                        {['08:00 AM', '09:00 AM', '12:00 PM'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setCampaignStartTime(t)}
                            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* End Date */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                        <span>Taariikhda Dhammaadka (End Date)</span>
                      </label>
                      <input
                        type="date"
                        value={drawEndDate}
                        onChange={(e) => setDrawEndDate(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-bold rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-400"
                      />
                    </div>

                    {/* End Time */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1">
                        Waqtiga Dhammaadka (Campaign End Time)
                      </label>
                      <input
                        type="text"
                        placeholder="11:59 PM"
                        value={campaignEndTime}
                        onChange={(e) => setCampaignEndTime(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-red-400"
                      />
                      <div className="flex items-center gap-1 mt-1">
                        {['11:59 PM', '06:00 PM', '12:00 AM'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setCampaignEndTime(t)}
                            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Countdown Hours */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1">
                        Saacadaha Tirinta (Countdown Hours)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={168}
                        placeholder="24"
                        value={countdownHours}
                        onChange={(e) => setCountdownHours(Number(e.target.value))}
                        className="w-full px-3 py-2 text-xs font-mono font-bold rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-400"
                      />
                      <p className="text-[10px] text-slate-400 mt-0.5">Tirada saacadaha tirintu ka bilaabanto (e.g. 24 saac)</p>
                    </div>

                    {/* Countdown Minutes */}
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 mb-1">
                        Daqiiqadaha Tirinta (Countdown Minutes)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={59}
                        placeholder="59"
                        value={countdownMinutes}
                        onChange={(e) => setCountdownMinutes(Number(e.target.value))}
                        className="w-full px-3 py-2 text-xs font-mono font-bold rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-sky-400"
                      />
                      <p className="text-[10px] text-slate-400 mt-0.5">Tirada daqiiqadaha tirintu ka bilaabanto (e.g. 59 daqiiqo)</p>
                    </div>

                    {/* Quick Preset Buttons & Auto-Calculate for Timer */}
                    <div className="sm:col-span-2 flex flex-col justify-center gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          Qabasho Degdeg ah (Quick Presets):
                        </span>
                        <button
                          type="button"
                          onClick={calculateDurationFromDates}
                          className="px-2.5 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600/50 text-sky-300 hover:text-white border border-sky-500/40 text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
                          title="Si toos ah uga xisaabi inta saac u dhaxaysa Start & End"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>🔄 Toos u Xisaabi (Auto Calc)</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {[
                          { label: '+6 Saac', hours: 6 },
                          { label: '+12 Saac', hours: 12 },
                          { label: '+24 Saac', hours: 24 },
                          { label: '+3 Maalmood', hours: 72 },
                          { label: '+7 Maalmood', hours: 168 },
                        ].map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => setPresetDuration(p.hours)}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-950 text-slate-300 hover:text-white border border-slate-700 text-[10px] font-bold transition-all shadow-xs cursor-pointer"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Live Unified Timer Status Summary Banner */}
                    <div className="sm:col-span-2 lg:col-span-4 p-3.5 bg-slate-950/80 rounded-xl border border-sky-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold shrink-0">
                          ⏰
                        </div>
                        <div>
                          <p className="font-bold text-white">
                            Muddada Ololaha: <span className="text-emerald-400 font-mono">{drawStartDate} ({campaignStartTime})</span> ilaa <span className="text-red-400 font-mono">{drawEndDate} ({campaignEndTime})</span>
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Tirinta Saacadda (Countdown): <strong className="text-sky-300 font-mono">{countdownHours} Saac & {countdownMinutes} Daqiiqo</strong> laga bilaabay.
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-500/30 shrink-0">
                        ✓ Hal Meel oo Midaysan
                      </span>
                    </div>
                  </div>
                </div>

                {/* PILLAR 4: TIRADA SHARDIGA (TARGET COUNT: 1 ILA 100, 200, 300) & LINKIYADA */}
                <div className="pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-black text-indigo-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-indigo-400" />
                    <span>3. Tirada Shardiga (Target Count: 100, 200, 300...) & Linkiyada Ololaha</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Target Count (100, 200, 300) */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-indigo-300 flex items-center justify-between">
                        <span>Tirada Shardiga (Target Count) *</span>
                        <span className="text-[10px] text-indigo-400 font-mono">Qof</span>
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={2000}
                        value={targetCount}
                        onChange={(e) => setTargetCount(Number(e.target.value))}
                        placeholder="200"
                        className="w-full px-4 py-2.5 text-lg font-black font-mono rounded-xl bg-slate-950 border-2 border-indigo-500/70 text-indigo-400 focus:outline-none focus:border-indigo-400"
                      />
                      <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                        {[100, 200, 300, 500].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTargetCount(t)}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-colors ${
                              targetCount === t
                                ? 'bg-indigo-500 text-white border-indigo-400 font-black'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                            }`}
                          >
                            {t} Qof
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* App Link (Google Play) */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                        <span>1. Link-ga Play Store App *</span>
                      </label>
                      <input
                        type="url"
                        value={appLink}
                        onChange={(e) => setAppLink(e.target.value)}
                        placeholder="https://play.google.com/store/apps/details?id=app.calafdoon.so"
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white font-mono focus:outline-none focus:border-blue-500"
                      />
                      <p className="text-[10px] text-slate-400">Badhanka "KALA DEG PLAY STORE"</p>
                    </div>

                    {/* Facebook Link */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <ThumbsUp className="w-3.5 h-3.5 text-blue-400" />
                        <span>2. Link-ga Bogga Facebook *</span>
                      </label>
                      <input
                        type="url"
                        value={fbLink}
                        onChange={(e) => setFbLink(e.target.value)}
                        placeholder="https://www.facebook.com/share/197rU6G3BX/"
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white font-mono focus:outline-none focus:border-blue-500"
                      />
                      <p className="text-[10px] text-slate-400">Badhanka "FUR BOGGA FACEBOOK"</p>
                    </div>

                    {/* Telegram Link (Optional) */}
                    <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                      <label className="block text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Send className="w-3.5 h-3.5 text-sky-400" />
                        <span>3. Link-ga Telegram (Ikhtiyaari)</span>
                      </label>
                      <input
                        type="url"
                        value={telegramLink}
                        onChange={(e) => setTelegramLink(e.target.value)}
                        placeholder="https://t.me/calafdoon"
                        className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white font-mono focus:outline-none focus:border-blue-500"
                      />
                      <p className="text-[10px] text-slate-400">Channel ama Group-ka rasmiga ah</p>
                    </div>
                  </div>
                </div>

                {/* MASTER ACTION BUTTONS: SAVE ALL SETTINGS VS ANNOUNCE WINNER */}
                <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={savingDrawConfig}
                    onClick={handleSaveDrawConfig}
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 text-white text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-500/20 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4 text-white" />
                    <span>{savingDrawConfig ? 'Keydinayaa...' : '💾 SAVE LINKS & TERMS (KEYDI DHAMMAAN HABAYNTA)'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={drawingWinner}
                    onClick={() => handleDrawWinner(adminLuckyNumber)}
                    className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 text-slate-950 text-xs sm:text-sm font-black uppercase tracking-wider shadow-xl shadow-amber-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Trophy className="w-4 h-4 text-slate-950" />
                    <span>{drawingWinner ? 'Shaacinayaa...' : `🎉 ANNOUNCE WINNER (#${adminLuckyInput || '--'}) & DIR $` + (rewardAmount || '2000') + ' EVC PLUS'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Candidates Inspection Section */}
            <div className="bg-slate-800/60 rounded-3xl border border-slate-700 overflow-hidden shadow-lg p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-400" />
                    <span>Dadka Shuruudaha Buuxiyay ee U Tartamaya Baqti-Nasiibka</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Kaliya dadka App-ka la degay, Facebook follow dhahay, oo buuxiyay {data?.settings?.targetCount || 200}. Nidaamka kala-saarka: 1) Lambarka guusha 2) Ugu Referrals badan 3) Ugu Gujisyada badan 4) Qofkii ugu horreeyay.
                  </p>
                </div>
                <button
                  onClick={() => fetchCandidates(adminLuckyNumber)}
                  disabled={loadingCandidates}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white text-xs flex items-center gap-1.5 border border-slate-800"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingCandidates ? 'animate-spin' : ''}`} />
                  <span>Cusboonaysii</span>
                </button>
              </div>

              {loadingCandidates ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  Xisaabinaya dadka u qalma baqti-nasiibka...
                </div>
              ) : candidates.length === 0 ? (
                <div className="py-10 text-center space-y-2 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <p className="text-slate-400 text-xs">
                    Weli ma jiro user dhammaan shuruudihii buuxiyay.
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    (Marka users-ku ay buuxiyaan 200 oo ay shuruudaha kale dhammeeyaan, halkan ayay toos uga soo muuqanayaan).
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {candidates.map((c, idx) => {
                    const isSelected = c.luckyNumber === adminLuckyNumber;
                    return (
                      <div
                        key={c.id}
                        className={`p-4 rounded-2xl border transition-all space-y-3 ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-400 shadow-md shadow-amber-500/10'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-3 py-1 rounded-xl font-mono font-black text-sm ${
                                isSelected
                                  ? 'bg-amber-400 text-slate-950 animate-pulse'
                                  : 'bg-slate-800 text-amber-400'
                              }`}
                            >
                              #{c.luckyNumber ?? '--'}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 font-bold">
                              #{idx + 1}
                            </span>
                          </div>

                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            ✓ Shuruudo Buuxa
                          </span>
                        </div>

                        <div>
                          <p className="text-sm font-bold text-white font-mono">{c.phone}</p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            Referrals: <strong className="text-emerald-400">{c.registeredReferralsCount || 0}</strong> / {data?.settings?.targetCount || 200} • Clicks: <strong className="text-sky-400">{c.uniqueClicksCount || c.clicksCount || 0}</strong>
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            Waqtiga: {new Date(c.createdAt).toLocaleDateString()} {new Date(c.createdAt).toLocaleTimeString()}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                          <span className="text-[10px] text-slate-500">
                            {isSelected ? '🎯 Lambarkan waa la doortay' : `Kala duwanaansho: ${c.distanceFromWinning}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedWinnerPhone(c.phone);
                              handleDrawWinner(c.luckyNumber ?? adminLuckyNumber, c.phone);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition-all shadow-xs"
                          >
                            <span>Dooro & Dir ${rewardAmount || '2000'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      )}

      {/* USER DETAIL DRILL-DOWN MODAL */}
      {selectedUserId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 rounded-3xl max-w-3xl w-full border border-slate-700 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-white">
                    Faahfaahinta Macaamilka: {drillData?.user.phone || 'Loading...'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Code: <span className="font-mono text-blue-400">{drillData?.user.referralCode}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedUserId(null);
                  setDrillData(null);
                }}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {drillLoading ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  Xogta qofkan ayaa la soo rarayaa...
                </div>
              ) : drillData ? (
                <>
                  {/* Status & Key Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700">
                      <p className="text-[11px] text-slate-400">Xagee Ka Helay</p>
                      <p className="text-sm font-bold text-white mt-1">{drillData.user.source || 'Lama garan'}</p>
                    </div>

                    <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700">
                      <p className="text-[11px] text-slate-400">Tirada Gujisyada</p>
                      <p className="text-sm font-bold text-emerald-400 mt-1">
                        {drillData.user.clicksCount} clicks
                      </p>
                    </div>

                    <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700">
                      <p className="text-[11px] text-slate-400">Dadka uu Keenay</p>
                      <p className="text-sm font-bold text-blue-400 mt-1">
                        {drillData.user.registeredReferralsCount} / {data?.settings?.targetCount || 200}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-800 rounded-2xl border border-slate-700">
                      <p className="text-[11px] text-slate-400">Xaaladda Payout</p>
                      <p className="text-xs font-black text-amber-400 mt-1 uppercase">
                        {drillData.user.payoutStatus}
                      </p>
                    </div>
                  </div>

                  {/* Tasks Verification Status */}
                  <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${drillData.user.appDownloaded ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                      <span>Shardi 1: App Downloaded ({drillData.user.appDownloaded ? 'Haa' : 'Maya'})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${drillData.user.facebookFollowed ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                      <span>Shardi 3: Facebook Followed ({drillData.user.facebookFollowed ? 'Haa' : 'Maya'})</span>
                    </div>
                  </div>

                  {/* Referred Friends Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-400" />
                      <span>Dadka Is-diiwaangeliyay ee Qofkan Soo Maray ({drillData.referredFriends.length})</span>
                    </h4>

                    {drillData.referredFriends.length === 0 ? (
                      <p className="text-xs text-slate-500 bg-slate-950 p-4 rounded-xl text-center border border-slate-800">
                        Weli qofna isma diiwaangelin link-ga qofkan
                      </p>
                    ) : (
                      <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden max-h-48 overflow-y-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase border-b border-slate-800">
                            <tr>
                              <th className="py-2.5 px-3">Telefoonka</th>
                              <th className="py-2.5 px-3">Source</th>
                              <th className="py-2.5 px-3">App Downloaded</th>
                              <th className="py-2.5 px-3 text-right">Waqtiga</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800 text-slate-300">
                            {drillData.referredFriends.map((f) => (
                              <tr key={f.id} className="hover:bg-slate-900">
                                <td className="py-2 px-3 font-mono font-bold text-white">{f.phone}</td>
                                <td className="py-2 px-3">{f.source || 'N/A'}</td>
                                <td className="py-2 px-3">
                                  {f.appDownloaded ? (
                                    <span className="text-emerald-400 font-bold">✓ Haa</span>
                                  ) : (
                                    <span className="text-slate-500">Maya</span>
                                  )}
                                </td>
                                <td className="py-2 px-3 text-right text-slate-400 text-[11px]">
                                  {new Date(f.createdAt).toLocaleDateString()}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      Haddii uu {data?.settings?.targetCount || 200} buuxiyo, waxaad ku calaamadeyn kartaa in ${data?.settings?.rewardAmount || '2000'} EVC Plus loo diray.
                    </p>

                    <div className="flex gap-2">
                      {drillData.user.payoutStatus !== 'PAID' ? (
                        <button
                          onClick={() => handleUpdatePayout(drillData.user.id, 'PAID')}
                          disabled={updatingId === drillData.user.id}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md disabled:opacity-50"
                        >
                          {updatingId === drillData.user.id ? 'Hagajinayaa...' : `CALAAMADEE PAID ($${data?.settings?.rewardAmount || '2000'} LA BIXIYAY)`}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUpdatePayout(drillData.user.id, 'IN_PROGRESS')}
                          disabled={updatingId === drillData.user.id}
                          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                        >
                          Ka Noqo
                        </button>
                      )}
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* Floating Somali Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold ${
              toast.type === 'success'
                ? 'bg-emerald-950 border-emerald-500/50 text-emerald-300'
                : toast.type === 'error'
                ? 'bg-red-950 border-red-500/50 text-red-300'
                : toast.type === 'warning'
                ? 'bg-amber-950 border-amber-500/50 text-amber-300'
                : 'bg-blue-950 border-blue-500/50 text-blue-300'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : toast.type === 'error' ? (
              <Lock className="w-4 h-4 text-red-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <span className="max-w-xs">{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="p-1 hover:opacity-75 transition-opacity rounded-full ml-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Admin Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-500">
        Calafdoon Campaign Management & Audit Log — 2026
      </footer>
    </div>
  );
}

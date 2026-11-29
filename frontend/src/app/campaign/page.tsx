'use client';

import React, { useState, useEffect } from 'react';
import {
  Gift,
  Sparkles,
  Clock,
  CheckCircle2,
  Users,
  ThumbsUp,
  MessageCircle,
  Share2,
  ArrowRight,
  ShieldCheck,
  Send,
  Heart,
  ChevronRight,
  Award,
  Flame,
} from 'lucide-react';
import { useLanguage, LanguageSwitcher } from '@/context/LanguageContext';

interface CommentItem {
  id: string;
  name: string;
  avatar: string;
  text: string;
  timeAgo: string;
  likes: number;
  userLiked?: boolean;
}

export default function CampaignPage() {
  const { language } = useLanguage();
  // Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Wizard Steps (0: Intro, 1: Question 1, 2: Question 2, 3: Form, 4: Success)
  const [step, setStep] = useState(0);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Comments state
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: '1',
      name: 'Abdikadir Siciid Cali',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      text: 'Aad baan ugu farxay fursaddan! Hambalyo, durbadiiba waan ka faa\'iidaystay oo waa dhab!',
      timeAgo: '4 daqiiqo ka hor',
      likes: 84,
    },
    {
      id: '2',
      name: 'Sahra Maxamed Cismaan',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
      text: 'Masha Allah, waan ku guuleystay ka qaybgalka ololahan. Mahadsanidiin dhammaan kooxda howshan wada!',
      timeAgo: '12 daqiiqo ka hor',
      likes: 129,
    },
    {
      id: '3',
      name: 'Mustafe Cabdi Xasan',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      text: 'Waa dalabkii ugu fiicnaa ee aan toddobaadkan arko. Asxaabtaydana waan la wadaagay.',
      timeAgo: '28 daqiiqo ka hor',
      likes: 62,
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [newCommenterName, setNewCommenterName] = useState('');
  const [totalLikes, setTotalLikes] = useState(26480);
  const [hasLikedCampaign, setHasLikedCampaign] = useState(false);

  const handleLikeCampaign = () => {
    if (hasLikedCampaign) {
      setTotalLikes((prev) => prev - 1);
      setHasLikedCampaign(false);
    } else {
      setTotalLikes((prev) => prev + 1);
      setHasLikedCampaign(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const item: CommentItem = {
      id: Date.now().toString(),
      name: newCommenterName.trim() || 'Macaamil Cusub',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      text: newComment.trim(),
      timeAgo: 'Hadda',
      likes: 1,
      userLiked: true,
    };

    setComments([item, ...comments]);
    setNewComment('');
    setNewCommenterName('');
  };

  const toggleCommentLike = (id: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const liked = !c.userLiked;
          return {
            ...c,
            userLiked: liked,
            likes: liked ? c.likes + 1 : c.likes - 1,
          };
        }
        return c;
      })
    );
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 text-white text-xs py-2 px-4 text-center font-semibold flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 mx-auto">
          <Flame className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>
            {language === 'en'
              ? 'SPECIAL CAMPAIGN: Limited-time offers & rewards — Claim Now!'
              : 'OLOLE GAAR AH: Dalabyo iyo Abaalmarinno Kooban — Ka Faa\'iidayso Hadda!'}
          </span>
        </div>
        <LanguageSwitcher minimal className="hidden sm:inline-flex" />
      </div>

      {/* Main Campaign Container (Mobile-first app wrapper) */}
      <div className="max-w-xl mx-auto bg-white min-h-screen shadow-xl border-x border-slate-200 flex flex-col">
        {/* Campaign Hero Banner */}
        <div className="relative bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 text-white p-6 overflow-hidden">
          {/* Background circles */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber-500/20 rounded-full blur-2xl" />

          {/* Brand & Badge */}
          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Gift className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h1 className="font-extrabold text-base tracking-tight leading-none text-white">
                  {language === 'en' ? 'SPECIAL CAMPAIGN' : 'OLOLAHA GAARKA AH'}
                </h1>
                <p className="text-[10px] text-emerald-200 font-medium">Promotional Campaign 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher minimal className="sm:hidden" />
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                {language === 'en' ? 'OFFICIAL OFFER' : 'DALAB RASMI AH'}
              </span>
            </div>
          </div>

          {/* Main Title & Offer Card */}
          <div className="relative z-10 text-center py-4 space-y-3">
            <div className="inline-block bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-semibold text-emerald-100">
              {language === 'en' ? '🎉 Celebration & Special Rewards' : '🎉 Dabaaldegga & Fursadaha Macaamiisha'}
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {language === 'en' ? (
                <>
                  Join The Campaign & Get{' '}
                  <span className="text-amber-300 underline decoration-amber-400/50">
                    Special Rewards & Gifts!
                  </span>
                </>
              ) : (
                <>
                  Ka Qaybqaado Ololaha oo Hel{' '}
                  <span className="text-amber-300 underline decoration-amber-400/50">
                    Fursado & Hadiyado Gaar ah!
                  </span>
                </>
              )}
            </h2>

            <p className="text-xs sm:text-sm text-emerald-100 max-w-md mx-auto leading-relaxed">
              {language === 'en'
                ? 'Take advantage of this limited offer by answering 2 quick questions to qualify for the special prize pool.'
                : 'Ka faa\'iidayso fursaddan kooban adigoo ka jawaabaya 2 su\'aalood oo fudud si aad ugu biirto liiska macaamiisha nasiibka leh.'}
            </p>

            {/* Countdown Badge */}
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs text-white">
              <Clock className="w-4 h-4 text-amber-300" />
              <span>{language === 'en' ? 'Time Left:' : 'Waqtiga Haray:'}</span>
              <span className="font-mono font-bold text-amber-300">
                {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Campaign Action Wizard Box */}
        <div className="p-6 bg-slate-50 border-b border-slate-200">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
            {step === 0 && (
              <div className="text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    {language === 'en' ? 'Are you ready to participate?' : 'Diyaar ma u tahay inaad ka faa\'iidaysato?'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {language === 'en'
                      ? 'You can complete your entry in just under 1 minute.'
                      : 'Keliya 1 daqiiqo gudahood ayaad ku dhammaystiri kartaa ka qaybgalkaaga.'}
                  </p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-transform transform active:scale-95 cursor-pointer"
                >
                  <span>{language === 'en' ? 'PARTICIPATE NOW' : 'KA QAYBQAADO HADDA'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>{language === 'en' ? 'QUESTION 1 / 2' : 'SU\'AASHA 1 / 2'}</span>
                  <span>50%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-1/2 rounded-full" />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {language === 'en'
                    ? 'Select your current city or region:'
                    : 'Magaalada ama gobolka aad ku nooshahay ka dooro:'}
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { so: 'Muqdisho', en: 'Mogadishu' },
                    { so: 'Hargeysa', en: 'Hargeisa' },
                    { so: 'Garowe', en: 'Garowe' },
                    { so: 'Kismaayo', en: 'Kismayo' },
                    { so: 'Nairobi', en: 'Nairobi' },
                    { so: 'Qurbaha kale', en: 'Diaspora (Other)' },
                  ].map((cityObj) => (
                    <button
                      key={cityObj.so}
                      onClick={() => {
                        setSelectedCity(language === 'en' ? cityObj.en : cityObj.so);
                        setStep(2);
                      }}
                      className={`p-3 text-xs font-semibold rounded-xl border text-left transition-all cursor-pointer ${
                        selectedCity === (language === 'en' ? cityObj.en : cityObj.so)
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {language === 'en' ? cityObj.en : cityObj.so}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>{language === 'en' ? 'QUESTION 2 / 2' : 'SU\'AASHA 2 / 2'}</span>
                  <span>100%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-full rounded-full" />
                </div>
                <h4 className="font-bold text-sm text-slate-900">
                  {language === 'en' ? 'Service you are most interested in:' : 'Adeegga aad sida gaarka ah u xiisaynayso:'}
                </h4>
                <div className="space-y-2">
                  {[
                    { so: 'Adeegyada Guurka & Qoyska', en: 'Matrimony & Family Building' },
                    { so: 'Waxbarashada & Tababarrada', en: 'Education & Professional Training' },
                    { so: 'Tiknoolajiyada & App-yada', en: 'Technology & Mobile Apps' },
                    { so: 'Abaalmarinnada & Fursadaha Shaqo', en: 'Rewards & Opportunities' },
                  ].map((optObj) => (
                    <button
                      key={optObj.so}
                      onClick={() => {
                        setSelectedOption(language === 'en' ? optObj.en : optObj.so);
                        setStep(3);
                      }}
                      className="w-full p-3 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:border-emerald-400 text-left flex items-center justify-between cursor-pointer"
                    >
                      <span>{language === 'en' ? optObj.en : optObj.so}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleFinalSubmit} className="space-y-4">
                <div className="text-center">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    {language === 'en' ? '✓ Questions completed!' : '✓ Su\'aalihii waa dhammaystirmeen!'}
                  </span>
                  <h4 className="font-bold text-base text-slate-900 mt-2">
                    {language === 'en' ? 'Enter Your Name & Phone Number' : 'Geli Magacaaga & Telefoonkaaga'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {language === 'en' ? 'To verify and contact you for your entry' : 'Si lagula soo xiriiro xaqiijinta dalabkaaga'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === 'en' ? 'Full Name *' : 'Magacaaga oo buuxa *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'en' ? 'e.g. Ahmed Ali Farah' : 'Tusaale: Axmed Cali Faarax'}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === 'en' ? 'Phone Number (WhatsApp or Call) *' : 'Lambarka Telefoonka (WhatsApp ama Call) *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+252 61 XXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting
                    ? (language === 'en' ? 'Submitting...' : 'Xaqiijinayaa...')
                    : (language === 'en' ? 'CONFIRM & SUBMIT' : 'XAQIIJI OO DIR CODSI')}
                </button>
              </form>
            )}

            {step === 4 && (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">
                  {language === 'en' ? `Congratulations, ${fullName || 'Valued User'}!` : `Hambalyo, ${fullName || 'Macaamil'}!`}
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  {language === 'en'
                    ? `Your details were registered successfully. Our team will reach out to ${phone} with verification and reward details.`
                    : `Xogtaadii si guul leh ayaa loo diiwaangeliyay. Kooxdayada ayaa kugu soo wargelin doonta lambarkaaga ${phone} faahfaahinta dalabka iyo hadiyadahaaga.`}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => setStep(0)}
                    className="px-6 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200 cursor-pointer"
                  >
                    {language === 'en' ? 'Restart' : 'Dib u bilow'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Social Metrics Bar */}
        <div className="px-6 py-3 bg-white border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="p-1 rounded-full bg-blue-500 text-white">
              <ThumbsUp className="w-3 h-3" />
            </span>
            <span className="font-bold text-slate-700">{totalLikes.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-4">
            <span>{comments.length} Faallooyin</span>
            <span>4.8K La wadaagay</span>
          </div>
        </div>

        {/* Social Action Buttons (Like, Comment, Share) */}
        <div className="px-6 py-2 bg-white border-b border-slate-200 flex items-center justify-around text-xs font-semibold text-slate-600">
          <button
            onClick={handleLikeCampaign}
            className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-slate-100 transition-colors ${
              hasLikedCampaign ? 'text-blue-600 font-bold' : ''
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{hasLikedCampaign ? 'Waad ka heshay' : 'Ka Hel'}</span>
          </button>

          <button
            onClick={() => {
              const el = document.getElementById('comment-input');
              el?.focus();
            }}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Faallo Dhiibo</span>
          </button>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Ololaha Gaarka ah',
                  url: window.location.href,
                });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Link-ga waa la koobiyay!');
              }
            }}
            className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>La Wadaag</span>
          </button>
        </div>

        {/* Comments / Social Proof Section */}
        <div className="p-6 bg-slate-50 flex-1 space-y-4">
          <h4 className="font-bold text-xs text-slate-700 tracking-wide uppercase">
            Faallooyinka Macaamiisha ({comments.length})
          </h4>

          {/* New Comment Input */}
          <form
            onSubmit={handleAddComment}
            className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm space-y-2"
          >
            <input
              type="text"
              placeholder="Magacaaga (Ikhtiyaari)..."
              value={newCommenterName}
              onChange={(e) => setNewCommenterName(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <div className="flex gap-2">
              <input
                id="comment-input"
                type="text"
                placeholder="Qor faalladaada halkan..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-3">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-8 h-8 rounded-full object-cover shrink-0 mt-1 border border-slate-200"
                />
                <div className="flex-1">
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
                    <p className="font-bold text-xs text-slate-900 leading-tight">{c.name}</p>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">{c.text}</p>
                  </div>

                  <div className="flex items-center gap-4 text-[10px] text-slate-400 mt-1 px-2 font-medium">
                    <button
                      onClick={() => toggleCommentLike(c.id)}
                      className={`hover:text-slate-600 ${c.userLiked ? 'text-blue-600 font-bold' : ''}`}
                    >
                      {c.userLiked ? 'Liked' : 'Like'} ({c.likes})
                    </button>
                    <span>•</span>
                    <button className="hover:text-slate-600">Reply</button>
                    <span>•</span>
                    <span>{c.timeAgo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security / Trust Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 text-center space-y-1.5 text-[11px] text-slate-500">
          <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Badbaado & Xog Dhowran</span>
          </div>
          <p>© 2026 Ololaha Suuq-geynta. Dhammaan xuquuqda waa dhowran yihiin.</p>
        </div>
      </div>
    </div>
  );
}


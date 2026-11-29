'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { FilterSidebar } from '@/components/FilterSidebar';
import { ProfileCard } from '@/components/ProfileCard';
import { ProfileModal } from '@/components/ProfileModal';
import { CreateProfileModal } from '@/components/CreateProfileModal';
import { MatchRequestModal } from '@/components/MatchRequestModal';
import { ProfileDTO, FilterParams } from '@/models/types';
import { Heart, ShieldCheck, Users, Search, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function HomePage() {
  const { language, t } = useLanguage();
  const [profiles, setProfiles] = useState<ProfileDTO[]>([]);
  const [stats, setStats] = useState({ total: 0, males: 0, females: 0, verified: 0 });
  const [filters, setFilters] = useState<FilterParams>({});
  const [loading, setLoading] = useState(true);

  const [selectedProfile, setSelectedProfile] = useState<ProfileDTO | null>(null);
  const [requestTargetProfile, setRequestTargetProfile] = useState<ProfileDTO | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const fetchProfiles = useCallback(async (f: FilterParams = filters) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (f.gender) query.set('gender', f.gender);
      if (f.minAge) query.set('minAge', String(f.minAge));
      if (f.maxAge) query.set('maxAge', String(f.maxAge));
      if (f.city) query.set('city', f.city);
      if (f.country) query.set('country', f.country);
      if (f.religiousCommitment) query.set('religiousCommitment', f.religiousCommitment);
      if (f.maritalStatus) query.set('maritalStatus', f.maritalStatus);
      if (f.clanHeritage) query.set('clanHeritage', f.clanHeritage);
      if (f.search) query.set('search', f.search);

      const res = await fetch(`/api/profiles?${query.toString()}`);
      const json = await res.json();
      if (json.ok) {
        setProfiles(json.data);
        if (json.stats) setStats(json.stats);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProfiles(filters);
  }, [fetchProfiles, filters]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/40 via-white to-slate-50 flex flex-col font-sans">
      <Navbar onOpenCreate={() => setIsCreateOpen(true)} stats={stats} />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-10 px-4 sm:px-6 lg:px-8 border-b border-rose-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'en'
                  ? 'Halal matrimony platform for Somalis worldwide'
                  : 'Madal Halal ah oo loogu talagalay guurka Soomaalida'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              {language === 'en' ? (
                <>
                  Find Your Life Partner Through{' '}
                  <span className="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 bg-clip-text text-transparent">
                    Halal Islamic Principles
                  </span>
                </>
              ) : (
                <>
                  Hel Qofkii Nolosha kula Wadaagi Lahaa{' '}
                  <span className="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 bg-clip-text text-transparent">
                    Hanaan Xalaal ah
                  </span>
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {language === 'en'
                ? 'Calafdoon connects Somali sisters and brothers seeking marriage, with filters for age, location, religious commitment, values, and guardian (Wali) contact with protected privacy.'
                : 'Calafdoon waxay isku xirtaa gabdhaha iyo wiilasha Soomaaliyeed ee diyaar u ah guurka, adigoo dooran kara da\'da, magaalada, diinta, qabiilka/dhaqanka iyo mas\'uulka (Wali) oo sawiraduna xijaaban yihiin ilaa oggolaansho la helo.'}
            </p>

            {/* Quick Metrics */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-100">
                <Users className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-semibold text-gray-700">
                  {stats.total} {language === 'en' ? 'Candidates' : 'Musharax'}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-semibold text-gray-700">
                  {language === 'en' ? '100% Halal & Verified' : '100% Halal & La Xaqiijiyay'}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-100">
                <Heart className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-semibold text-gray-700">
                  {language === 'en' ? 'Guardian (Wali) System' : "Xiriirka Mas'uulka (Wali)"}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Promo Box */}
          <div className="w-full md:w-80 bg-gradient-to-br from-rose-500 to-amber-600 text-white p-6 rounded-3xl shadow-xl shadow-rose-200/50 space-y-4">
            <h3 className="font-bold text-lg leading-snug">
              {language === 'en' ? 'Looking for a compatible partner?' : 'Ma raadinaysaa qof ku habboon?'}
            </h3>
            <p className="text-xs text-rose-100 leading-relaxed">
              {language === 'en'
                ? 'Create your profile with dignity and Islamic values. Control who can view your photo and how they can contact you.'
                : 'Diiwaangeli profile-kaaga adigoo dhowraya sharafkaaga iyo diintaada. Waxaad xakameyn kartaa yaa arki kara sawirkaaga iyo sida lagula soo xiriiro.'}
            </p>
            <button
              onClick={() => setIsCreateOpen(true)}
              className="w-full py-2.5 px-4 bg-white hover:bg-rose-50 text-rose-600 rounded-xl font-bold text-xs shadow-md transition-all text-center block cursor-pointer"
            >
              {language === 'en' ? 'Start Now (Free)' : 'Bilow Hadda (Bilaash)'}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content: Filters + Profile Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters({})}
              totalCount={profiles.length}
            />
          </div>

          {/* Profiles Grid */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Filter Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-3 bg-white p-3 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilters({ ...filters, gender: undefined })}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    !filters.gender ? 'bg-rose-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {language === 'en' ? 'All' : 'Dhammaan'} ({stats.total})
                </button>
                <button
                  onClick={() => setFilters({ ...filters, gender: 'FEMALE' })}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    filters.gender === 'FEMALE' ? 'bg-rose-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {language === 'en' ? 'Females' : 'Hablo'} ({stats.females})
                </button>
                <button
                  onClick={() => setFilters({ ...filters, gender: 'MALE' })}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    filters.gender === 'MALE' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {language === 'en' ? 'Males' : 'Wiilal'} ({stats.males})
                </button>
              </div>

              <span className="text-xs text-gray-500 font-medium">
                {language === 'en' ? 'Showing:' : 'Waxaa muuqda:'}{' '}
                <strong className="text-gray-800">{profiles.length}</strong>{' '}
                {language === 'en' ? 'profiles' : 'profile'}
              </span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-96 rounded-2xl bg-gray-100 animate-pulse border border-gray-200"
                  />
                ))}
              </div>
            ) : profiles.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-rose-50 flex items-center justify-center text-rose-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-700 text-base">
                  {language === 'en' ? 'No profiles found' : 'Wax profile ah lama helin'}
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  {language === 'en'
                    ? 'Try adjusting or clearing your search filters to find more candidates.'
                    : 'Isku day inaad bedesho ama ka saarto shaandhaynta (filters) si aad u hesho musharixiin badan.'}
                </p>
                <button
                  onClick={() => setFilters({})}
                  className="px-4 py-2 bg-rose-600 text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  {language === 'en' ? 'Reset Filters' : 'Nadiifi Shaandhada'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {profiles.map((p) => (
                  <ProfileCard
                    key={p.id}
                    profile={p}
                    onSelect={setSelectedProfile}
                    onRequest={setRequestTargetProfile}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-rose-100 bg-white py-8 px-4 text-center text-xs text-gray-500 space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="font-bold text-gray-800">Calafdoon</span>
          <span>— Madasha Isku-xirka Guurka Soomaalida</span>
        </div>
        <p>© 2026 Calafdoon. Dhammaan xuquuqda waa dhowran tahay. Hanaan Xalaal ah & Dhowrsan.</p>
      </footer>

      {/* Modals */}
      <ProfileModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
        onRequest={setRequestTargetProfile}
      />

      <MatchRequestModal
        profile={requestTargetProfile}
        onClose={() => setRequestTargetProfile(null)}
      />

      <CreateProfileModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSuccess={() => fetchProfiles(filters)}
      />
    </div>
  );
}

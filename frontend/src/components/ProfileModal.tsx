'use client';

import React, { useState } from 'react';
import { ProfileDTO } from '@/models/types';
import {
  X,
  ShieldCheck,
  Heart,
  MapPin,
  User,
  PhoneCall,
  Send,
  Eye,
  EyeOff,
} from 'lucide-react';

interface ProfileModalProps {
  profile: ProfileDTO | null;
  onClose: () => void;
  onRequest: (p: ProfileDTO) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ profile, onClose, onRequest }) => {
  const [showPhoto, setShowPhoto] = useState(false);

  if (!profile) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-rose-100 animate-in fade-in zoom-in-95 duration-200">
        {/* Header / Photo Banner */}
        <div className="relative h-64 bg-slate-900">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt={profile.fullName}
              className={`w-full h-full object-cover transition-all ${
                showPhoto ? 'filter-none' : 'blur-xl opacity-60'
              }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-rose-900/40 text-rose-300">
              <Heart className="w-20 h-20 opacity-20" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Photo privacy button */}
          <button
            onClick={() => setShowPhoto(!showPhoto)}
            className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 text-white text-xs font-semibold backdrop-blur-md flex items-center gap-1.5"
          >
            {showPhoto ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showPhoto ? 'Qari Sawirka' : 'Muuji Sawirka'}</span>
          </button>

          {/* Profile Basic Info on bottom of image */}
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-500 text-white">
                {profile.gender === 'FEMALE' ? 'Gabar' : 'Wiil'} • {profile.age} jir
              </span>
              {profile.isVerified && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500 text-white flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> La Xaqiijiyay
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold">{profile.fullName}</h2>
            <p className="text-xs text-gray-200 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>
                {profile.city}, {profile.country}
                {profile.originCity ? ` • Asal ahaan: ${profile.originCity}` : ''}
              </span>
            </p>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Halal Matrimony Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-rose-50/60 border border-rose-100">
              <p className="text-[11px] text-gray-500 font-medium">Qur&apos;aanka</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.quranHafiz}</p>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50/60 border border-amber-100">
              <p className="text-[11px] text-gray-500 font-medium">Ilaalinta Salaadda</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.prayerHabit}</p>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100">
              <p className="text-[11px] text-gray-500 font-medium">Lebiska / Sunnada</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.dressOrSunnah}</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-[11px] text-gray-500 font-medium">Shaqada & Cilmiga</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.profession}</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-[11px] text-gray-500 font-medium">Heerka Waxbarashada</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.educationLevel}</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-[11px] text-gray-500 font-medium">Asalka (Dhaqan/Beel)</p>
              <p className="text-xs font-bold text-gray-800 mt-0.5">{profile.clanHeritage || 'Reer Soomaali'}</p>
            </div>
          </div>

          {/* About Me */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1 flex items-center gap-1.5">
              <User className="w-4 h-4 text-rose-500" />
              <span>Iga Baro (Nuxurka Qofkayga)</span>
            </h4>
            <p className="text-xs leading-relaxed text-gray-600 bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
              {profile.aboutMe}
            </p>
          </div>

          {/* Partner Expectations */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-1 flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Sifooyinka Qofka aan Raadinayo</span>
            </h4>
            <p className="text-xs leading-relaxed text-gray-600 bg-rose-50/40 p-3.5 rounded-2xl border border-rose-100/70">
              {profile.partnerExpectations}
            </p>
          </div>

          {/* Wali Details */}
          {profile.waliName && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-amber-600" />
                  Xogta Mas&apos;uulka (Wali)
                </span>
                <span className="text-[10px] font-semibold bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded-full">
                  Halal Guardian
                </span>
              </div>
              <div className="text-xs text-amber-800 space-y-1">
                <p>
                  <span className="font-semibold">Magaca:</span> {profile.waliName} ({profile.waliRelation || 'Mas\'uul'})
                </p>
                <p>
                  <span className="font-semibold">Telefoonka:</span> {profile.waliPhone || 'Codsi kaddib ayaa la bixiyaa'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-white"
          >
            Xir
          </button>

          <button
            onClick={() => {
              onClose();
              onRequest(profile);
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 text-white text-xs font-semibold shadow-md shadow-rose-200 flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Dir Codsi Is-barasho</span>
          </button>
        </div>
      </div>
    </div>
  );
};

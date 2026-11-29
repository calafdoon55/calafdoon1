'use client';

import React, { useState } from 'react';
import { ProfileDTO } from '@/models/types';
import {
  MapPin,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Eye,
  EyeOff,
  BookMarked,
  Heart,
  PhoneCall,
} from 'lucide-react';

interface ProfileCardProps {
  profile: ProfileDTO;
  onSelect: (p: ProfileDTO) => void;
  onRequest: (p: ProfileDTO) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onSelect, onRequest }) => {
  const [showPhoto, setShowPhoto] = useState(!profile.photoBlurred);

  const isFemale = profile.gender === 'FEMALE';

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-rose-200 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Top Banner / Photo Section */}
      <div className="relative h-48 bg-gradient-to-tr from-slate-800 via-rose-950 to-amber-900 overflow-hidden">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={profile.fullName}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
              showPhoto ? 'filter-none' : 'blur-xl scale-110 opacity-70'
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-rose-50 text-rose-300">
            <Heart className="w-16 h-16 opacity-30" />
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Badges on top */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm ${
              isFemale
                ? 'bg-rose-500/90 text-white border border-rose-400/30'
                : 'bg-blue-600/90 text-white border border-blue-400/30'
            }`}
          >
            {isFemale ? 'Gabar' : 'Wiil'} • {profile.age} jir
          </span>
          {profile.isVerified && (
            <span className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/90 text-white backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              La Hubiyay
            </span>
          )}
        </div>

        {/* Privacy photo toggle */}
        <button
          onClick={() => setShowPhoto(!showPhoto)}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 backdrop-blur-md transition-colors"
          title={showPhoto ? 'Qari sawirka (Privacy)' : 'Fiiri sawirka'}
        >
          {showPhoto ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>

        {/* Name and Location on bottom of banner */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="font-bold text-lg leading-snug drop-shadow-sm flex items-center justify-between">
            <span>{profile.fullName}</span>
            <span className="text-xs font-normal opacity-80 px-2 py-0.5 rounded bg-white/20">
              {profile.maritalStatus === 'SINGLE' ? 'Keli (Gashaanti/Abaas)' : profile.maritalStatus === 'DIVORCED' ? 'Kala maqan' : 'Garoob'}
            </span>
          </h3>
          <p className="text-xs text-gray-200 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span>
              {profile.city}, {profile.country}
              {profile.originCity ? ` (Asal: ${profile.originCity})` : ''}
            </span>
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        {/* Key Info Pills */}
        <div className="space-y-2">
          <div className="flex items-center text-xs text-gray-600 gap-2">
            <Briefcase className="w-4 h-4 text-rose-500 shrink-0" />
            <span className="font-medium truncate">{profile.profession}</span>
          </div>

          <div className="flex items-center text-xs text-gray-600 gap-2">
            <GraduationCap className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="truncate">{profile.educationLevel}</span>
          </div>

          <div className="flex items-center text-xs text-gray-600 gap-2">
            <BookMarked className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="truncate font-medium text-emerald-700">
              Qur&apos;aanka: {profile.quranHafiz}
            </span>
          </div>
        </div>

        {/* Halal Features & Wali Badge */}
        <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-1.5">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
            {profile.prayerHabit}
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100">
            {profile.dressOrSunnah}
          </span>
          {profile.waliName && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
              <PhoneCall className="w-3 h-3 text-amber-600" />
              Wali: {profile.waliRelation || 'Mas\'uul'}
            </span>
          )}
        </div>

        {/* Short bio excerpt */}
        <p className="text-xs text-gray-600 line-clamp-2 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
          &ldquo;{profile.aboutMe}&rdquo;
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={() => onSelect(profile)}
            className="w-full py-2 px-3 rounded-xl border border-gray-200 hover:border-rose-400 hover:bg-rose-50 text-xs font-semibold text-gray-700 transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Faahfaahin Buuxda</span>
          </button>

          <button
            onClick={() => onRequest(profile)}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 text-white text-xs font-semibold shadow-sm transition-all flex items-center justify-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            <span>Codsi Dir</span>
          </button>
        </div>
      </div>
    </div>
  );
};

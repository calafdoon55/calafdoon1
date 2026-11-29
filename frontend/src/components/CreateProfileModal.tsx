'use client';

import React, { useState } from 'react';
import { CreateProfileInput } from '@/models/types';
import { Gender, MaritalStatus, ReligiousLevel } from '@prisma/client';
import { X, Heart } from 'lucide-react';

interface CreateProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateProfileModal: React.FC<CreateProfileModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState<Partial<CreateProfileInput>>({
    gender: Gender.FEMALE,
    maritalStatus: MaritalStatus.SINGLE,
    religiousCommitment: ReligiousLevel.VERY_PRACTICING,
    hasChildren: false,
    childrenCount: 0,
    photoBlurred: true,
    country: 'Somalia',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Khalad ayaa dhacay');
      }

      onSuccess();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Khalad ayaa dhacay');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-rose-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
            <Heart className="w-5 h-5 fill-rose-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Diiwaangeli Profile Cusub</h3>
            <p className="text-xs text-gray-500">
              Qor xogtaada dhabta ah si qof kugu habboon kuu helo
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          {/* Magaca & Jinsiga */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Magacaaga Saddexan *
              </label>
              <input
                type="text"
                required
                placeholder="Tusaale: Xasan Cali Maxamed"
                value={formData.fullName || ''}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Jinsiga *</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400 bg-white"
              >
                <option value="FEMALE">Gabar (Dumar)</option>
                <option value="MALE">Wiil (Rag)</option>
              </select>
            </div>
          </div>

          {/* Da'da & Magaalada */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Da&apos;da *</label>
              <input
                type="number"
                required
                min={18}
                max={75}
                placeholder="25"
                value={formData.age || ''}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Magaalada *</label>
              <input
                type="text"
                required
                placeholder="Muqdisho, Hargeysa, Garowe..."
                value={formData.city || ''}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Waddanka *</label>
              <input
                type="text"
                required
                placeholder="Somalia, Kenya, UK..."
                value={formData.country || ''}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          {/* Shaqada & Heerka Waxbarashada */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Shaqada / Xirfadda *
              </label>
              <input
                type="text"
                required
                placeholder="Dhaqtar, Macallin, Ganacsade..."
                value={formData.profession || ''}
                onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Heerka Waxbarashada *
              </label>
              <input
                type="text"
                required
                placeholder="Degree, Master's, Dugsiga Sare..."
                value={formData.educationLevel || ''}
                onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          {/* Diinta, Qur'aanka, Salaadda */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Qur&apos;aanka *</label>
              <input
                type="text"
                required
                placeholder="Xaafid (30 Jus), 15 Jus, Qaybo..."
                value={formData.quranHafiz || ''}
                onChange={(e) => setFormData({ ...formData, quranHafiz: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Salaadda *</label>
              <input
                type="text"
                required
                placeholder="Masaajidka, Waqtiga..."
                value={formData.prayerHabit || ''}
                onChange={(e) => setFormData({ ...formData, prayerHabit: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Sunnada / Lebiska *</label>
              <input
                type="text"
                required
                placeholder="Xijaab, Niqaab, Gadh..."
                value={formData.dressOrSunnah || ''}
                onChange={(e) => setFormData({ ...formData, dressOrSunnah: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          {/* Beesha / Dhaqanka & Xogta Mas'uulka (Wali) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Asalka / Qabiilka (Ikhtiyaari)
              </label>
              <input
                type="text"
                placeholder="Haddii aad rabto inaad xustid"
                value={formData.clanHeritage || ''}
                onChange={(e) => setFormData({ ...formData, clanHeritage: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Magaca Mas&apos;uulka (Wali) & Xiriirka
              </label>
              <input
                type="text"
                placeholder="Aabe Xasan Cali (+252 61 ...)"
                value={formData.waliName || ''}
                onChange={(e) => setFormData({ ...formData, waliName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>
          </div>

          {/* About Me */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Iga Baro (Nuxurka qofkayga) *
            </label>
            <textarea
              required
              rows={2}
              placeholder="Sharax dabeecadaada, waxaad jeceshahay iyo himiladaada..."
              value={formData.aboutMe || ''}
              onChange={(e) => setFormData({ ...formData, aboutMe: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Partner Expectations */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Sifooyinka aad qofka ka rabto *
            </label>
            <textarea
              required
              rows={2}
              placeholder="Qofka aad raadinayso tilmaamihiisa (diinta, da'da, dabeecadda)..."
              value={formData.partnerExpectations || ''}
              onChange={(e) => setFormData({ ...formData, partnerExpectations: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl"
            >
              Ka Noqo
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-200 disabled:opacity-50"
            >
              {loading ? 'Diiwaangelinayaa...' : 'Diiwaangeli Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

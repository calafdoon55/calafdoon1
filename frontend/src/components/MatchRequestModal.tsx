'use client';

import React, { useState } from 'react';
import { ProfileDTO } from '@/models/types';
import { X, Send, Heart, PhoneCall, ShieldCheck } from 'lucide-react';

interface MatchRequestModalProps {
  profile: ProfileDTO | null;
  onClose: () => void;
}

export const MatchRequestModal: React.FC<MatchRequestModalProps> = ({ profile, onClose }) => {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState(
    'Asalaamu Calaykum, waxaan arkay profile-kaaga Calafdoon waxaana jeclaan lahaa inaan si xalaal ah isu barano oo aan la xiriiro mas\'uulkaaga (Wali).'
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!profile) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId: 'user_anonymous',
          receiverId: profile.id,
          message: `${senderName ? `[${senderName}]: ` : ''}${message}`,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Khalad ayaa dhacay');

      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Codsigii ma dirmin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-rose-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
            <Heart className="w-5 h-5 fill-rose-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-800">
              U Dir Codsi Is-barasho: {profile.fullName}
            </h3>
            <p className="text-xs text-gray-500">
              {profile.city}, {profile.country} • {profile.age} jir
            </p>
          </div>
        </div>

        {success ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-gray-800 text-sm">Codsigaagii Waa La Diray!</h4>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              Codsigaaga iyo farriintaada waxaa loo gudbiyay {profile.fullName} iyo mas&apos;uulkooda si xalaal ah loogu eego.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 bg-rose-600 text-white text-xs font-semibold rounded-xl"
            >
              Waayahay
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs border border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Magacaaga (Codsadaha) *
              </label>
              <input
                type="text"
                required
                placeholder="Qor magacaaga iyo xiriirkaaga..."
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Farriintaada (Message to Candidate & Wali) *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                Codsiyada oo dhan waxaa lagu maareeyaa hanaan xalaal ah oo mas&apos;uulka (Wali) lala wadaago.
              </span>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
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
                className="px-6 py-2.5 bg-gradient-to-r from-rose-600 to-rose-500 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-200 flex items-center gap-1.5 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Dirayaa...' : 'Dir Codsiga'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};


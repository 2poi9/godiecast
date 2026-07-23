import React, { useState, useRef } from 'react';
import { UserProfile } from './AuthModal';
import { TURKEY_CITIES } from '../data/cities';
import { X, User, AtSign, MapPin, Sparkles, Check, Camera, Image, Upload, ShieldCheck } from 'lucide-react';

interface EditProfileModalProps {
  currentUser: UserProfile;
  onClose: () => void;
  onSave: (updatedProfile: UserProfile) => void;
}

const PRESET_AVATARS = [
  { name: 'Koleksiyoner 1', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200' },
  { name: 'Koleksiyoner 2', url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200' },
  { name: 'Koleksiyoner 3', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { name: 'Koleksiyoner 4', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { name: 'Koleksiyoner 5', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
  { name: 'Koleksiyoner 6', url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200' },
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  currentUser,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(currentUser.name || '');
  const [username, setUsername] = useState(currentUser.username || '');
  const [avatar, setAvatar] = useState(currentUser.avatar || PRESET_AVATARS[0].url);
  const [city, setCity] = useState(currentUser.city || 'İstanbul');
  const [collectorType, setCollectorType] = useState(currentUser.collectorType || 'Hot Wheels & Mini GT');
  const [showCustomAvatarInput, setShowCustomAvatarInput] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');

  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setAvatar(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);

    if (avatarInputRef.current) {
      avatarInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let formattedUsername = username.trim();
    if (formattedUsername && !formattedUsername.startsWith('@')) {
      formattedUsername = `@${formattedUsername}`;
    }

    const updated: UserProfile = {
      ...currentUser,
      name: name.trim(),
      username: formattedUsername || currentUser.username,
      avatar: avatar,
      city: city,
      collectorType: collectorType.trim() || 'Diecast Koleksiyoneri',
    };

    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl text-slate-100 p-5 sm:p-6 my-auto relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-red-600/20 text-red-500 rounded-xl border border-red-500/30">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">Profilini Düzenle</h3>
              <p className="text-[11px] text-slate-400">
                Hesap bilgilerinizi ve koleksiyoner avatarınızı güncelleyin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Preview & Selection */}
          <div className="space-y-3 bg-slate-950/70 p-3.5 rounded-2xl border border-slate-800">
            {/* Hidden File Input for Avatar */}
            <input
              type="file"
              ref={avatarInputRef}
              accept="image/*"
              onChange={handleAvatarFileUpload}
              className="hidden"
            />

            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-amber-400" />
                <span>Profil Fotoğrafı Seçin</span>
              </span>

              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 font-bold text-xs px-2.5 py-1 rounded-xl transition flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Galeriden Seç</span>
              </button>
            </label>

            <div className="flex items-center gap-4">
              <img
                src={avatar}
                alt="Profil Önizleme"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-red-500 shadow-md shadow-red-500/20"
              />

              <div className="flex-1 space-y-2">
                <span className="text-[11px] text-slate-400 block">
                  Aşağıdaki avatarlardan seçin veya kendi görselinizi ekleyin:
                </span>

                <div className="flex items-center gap-2 flex-wrap">
                  {PRESET_AVATARS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAvatar(p.url)}
                      className={`relative w-8 h-8 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                        avatar === p.url ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-800 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                      {avatar === p.url && (
                        <div className="absolute inset-0 bg-amber-500/40 flex items-center justify-center">
                          <Check className="w-4 h-4 text-slate-950 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Custom URL Option */}
            <div className="pt-1">
              {!showCustomAvatarInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomAvatarInput(true)}
                  className="text-[11px] text-red-400 hover:underline font-bold"
                >
                  + Görsel URL Bağlantısı Yapıştır
                </button>
              ) : (
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="url"
                    placeholder="https://... avatar URL adresi"
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customAvatarUrl.trim()) {
                        setAvatar(customAvatarUrl.trim());
                        setShowCustomAvatarInput(false);
                      }
                    }}
                    className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition cursor-pointer"
                  >
                    Kullan
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Name & Username */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Ad Soyad / Mağaza Adı *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500 pl-8"
                  placeholder="Örn. Ahmet Yılmaz"
                />
                <User className="w-4 h-4 text-slate-500 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Kullanıcı Adı (@kullanici)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500 pl-8"
                  placeholder="@diecast_koleksiyoner"
                />
                <AtSign className="w-4 h-4 text-slate-500 absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>

          {/* City & Collector Focus */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Bulunduğunuz Şehir
              </label>
              <div className="relative">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500 pl-8"
                >
                  {TURKEY_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <MapPin className="w-4 h-4 text-slate-500 absolute left-2.5 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Koleksiyon Odak Noktası
              </label>
              <input
                type="text"
                value={collectorType}
                onChange={(e) => setCollectorType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500"
                placeholder="Örn: Hot Wheels STH, Mini GT, RLC..."
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/30 transition cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Değişiklikleri Kaydet</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

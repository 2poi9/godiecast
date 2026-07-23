import React, { useState } from 'react';
import { ShieldCheck, Bell, Smartphone, Monitor, Sparkles, PlusCircle, User, LogIn, Download, LogOut, ChevronDown } from 'lucide-react';
import { UserProfile } from './AuthModal';

interface HeaderProps {
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  onOpenCreateListing: () => void;
  onOpenTrustSafety: () => void;
  onOpenAiValuation: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onOpenDownload: () => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
  notificationCount: number;
  totalGarageValue: number;
  onOpenEditProfile?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMobileFrame,
  setIsMobileFrame,
  onOpenCreateListing,
  onOpenTrustSafety,
  onOpenAiValuation,
  onOpenAuth,
  onOpenDownload,
  currentUser,
  onLogout,
  notificationCount,
  totalGarageValue,
  onOpenEditProfile,
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-orange-500 to-amber-400 p-0.5 shadow-lg shadow-red-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-yellow-300 text-lg tracking-tighter">
                Go
              </span>
              <span className="font-black text-white text-xs ml-0.5 uppercase tracking-widest">
                DC
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-mono">
                Go<span className="text-red-500">Diecast</span>
              </h1>
              <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-500/30 uppercase tracking-wider">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Türkiye 2. El Hot Wheels & Diecast Koleksiyoner Pazaryeri
            </p>
          </div>
        </div>

        {/* Center / Right Quick Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Trust Shield Button */}
          <button
            onClick={onOpenTrustSafety}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 text-xs px-2.5 py-1.5 rounded-lg transition-all font-medium cursor-pointer"
            title="Koleksiyoner Güvenlik Kurallarını İncele"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="hidden md:inline font-semibold">Güvenlik Rehberi</span>
            <span className="text-[10px] bg-emerald-500/20 px-1 rounded text-emerald-300 font-bold">
              Topluluk
            </span>
          </button>

          {/* AI Valuation Shortcut */}
          <button
            onClick={onOpenAiValuation}
            className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-300 border border-amber-500/40 text-xs px-2.5 py-1.5 rounded-lg transition-all font-medium cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Ekspertiz</span>
          </button>

          {/* Download App Button */}
          <button
            onClick={onOpenDownload}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 text-xs px-2.5 py-1.5 rounded-lg transition-all font-bold cursor-pointer"
            title="Uygulamayı veya Kodları İndir"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">İndir</span>
          </button>

          {/* Create Listing Button (Desktop) */}
          <button
            onClick={onOpenCreateListing}
            className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-md shadow-red-600/30 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>İlan Ver</span>
          </button>

          {/* Garage Value Badge */}
          <div className="hidden xl:flex flex-col items-end text-xs bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
            <span className="text-[10px] text-slate-400 font-medium">Garaj Değerim</span>
            <span className="font-extrabold text-amber-400">
              ₺{totalGarageValue.toLocaleString('tr-TR')}
            </span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition">
            <Bell className="w-4 h-4" />
            {notificationCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Auth Button or User Profile Badge */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 rounded-xl transition cursor-pointer"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-6 h-6 rounded-full object-cover border border-slate-600"
                />
                <span className="text-xs font-bold text-slate-100 hidden sm:inline">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 text-xs space-y-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <p className="font-extrabold text-slate-100">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400">{currentUser.username}</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                      <span>Puan: %{currentUser.trustScore}</span>
                    </div>
                  </div>

                  {onOpenEditProfile && (
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onOpenEditProfile();
                      }}
                      className="w-full text-left px-3 py-2 text-slate-200 hover:bg-slate-800 rounded-xl font-bold flex items-center gap-2 transition cursor-pointer"
                    >
                      <User className="w-4 h-4 text-amber-400" />
                      <span>Profili Düzenle</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      onLogout();
                    }}
                    className="w-full text-left px-3 py-2 text-red-400 hover:bg-slate-800 rounded-xl font-bold flex items-center gap-2 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Çıkış Yap</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center gap-1 text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 font-bold transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-red-400" />
                <span>Giriş Yap</span>
              </button>

              <button
                onClick={() => onOpenAuth('register')}
                className="hidden sm:flex items-center gap-1 bg-red-600 hover:bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg font-extrabold transition shadow-md shadow-red-600/30 cursor-pointer"
              >
                <span>Kaydol</span>
              </button>
            </div>
          )}

          {/* View Mode Toggle */}
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
            title={isMobileFrame ? 'Tam Ekran Moduna Geç' : 'Mobil Uygulama Görünümüne Geç'}
          >
            {isMobileFrame ? (
              <Monitor className="w-3.5 h-3.5 text-sky-400" />
            ) : (
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

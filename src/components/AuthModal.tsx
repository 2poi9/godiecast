import React, { useState } from 'react';
import { TURKEY_CITIES } from '../data/cities';
import { X, User, Mail, Lock, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, MapPin, Award } from 'lucide-react';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  city: string;
  collectorType: string;
  isLoggedIn: boolean;
  trustScore: number;
  completedSales: number;
}

interface AuthModalProps {
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  onClose,
  onLoginSuccess,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register Form States
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('İstanbul');
  const [collectorType, setCollectorType] = useState('Hot Wheels STH & RLC');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      alert('Lütfen e-posta ve şifrenizi giriniz.');
      return;
    }

    // Check registered accounts in localStorage
    const savedAccountsRaw = localStorage.getItem('godiecast_registered_accounts');
    const savedAccounts: UserProfile[] = savedAccountsRaw ? JSON.parse(savedAccountsRaw) : [];

    const existingAccount = savedAccounts.find(
      (acc) => acc.email.toLowerCase() === loginEmail.toLowerCase().trim()
    );

    let loggedInUser: UserProfile;

    if (existingAccount) {
      loggedInUser = { ...existingAccount, isLoggedIn: true };
    } else {
      const namePart = loginEmail.split('@')[0] || 'Koleksiyoner';
      loggedInUser = {
        id: `u-${Date.now()}`,
        name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
        username: `@${namePart.toLowerCase()}`,
        email: loginEmail,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
        city: 'İstanbul',
        collectorType: 'Hot Wheels & Diecast',
        isLoggedIn: true,
        trustScore: 100,
        completedSales: 0,
      };

      // Save to registered accounts list
      savedAccounts.push(loggedInUser);
      localStorage.setItem('godiecast_registered_accounts', JSON.stringify(savedAccounts));
    }

    localStorage.setItem('godiecast_current_user', JSON.stringify(loggedInUser));
    onLoginSuccess(loggedInUser);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      alert('Lütfen gerekli tüm alanları doldurunuz.');
      return;
    }

    const savedAccountsRaw = localStorage.getItem('godiecast_registered_accounts');
    const savedAccounts: UserProfile[] = savedAccountsRaw ? JSON.parse(savedAccountsRaw) : [];

    const existingAccount = savedAccounts.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase().trim()
    );

    if (existingAccount) {
      alert('Bu e-posta adresiyle zaten kayıtlı bir hesap var. Lütfen giriş yapın.');
      setMode('login');
      setLoginEmail(email);
      return;
    }

    const newUser: UserProfile = {
      id: `u-${Date.now()}`,
      name: fullName,
      username: username ? (username.startsWith('@') ? username : `@${username}`) : `@${fullName.toLowerCase().replace(/\s+/g, '')}`,
      email: email,
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200',
      city: city,
      collectorType: collectorType,
      isLoggedIn: true,
      trustScore: 100,
      completedSales: 0,
    };

    savedAccounts.push(newUser);
    localStorage.setItem('godiecast_registered_accounts', JSON.stringify(savedAccounts));
    localStorage.setItem('godiecast_current_user', JSON.stringify(newUser));

    onLoginSuccess(newUser);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl text-slate-100 overflow-hidden my-auto relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header Tabs */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center font-black text-white text-sm shadow-md shadow-red-600/30">
              Go
            </div>
            <span className="font-extrabold text-base text-white">GoDiecast Hesabı</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="p-1.5 bg-slate-950/80 m-4 rounded-2xl flex border border-slate-800">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
              mode === 'login'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Giriş Yap
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
              mode === 'register'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Kayıt Ol (Ücretsiz)
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 pt-2 space-y-4">
          {mode === 'login' ? (
            /* LOGIN FORM */
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">E-Posta veya Kullanıcı Adı</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="ornek@koleksiyoncu.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-slate-300 font-bold block">Şifre</label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Şifre sıfırlama bağlantısı e-postanıza gönderildi.'); }} className="text-[11px] text-red-400 hover:underline">
                    Şifremi Unuttum?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold rounded-xl shadow-lg shadow-red-600/30 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Giriş Yap</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-3 text-[10px] text-slate-500 font-bold uppercase tracking-wider">veya</span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>

              {/* Social Logins */}
              <button
                type="button"
                onClick={() => handleLoginSubmit({ preventDefault: () => {} } as any)}
                className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="font-mono text-red-400">G</span>
                <span>Google ile Hızlı Giriş</span>
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs max-h-[65vh] overflow-y-auto pr-1">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold block">Ad Soyad</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Örn: Burak Yılmaz"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold block">Kullanıcı Adı</label>
                <input
                  type="text"
                  placeholder="@sth_hunter_34"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold block">E-Posta Adresi</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="koleksiyoner@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold block flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-500" />
                    <span>Şehir (81 İl)</span>
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white font-bold focus:outline-none focus:border-red-500"
                  >
                    {TURKEY_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-bold block">İlgi Alanı</label>
                  <select
                    value={collectorType}
                    onChange={(e) => setCollectorType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="Hot Wheels STH & RLC">STH & RLC</option>
                    <option value="Mini GT & Kaido House">Mini GT & Kaido</option>
                    <option value="Premium & Boulevard">Premium & Boulevard</option>
                    <option value="1:18 & 1:24 Büyük Ölçek">1:18 & 1:24 Scale</option>
                    <option value="Custom & Diorama">Custom & Diorama</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold block">Şifre Oluştur</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="En az 6 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/30 rounded-xl text-[11px] text-emerald-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Kayıt olduğunuzda GoDiecast Güvenli Havuz Koruması hesabınıza otomatik tanımlanır.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold rounded-xl shadow-lg shadow-red-600/30 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Üye Ol & Alışverişe Başla</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

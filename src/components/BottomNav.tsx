import React from 'react';
import { Compass, Repeat, PlusCircle, Sparkles, Car, MessageSquare } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'explore' | 'trades' | 'messages' | 'ai_eval' | 'garage';
  setActiveTab: (tab: 'explore' | 'trades' | 'messages' | 'ai_eval' | 'garage') => void;
  onOpenCreateListing: () => void;
  pendingTradeOffersCount?: number;
  unreadMessagesCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenCreateListing,
  pendingTradeOffersCount = 0,
  unreadMessagesCount = 0,
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 text-slate-400 py-1.5 px-3 max-w-md mx-auto sm:max-w-none">
      <div className="flex items-center justify-around relative">
        {/* Tab 1: Keşfet */}
        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
            activeTab === 'explore' ? 'text-red-500 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Compass className={`w-5 h-5 ${activeTab === 'explore' ? 'scale-110 text-red-500' : ''}`} />
          <span className="text-[10px] tracking-tight">Keşfet</span>
        </button>

        {/* Tab 2: Takas & Müzayede */}
        <button
          onClick={() => setActiveTab('trades')}
          className={`flex flex-col items-center gap-1 relative transition-all cursor-pointer ${
            activeTab === 'trades' ? 'text-red-500 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Repeat className={`w-5 h-5 ${activeTab === 'trades' ? 'scale-110 text-red-500' : ''}`} />
          <span className="text-[10px] tracking-tight">Takas / Müzayede</span>
          {pendingTradeOffersCount > 0 && (
            <span className="absolute -top-1 right-2 w-4 h-4 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full flex items-center justify-center animate-bounce">
              {pendingTradeOffersCount}
            </span>
          )}
        </button>

        {/* Tab 3: Mesajlarım */}
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex flex-col items-center gap-1 relative transition-all cursor-pointer ${
            activeTab === 'messages' ? 'text-red-500 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <MessageSquare className={`w-5 h-5 ${activeTab === 'messages' ? 'scale-110 text-red-500' : ''}`} />
          <span className="text-[10px] tracking-tight">Mesajlarım</span>
          {unreadMessagesCount > 0 && (
            <span className="absolute -top-1 right-1 w-4 h-4 bg-red-500 text-white font-black text-[9px] rounded-full flex items-center justify-center animate-pulse">
              {unreadMessagesCount}
            </span>
          )}
        </button>

        {/* Center Floating (+) İlan Ver Button */}
        <button
          onClick={onOpenCreateListing}
          className="flex flex-col items-center -mt-5 group cursor-pointer"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-red-600 via-orange-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-red-500/40 border-2 border-slate-900 group-hover:scale-105 transition-transform">
            <PlusCircle className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold text-red-400 mt-0.5">İlan Ver</span>
        </button>

        {/* Tab 4: AI Ekspertiz */}
        <button
          onClick={() => setActiveTab('ai_eval')}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
            activeTab === 'ai_eval' ? 'text-amber-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${activeTab === 'ai_eval' ? 'scale-110 text-amber-400 animate-pulse' : ''}`} />
          <span className="text-[10px] tracking-tight">AI Ekspertiz</span>
        </button>

        {/* Tab 5: Garajım */}
        <button
          onClick={() => setActiveTab('garage')}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
            activeTab === 'garage' ? 'text-red-500 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Car className={`w-5 h-5 ${activeTab === 'garage' ? 'scale-110 text-red-500' : ''}`} />
          <span className="text-[10px] tracking-tight">Garajım</span>
        </button>
      </div>
    </nav>
  );
};

import React, { useState } from 'react';
import { ListingItem, ChatMessage } from '../types';
import {
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Car,
  MapPin,
  Image,
  DollarSign,
  ChevronRight,
  Filter,
  ArrowLeft
} from 'lucide-react';

export interface Conversation {
  id: string;
  listing: ListingItem;
  otherUser: {
    name: string;
    avatar: string;
    city: string;
    isVerified: boolean;
    rating: number;
  };
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  messages: ChatMessage[];
}

interface MessagesInboxViewProps {
  conversations: Conversation[];
  onSendMessage: (conversationId: string, text: string, offerAmount?: number) => void;
  onOpenListing: (listing: ListingItem) => void;
}

export const MessagesInboxView: React.FC<MessagesInboxViewProps> = ({
  conversations,
  onSendMessage,
  onOpenListing,
}) => {
  const [selectedConvId, setSelectedConvId] = useState<string>(
    conversations[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unread'>('all');
  const [inputText, setInputText] = useState('');

  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');

  const activeConv = conversations.find((c) => c.id === selectedConvId) || conversations[0];

  const handleSelectConvMobile = (id: string) => {
    setSelectedConvId(id);
    setMobileView('chat');
  };

  const filteredConversations = conversations.filter((c) => {
    if (filterType === 'unread' && c.unreadCount === 0) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.otherUser.name.toLowerCase().includes(q) ||
        c.listing.title.toLowerCase().includes(q) ||
        c.otherUser.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConv) return;
    onSendMessage(activeConv.id, inputText);
    setInputText('');
  };

  const handleQuickOffer = (amount: number) => {
    if (!activeConv) return;
    onSendMessage(
      activeConv.id,
      `Fiyat Teklifi: ₺${amount.toLocaleString('tr-TR')} (GoDiecast Güvenli Havuz Kapsamında)`,
      amount
    );
  };

  return (
    <div className="space-y-4">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-red-600/20">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-black text-lg text-white">Mesajlarım & Teklifler</h2>
            <p className="text-xs text-slate-400">
              Satıcılar ve alıcılarla Güvenli Havuz korumalı mesajlaşma kutusu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              filterType === 'all'
                ? 'bg-red-600 text-white shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Tümü ({conversations.length})
          </button>
          <button
            onClick={() => setFilterType('unread')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              filterType === 'unread'
                ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Okunmamış ({conversations.filter((c) => c.unreadCount > 0).length})
          </button>
        </div>
      </div>

      {/* Main Grid: Chat List + Active Chat Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[520px] h-[calc(100vh-220px)] max-h-[800px]">
        {/* Left Column: Conversations List (5 cols) */}
        <div
          className={`lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col overflow-hidden ${
            mobileView === 'chat' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Search Box */}
          <div className="p-3 border-b border-slate-800 bg-slate-950/60">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Kullanıcı adı, ilan veya şehir ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-slate-500 space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-slate-600" />
                <p className="text-xs">Hiç mesaj bulunamadı.</p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const isSelected = conv.id === selectedConvId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => handleSelectConvMobile(conv.id)}
                    className={`p-3.5 flex items-start gap-3 cursor-pointer transition relative ${
                      isSelected
                        ? 'bg-slate-800/90 border-l-4 border-l-red-500'
                        : 'hover:bg-slate-800/40'
                    }`}
                  >
                    {/* Seller/Buyer Avatar */}
                    <div className="relative flex-shrink-0">
                      <img
                        src={conv.otherUser.avatar}
                        alt={conv.otherUser.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-2xl object-cover border border-slate-700"
                      />
                      {conv.unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white font-extrabold text-[9px] rounded-full flex items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 truncate">
                          <span className="font-extrabold text-xs text-slate-100 truncate">
                            {conv.otherUser.name}
                          </span>
                          {conv.otherUser.isVerified && (
                            <CheckCircle2 className="w-3 h-3 text-sky-400" />
                          )}
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {conv.lastTimestamp}
                        </span>
                      </div>

                      {/* City Badge & Listing Title */}
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <span className="flex items-center gap-0.5 text-red-400 font-semibold truncate">
                          <MapPin className="w-2.5 h-2.5" />
                          {conv.otherUser.city}
                        </span>
                        <span>•</span>
                        <span className="truncate text-slate-300 font-medium">
                          {conv.listing.title}
                        </span>
                      </div>

                      {/* Last Message snippet */}
                      <p className="text-[11px] text-slate-400 truncate leading-tight">
                        {conv.lastMessage}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Active Conversation Chat Box (7 cols) */}
        <div
          className={`lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col justify-between overflow-hidden ${
            mobileView === 'list' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {activeConv ? (
            <>
              {/* Active Chat Header */}
              <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Mobile Back Button */}
                  <button
                    onClick={() => setMobileView('list')}
                    className="lg:hidden p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition cursor-pointer"
                    title="Mesajlar Listesine Dön"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <img
                    src={activeConv.otherUser.avatar}
                    alt={activeConv.otherUser.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-2xl object-cover border border-slate-700"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-extrabold text-sm text-slate-100 truncate">
                        {activeConv.otherUser.name}
                      </h3>
                      {activeConv.otherUser.isVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <span className="flex items-center gap-0.5 text-red-400 font-semibold">
                        <MapPin className="w-3 h-3" />
                        {activeConv.otherUser.city}
                      </span>
                      <span>•</span>
                      <span className="text-emerald-400 font-bold">
                        Puan: %{Math.round(activeConv.otherUser.rating * 20)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* View Listing Link */}
                <button
                  onClick={() => onOpenListing(activeConv.listing)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded-xl border border-slate-700 font-bold flex items-center gap-1.5 transition cursor-pointer flex-shrink-0"
                >
                  <Car className="w-3.5 h-3.5 text-amber-400" />
                  <span>İlanı İncele</span>
                </button>
              </div>

              {/* Related Listing Banner */}
              <div
                onClick={() => onOpenListing(activeConv.listing)}
                className="bg-slate-950/80 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs cursor-pointer hover:bg-slate-950 transition"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <img
                    src={activeConv.listing.photos[0]}
                    alt={activeConv.listing.title}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-lg object-cover border border-slate-800"
                  />
                  <span className="font-bold text-slate-200 truncate">
                    {activeConv.listing.title}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="font-mono font-black text-red-400 text-sm">
                    ₺{activeConv.listing.price.toLocaleString('tr-TR')}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
              </div>

              {/* Message History Stream */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/40">
                {activeConv.messages.map((msg) => {
                  const isMe = msg.senderId === 'me';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed space-y-1.5 ${
                          isMe
                            ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-br-none shadow-md'
                            : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                        }`}
                      >
                        <p>{msg.text}</p>

                        {/* Offer Box inside chat */}
                        {msg.offerDetails && (
                          <div className="mt-2 p-2.5 bg-slate-950/80 rounded-xl border border-amber-500/40 text-amber-300 font-mono text-[11px] flex items-center justify-between">
                            <span>⚡ Teklif: ₺{msg.offerDetails.amount?.toLocaleString('tr-TR')}</span>
                            <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded uppercase font-sans font-bold">
                              Bekliyor
                            </span>
                          </div>
                        )}

                        <span
                          className={`block text-[9px] text-right font-mono ${
                            isMe ? 'text-red-100/70' : 'text-slate-400'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Offer Buttons */}
              <div className="px-3 py-2 bg-slate-950 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
                <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">
                  Hızlı Fiyat Teklifi:
                </span>
                <button
                  onClick={() =>
                    handleQuickOffer(Math.round(activeConv.listing.price * 0.9))
                  }
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg font-mono font-bold whitespace-nowrap cursor-pointer"
                >
                  ₺{Math.round(activeConv.listing.price * 0.9)} (%10 İndirim)
                </button>
                <button
                  onClick={() =>
                    handleQuickOffer(Math.round(activeConv.listing.price * 0.95))
                  }
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg font-mono font-bold whitespace-nowrap cursor-pointer"
                >
                  ₺{Math.round(activeConv.listing.price * 0.95)} (%5 İndirim)
                </button>
              </div>

              {/* Chat Input Form */}
              <form
                onSubmit={handleSend}
                className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Mesajınızı veya özel teklifinizi buraya yazın..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                />

                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition flex items-center justify-center cursor-pointer shadow-md shadow-red-600/30"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-slate-500 space-y-3">
              <MessageSquare className="w-12 h-12 text-slate-700" />
              <p className="text-xs font-bold text-slate-400">
                Sohbet başlatmak için soldan bir konuşma seçin.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

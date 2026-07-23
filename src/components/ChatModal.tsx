import React, { useState } from 'react';
import { ListingItem, ChatMessage } from '../types';
import { X, Send, ShieldCheck, Image, DollarSign, CheckCircle2 } from 'lucide-react';

interface ChatModalProps {
  listing: ListingItem;
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({ listing, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      conversationId: 'c1',
      senderId: 'seller',
      text: `Selamlar! ${listing.title} ilanımla ilgilendiğiniz için teşekkürler. Ürün MOC kondisyonda koruma kutusundadır. Sormak istediğiniz bir detay var mı?`,
      timestamp: '14:22',
    },
    {
      id: 'm2',
      conversationId: 'c1',
      senderId: 'me',
      text: 'Merhaba! Blister çatlağı veya kartonet arkasında kıvrılma var mıdır? Patpat baloncuklu ambalaj ile kargolayabilir misiniz?',
      timestamp: '14:25',
    },
    {
      id: 'm3',
      conversationId: 'c1',
      senderId: 'seller',
      text: 'Kesinlikle hiçbir blister çatlağı yoktur (10/10 MOC). Tüm gönderilerimizi özel zırhlı mukavva kutu ve patpat sararak kargoluyoruz.',
      timestamp: '14:28',
    },
  ]);

  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      conversationId: 'c1',
      senderId: 'me',
      text: inputText,
      timestamp: 'Şimdi',
    };

    setMessages([...messages, newMsg]);
    setInputText('');

    // Simulated auto-reply from seller after 1.5 seconds
    setTimeout(() => {
      const autoReply: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        conversationId: 'c1',
        senderId: 'seller',
        text: 'Teklifinizi aldım. GoDiecast Güvenli Havuz üzerinden sipariş oluşturursanız yarın sabah kargoya teslim edebilirim.',
        timestamp: 'Şimdi',
      };
      setMessages((prev) => [...prev, autoReply]);
    }, 1500);
  };

  const handleQuickOffer = (amount: number) => {
    const offerMsg: ChatMessage = {
      id: `m-offer-${Date.now()}`,
      conversationId: 'c1',
      senderId: 'me',
      text: `Fiyat Teklifi: ₺${amount.toLocaleString('tr-TR')} (GoDiecast Güvenli Ödeme Kapsamında)`,
      timestamp: 'Şimdi',
      offerDetails: {
        type: 'price',
        amount,
        status: 'pending',
      },
    };
    setMessages([...messages, offerMsg]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl h-[85vh] shadow-2xl text-slate-100 flex flex-col my-auto relative overflow-hidden">
        {/* Chat Header */}
        <div className="bg-slate-950 p-3.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={listing.seller.avatar}
              alt={listing.seller.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-slate-700"
            />
            <div>
              <div className="flex items-center gap-1">
                <h3 className="font-bold text-sm text-slate-100">{listing.seller.name}</h3>
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <span className="text-[10px] text-slate-400 block truncate max-w-[200px]">
                İlan: {listing.title}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Banner Bar */}
        <div className="bg-slate-950/60 px-4 py-2 border-b border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 truncate">
            <img
              src={listing.photos[0]}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded object-cover"
            />
            <span className="font-bold text-slate-200 truncate">{listing.title}</span>
          </div>
          <span className="font-black text-red-400 font-mono flex-shrink-0">
            ₺{listing.price.toLocaleString('tr-TR')}
          </span>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/40">
          {messages.map((msg) => {
            const isMe = msg.senderId === 'me';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3 rounded-2xl text-xs leading-relaxed space-y-1.5 ${
                    isMe
                      ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-br-none'
                      : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Special Offer Box inside chat */}
                  {msg.offerDetails && (
                    <div className="mt-2 p-2 bg-slate-950/60 rounded-xl border border-amber-500/40 text-amber-300 font-mono text-[11px]">
                      ⚡ Bekleyen Fiyat Teklifi: ₺{msg.offerDetails.amount}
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

        {/* Quick Offer Presets */}
        <div className="px-3 py-1.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[10px] text-slate-400 whitespace-nowrap">Hızlı Teklif:</span>
          <button
            onClick={() => handleQuickOffer(Math.round(listing.price * 0.9))}
            className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 px-2.5 py-1 rounded-lg font-mono font-bold whitespace-nowrap"
          >
            ₺{Math.round(listing.price * 0.9)} (%10 İndirim)
          </button>
          <button
            onClick={() => handleQuickOffer(Math.round(listing.price * 0.95))}
            className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 px-2.5 py-1 rounded-lg font-mono font-bold whitespace-nowrap"
          >
            ₺{Math.round(listing.price * 0.95)} (%5 İndirim)
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            placeholder="Mesajınızı veya özel teklifinizi yazın..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500"
          />

          <button
            type="submit"
            className="p-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition flex items-center justify-center cursor-pointer shadow-md shadow-red-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

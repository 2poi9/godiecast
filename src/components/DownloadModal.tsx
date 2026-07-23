import React from 'react';
import { X, Download, Github, Code, CheckCircle2, Terminal, ExternalLink, Package } from 'lucide-react';

interface DownloadModalProps {
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl text-slate-100 overflow-hidden my-auto relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-600/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Uygulamayı İndir / Dışa Aktar</h3>
              <p className="text-[11px] text-slate-400">Kaynak Kodlar & Proje Paketi (ZIP / GitHub)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          {/* Method 1: Platform Menu Export */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Package className="w-4 h-4" />
              <span>1. AI Studio Üst Menüsünden İndir (ZIP / GitHub)</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Ekranın sağ üst köşesindeki <strong>Ayarlar / Paylaş (Settings / Export)</strong> menüsünden tüm <strong>GoDiecast React + Vite + TypeScript</strong> projesini tek tıkla ZIP formatında bilgisayarınıza indirebilir veya GitHub reponuza aktarabilirsiniz.
            </p>
          </div>

          {/* Method 2: Local Run Commands */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
              <Terminal className="w-4 h-4" />
              <span>2. Bilgisayarınızda Çalıştırma Komutları</span>
            </div>
            <p className="text-slate-400">ZIP dosyasını indirdikten sonra terminalinizde şu komutları çalıştırın:</p>
            <div className="bg-slate-900 p-3 rounded-xl font-mono text-[11px] text-emerald-400 border border-slate-800 space-y-1">
              <div># Bağımlılıkları yükleyin</div>
              <div className="text-white">npm install</div>
              <div className="pt-1 text-slate-500"># Geliştirici sunucusunu başlatın</div>
              <div className="text-white">npm run dev</div>
            </div>
          </div>

          {/* Method 3: Mobile PWA / Standalone App */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>3. Telefona Uygulama Olarak Ekle (PWA)</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Mobil tarayıcınızda (Safari / Chrome) <strong>"Ana Ekrana Ekle"</strong> butonuna basarak GoDiecast uygulamasını telefonunuza doğrudan bir uygulama olarak yükleyebilirsiniz.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-xl transition shadow-lg shadow-red-600/30 cursor-pointer"
          >
            Anladım, Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

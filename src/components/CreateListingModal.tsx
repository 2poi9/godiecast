import React, { useState, useRef } from 'react';
import { ListingItem, DiecastBrand, DiecastScale, RarityTier, ConditionRating, ListingType } from '../types';
import { requestAiValuation, generateAiListingDescription } from '../services/geminiService';
import { TURKEY_CITIES } from '../data/cities';
import { X, Sparkles, Upload, Check, AlertCircle, Camera, Loader2, ArrowRight, MapPin, ImagePlus, Trash2, Star, Plus } from 'lucide-react';

interface CreateListingModalProps {
  onClose: () => void;
  onSubmit: (listing: ListingItem) => void;
  currentUser?: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    city: string;
    completedSales?: number;
  } | null;
  listingToEdit?: ListingItem | null;
}

const PRESET_SAMPLE_PHOTOS = [
  { name: 'Skyline BNR34', url: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Porsche 911 GT3', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
  { name: 'Datsun 510 RLC', url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mustang GT', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Lamborghini Huracan', url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Mazda RX-7 STH', url: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80' },
  { name: 'Corvette C8', url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
];

export const CreateListingModal: React.FC<CreateListingModalProps> = ({
  onClose,
  onSubmit,
  currentUser,
  listingToEdit,
}) => {
  const [title, setTitle] = useState(listingToEdit ? listingToEdit.title : '');
  const [brand, setBrand] = useState<DiecastBrand>(listingToEdit ? listingToEdit.brand : 'Hot Wheels');
  const [scale, setScale] = useState<DiecastScale>(listingToEdit ? listingToEdit.scale : '1:64');
  const [series, setSeries] = useState(listingToEdit ? listingToEdit.series : 'Mainline 2024');
  const [rarity, setRarity] = useState<RarityTier>(listingToEdit ? listingToEdit.rarity : 'Mainline');
  const [condition, setCondition] = useState<ConditionRating>(listingToEdit ? listingToEdit.condition : 'MOC (Mint on Card)');
  const [listingType, setListingType] = useState<ListingType>(listingToEdit ? listingToEdit.listingType : 'sale_or_trade');
  const [price, setPrice] = useState<number>(listingToEdit ? listingToEdit.price : 250);
  const [tradeWishlist, setTradeWishlist] = useState(listingToEdit ? listingToEdit.tradeWishlist || '' : '');
  const [description, setDescription] = useState(listingToEdit ? listingToEdit.description : '');
  const [city, setCity] = useState<string>(
    listingToEdit ? listingToEdit.location.split(' / ')[0] || 'İstanbul' : currentUser?.city || 'İstanbul'
  );
  const [district, setDistrict] = useState<string>(
    listingToEdit ? listingToEdit.location.split(' / ')[1] || '' : 'Kadıköy'
  );

  // Photo management (Min 1, Max 7)
  const [photos, setPhotos] = useState<string[]>(
    listingToEdit && listingToEdit.photos.length > 0
      ? listingToEdit.photos
      : ['https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=800&q=80']
  );
  const [customPhotoInput, setCustomPhotoInput] = useState('');
  const [showAddUrlInput, setShowAddUrlInput] = useState(false);
  const [photoErrorMsg, setPhotoErrorMsg] = useState<string | null>(null);

  const [cardRating, setCardRating] = useState<number>(listingToEdit ? listingToEdit.cardConditionRating || 10 : 10);
  const [blisterRating, setBlisterRating] = useState<number>(listingToEdit ? listingToEdit.blisterConditionRating || 10 : 10);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // AI Service states
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  // File upload from device gallery
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList: File[] = Array.from(files);
    const availableSlots = 7 - photos.length;
    if (availableSlots <= 0) {
      setPhotoErrorMsg('En fazla 7 adet fotoğraf ekleyebilirsiniz.');
      return;
    }

    const filesToProcess = fileList.slice(0, availableSlots);
    const loadedPhotos: string[] = [];
    let processed = 0;

    filesToProcess.forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          loadedPhotos.push(event.target.result as string);
        }
        processed++;
        if (processed === filesToProcess.length) {
          setPhotos((prev) => [...prev, ...loadedPhotos]);
          setPhotoErrorMsg(null);
        }
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Photo actions
  const handleAddPhoto = (url: string) => {
    if (photos.length >= 7) {
      setPhotoErrorMsg('En fazla 7 adet fotoğraf ekleyebilirsiniz.');
      return;
    }
    if (!url.trim()) return;
    setPhotos([...photos, url.trim()]);
    setCustomPhotoInput('');
    setShowAddUrlInput(false);
    setPhotoErrorMsg(null);
  };

  const handleRemovePhoto = (index: number) => {
    if (photos.length <= 1) {
      setPhotoErrorMsg('İlanınız için en az 1 adet fotoğraf gereklidir.');
      return;
    }
    setPhotos(photos.filter((_, i) => i !== index));
    setPhotoErrorMsg(null);
  };

  const handleSetPrimaryPhoto = (index: number) => {
    if (index === 0) return;
    const selected = photos[index];
    const remaining = photos.filter((_, i) => i !== index);
    setPhotos([selected, ...remaining]);
    setPhotoErrorMsg(null);
  };

  // Handle AI Auto Valuation & Auto Description
  const handleAiAssist = async () => {
    if (!title) {
      alert('Lütfen önce ilan başlığını giriniz (Örn: Hot Wheels Nissan Skyline R34 STH)');
      return;
    }

    setIsAiLoading(true);
    setAiMessage('Gemini Yapay Zeka Diecast Eksperti analizi başlatıyor...');

    try {
      const valuation = await requestAiValuation({
        title,
        brand,
        scale,
        series,
        rarity,
        condition,
      });

      if (valuation.recommendedPrice) {
        setPrice(valuation.recommendedPrice);
      }

      setAiMessage(`AI Değerlemesi Tamamlandı! Önerilen Fiyat: ₺${valuation.recommendedPrice} (${valuation.marketDemand})`);

      // Generate Auto Description
      const autoDesc = await generateAiListingDescription({
        title,
        brand,
        series,
        rarity,
        condition,
        tradeWishlist,
      });

      if (autoDesc) {
        setDescription(autoDesc + `\n\n📍 Lokasyon: ${city} / ${district}`);
      }
    } catch (error) {
      console.error(error);
      setAiMessage('Açıklama üretildi. Fiyat manuel düzenlenebilir.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    if (photos.length < 1) {
      setPhotoErrorMsg('Lütfen en az 1 adet fotoğraf ekleyin.');
      return;
    }

    if (photos.length > 7) {
      setPhotoErrorMsg('En fazla 7 adet fotoğraf yükleyebilirsiniz.');
      return;
    }

    const fullLocation = district ? `${city} / ${district}` : city;

    const listingItem: ListingItem = listingToEdit
      ? {
          ...listingToEdit,
          title,
          description: description || `${title} - GoDiecast Güvenli Havuz ilanıdır. Lokasyon: ${fullLocation}.`,
          brand,
          scale,
          series,
          price: Number(price),
          estimatedMarketValue: Math.round(Number(price) * 1.05),
          listingType,
          tradeWishlist,
          rarity,
          condition,
          photos: photos,
          location: fullLocation,
          cardConditionRating: cardRating,
          blisterConditionRating: blisterRating,
          seller: {
            ...listingToEdit.seller,
            name: currentUser?.name ? `${currentUser.name} (Siz)` : listingToEdit.seller.name,
            avatar: currentUser?.avatar || listingToEdit.seller.avatar,
            city: city || currentUser?.city || listingToEdit.seller.city,
          },
        }
      : {
          id: `hw-user-${Date.now()}`,
          title,
          description: description || `${title} - GoDiecast Güvenli Havuz ilanıdır. Lokasyon: ${fullLocation}.`,
          brand,
          scale,
          series,
          price: Number(price),
          estimatedMarketValue: Math.round(Number(price) * 1.05),
          listingType,
          tradeWishlist,
          rarity,
          condition,
          photos: photos,
          seller: {
            id: currentUser?.id || `usr-${Date.now()}`,
            name: currentUser?.name ? `${currentUser.name} (Siz)` : 'Koleksiyoner',
            avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
            rating: 5.0,
            reviewCount: 0,
            isVerified: true,
            badges: ['Güvenilir Satıcı', 'Doğrulanmış Üye'],
            completedSalesCount: currentUser?.completedSales || 0,
            joinedYear: '2026',
            city: city || currentUser?.city || 'İstanbul',
          },
          location: fullLocation,
          likesCount: 0,
          dateAdded: 'Az önce',
          status: 'active',
          viewsCount: 1,
          escrowProtected: true,
          cardConditionRating: cardRating,
          blisterConditionRating: blisterRating,
        };

    onSubmit(listingItem);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl text-slate-100 overflow-hidden my-auto relative">
        {/* Header */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400 font-bold">
              DC
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-100">
                {listingToEdit ? 'İlanı Düzenle' : 'Yeni Diecast İlanı Oluştur'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {listingToEdit
                  ? 'İlan bilgilerinizde, fiyatında veya görsellerinde değişiklik yapın'
                  : 'Aracınızın fotoğraflarını galerinizden yükleyin ve ilana çıkarın'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* AI Assistance Button Bar */}
          <div className="p-3 rounded-xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-orange-950/50 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
              <div>
                <span className="font-bold text-xs text-amber-300 block">
                  Gemini AI Otomatik Ekspertiz & Açıklama
                </span>
                <span className="text-[10px] text-slate-400">
                  Model ismini yazın, AI piyasa değerini ve profesyonel ilanı hazırlasın
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAiAssist}
              disabled={isAiLoading}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3 py-1.5 rounded-lg transition shadow-md shadow-amber-500/20 flex items-center gap-1.5 self-end sm:self-auto cursor-pointer"
            >
              {isAiLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Analiz Ediliyor...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI ile Değerle</span>
                </>
              )}
            </button>
          </div>

          {aiMessage && (
            <div className="p-2.5 rounded-lg bg-slate-950 text-xs text-amber-300 border border-amber-500/30 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{aiMessage}</span>
            </div>
          )}

          {/* Model Title */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              İlan / Araç Başlığı <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Örn: Hot Wheels Nissan Skyline GT-R BNR34 STH 2020 Case Q"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-red-500 font-medium"
            />
          </div>

          {/* Photos Upload Section (Min 1, Max 7 with Square Box Previews) */}
          <div className="space-y-3 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
            {/* Hidden File Input for Device Gallery */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />

            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4 text-red-500" />
                <span>İlan Fotoğrafları</span>
                <span className="text-[10px] text-slate-400 font-normal">
                  (En az 1, En çok 7 fotoğraf)
                </span>
              </label>

              <span className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded-md ${
                photos.length >= 1 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {photos.length} / 7
              </span>
            </div>

            {/* Gallery Upload Main Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 p-2 bg-slate-900/90 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={photos.length >= 7}
                className="flex-1 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 hover:from-red-500 hover:to-amber-500 disabled:opacity-50 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-red-600/25 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Galeriden / Cihazdan Fotoğraf Yükle</span>
              </button>

              {!showAddUrlInput && (
                <button
                  type="button"
                  onClick={() => setShowAddUrlInput(true)}
                  className="text-slate-400 hover:text-white text-xs underline font-medium text-center px-2 py-1"
                >
                  + Web URL Gir
                </button>
              )}
            </div>

            {photoErrorMsg && (
              <div className="p-2 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-[11px] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                <span>{photoErrorMsg}</span>
              </div>
            )}

            {/* Square Thumbnails Preview Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-1">
              {photos.map((url, idx) => (
                <div
                  key={idx}
                  className={`group relative aspect-square rounded-xl overflow-hidden bg-slate-900 border-2 transition-all ${
                    idx === 0 ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <img
                    src={url}
                    alt={`Foto ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Kapak Fotoğrafı Badge for 1st image */}
                  {idx === 0 && (
                    <span className="absolute top-1 left-1 bg-amber-500 text-slate-950 font-black text-[8px] px-1 py-0.5 rounded shadow">
                      Kapak
                    </span>
                  )}

                  {/* Actions overlay on hover */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 p-1">
                    {idx !== 0 && (
                      <button
                        type="button"
                        onClick={() => handleSetPrimaryPhoto(idx)}
                        title="Kapak Fotoğrafı Yap"
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 p-1 rounded-md text-[9px] font-extrabold cursor-pointer"
                      >
                        <Star className="w-3 h-3 fill-slate-950" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(idx)}
                      title="Sil"
                      className="bg-red-600 hover:bg-red-500 text-white p-1 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add New Photo Square Button if < 7 */}
              {photos.length < 7 && (
                <button
                  type="button"
                  onClick={() => setShowAddUrlInput(!showAddUrlInput)}
                  className="aspect-square rounded-xl border-2 border-dashed border-slate-700 hover:border-red-500 bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-red-400 flex flex-col items-center justify-center p-1 transition cursor-pointer"
                >
                  <Plus className="w-5 h-5 mb-0.5" />
                  <span className="text-[9px] font-bold text-center leading-none">Foto Ekle</span>
                </button>
              )}
            </div>

            {/* Quick Add Presets / Custom URL Box */}
            <div className="pt-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1.5">
                <span>Örnek diecast fotoğraflarından hızlıca ekleyin:</span>
                {!showAddUrlInput && (
                  <button
                    type="button"
                    onClick={() => setShowAddUrlInput(true)}
                    className="text-red-400 hover:underline font-bold"
                  >
                    + Özel Foto URL Gir
                  </button>
                )}
              </div>

              {/* Sample Photo Preset Chips */}
              <div className="flex flex-wrap gap-1.5">
                {PRESET_SAMPLE_PHOTOS.map((sample) => {
                  const isAdded = photos.includes(sample.url);
                  return (
                    <button
                      key={sample.name}
                      type="button"
                      disabled={isAdded || photos.length >= 7}
                      onClick={() => handleAddPhoto(sample.url)}
                      className={`text-[10px] px-2.5 py-1 rounded-lg border font-semibold transition cursor-pointer flex items-center gap-1 ${
                        isAdded
                          ? 'bg-emerald-950/50 border-emerald-800 text-emerald-400 opacity-60 cursor-not-allowed'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span>{sample.name}</span>
                      {isAdded ? <Check className="w-3 h-3 text-emerald-400" /> : <Plus className="w-3 h-3 text-slate-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Custom URL Input Box when toggled */}
              {showAddUrlInput && (
                <div className="mt-2.5 p-2 bg-slate-900 rounded-xl border border-slate-800 flex items-center gap-2">
                  <input
                    type="url"
                    placeholder="https://... görsel web adresi yapıştırın"
                    value={customPhotoInput}
                    onChange={(e) => setCustomPhotoInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddPhoto(customPhotoInput)}
                    className="bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    Ekle
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddUrlInput(false)}
                    className="text-slate-400 hover:text-white text-xs px-2"
                  >
                    Kapat
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* City (81 Turkey Cities) & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950/70 p-3 rounded-2xl border border-slate-800">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>Bulunduğu Şehir (81 İl)</span>
                <span className="text-red-500">*</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-bold"
              >
                {TURKEY_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                İlçe / Semt
              </label>
              <input
                type="text"
                placeholder="Örn: Kadıköy, Çankaya, Karşıyaka..."
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Brand, Scale, Series */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Marka</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value as DiecastBrand)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              >
                <option value="Hot Wheels">Hot Wheels</option>
                <option value="Matchbox">Matchbox</option>
                <option value="Mini GT">Mini GT</option>
                <option value="Kaido House">Kaido House</option>
                <option value="Inno64">Inno64</option>
                <option value="Majorette">Majorette</option>
                <option value="Greenlight">Greenlight</option>
                <option value="Auto World">Auto World</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Ölçek</label>
              <select
                value={scale}
                onChange={(e) => setScale(e.target.value as DiecastScale)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              >
                <option value="1:64">1:64</option>
                <option value="1:43">1:43</option>
                <option value="1:24">1:24</option>
                <option value="1:18">1:18</option>
                <option value="1:32">1:32</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Seri / Yıl</label>
              <input
                type="text"
                placeholder="Örn: Boulevard #64 veya 2023 Case N"
                value={series}
                onChange={(e) => setSeries(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Rarity Tier & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Nadirlik Seviyesi
              </label>
              <select
                value={rarity}
                onChange={(e) => setRarity(e.target.value as RarityTier)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-300 font-bold focus:outline-none focus:border-amber-500"
              >
                <option value="Mainline">Mainline (Standart)</option>
                <option value="Treasure Hunt (TH)">Treasure Hunt (TH)</option>
                <option value="Super Treasure Hunt (STH)">Super Treasure Hunt (STH 🔥)</option>
                <option value="Premium">Premium</option>
                <option value="Boulevard">Boulevard</option>
                <option value="Car Culture">Car Culture</option>
                <option value="Red Line Club (RLC)">Red Line Club (RLC 💎)</option>
                <option value="Chase / Limited">Chase / Limited</option>
                <option value="Custom">Custom / Modifiyeli</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Genel Kondisyon
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ConditionRating)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              >
                <option value="MOC (Mint on Card)">MOC (Mint on Card - Kusursuz)</option>
                <option value="Kartonet Hasarlı">Kartonet Hasarlı / Kıvrık</option>
                <option value="Blister Hasarlı">Blister Hasarlı / Çatlak</option>
                <option value="Loose (Kutusuz/Açık)">Loose (Kutusuz / Açık)</option>
                <option value="Açılmış Kutulu">Açılmış Kutulu</option>
              </select>
            </div>
          </div>

          {/* Card & Blister Score Sliders */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
            <span className="text-xs font-bold text-slate-300 block">
              Detaylı Kondisyon Skorları (1 - 10 Puan)
            </span>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Kartonet Sağlamlığı:</span>
                  <span className="font-bold text-emerald-400">{cardRating}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={cardRating}
                  onChange={(e) => setCardRating(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Blister (Plastik) Şeffaflığı:</span>
                  <span className="font-bold text-emerald-400">{blisterRating}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={blisterRating}
                  onChange={(e) => setBlisterRating(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Listing Type & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">İlan Tipi</label>
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value as ListingType)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              >
                <option value="sale_or_trade">Hem Satılık Hem Takaslık</option>
                <option value="sale">Sadece Satılık (Sabit Fiyat)</option>
                <option value="trade">Sadece Takaslık</option>
                <option value="auction">Açık Artırma (Müzayede)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Fiyat (₺ TRY)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-red-400 font-mono font-bold focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Trade Wishlist Notes */}
          {(listingType === 'trade' || listingType === 'sale_or_trade') && (
            <div>
              <label className="block text-xs font-bold text-sky-300 mb-1">
                Aradığınız Takas Modelleri (Opsiyonel)
              </label>
              <input
                type="text"
                placeholder="Örn: Skyline GT-R R34, Kaido House Datsun 510 veya JDM Premiumlar"
                value={tradeWishlist}
                onChange={(e) => setTradeWishlist(e.target.value)}
                className="w-full bg-slate-950 border border-sky-900/60 rounded-xl px-3 py-2 text-xs text-sky-200 focus:outline-none focus:border-sky-500"
              />
            </div>
          )}

          {/* Detailed Description */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              İlan Açıklaması
            </label>
            <textarea
              rows={4}
              placeholder="Ürünün detayları, saklanma koşulları ve teslimat bilgileri..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-red-500 leading-relaxed"
            />
          </div>

          {/* Collector Terms Notice */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs flex items-center gap-2">
            <Check className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <p className="text-[11px]">
              İlanınız GoDiecast Koleksiyoner Topluluğu kuralları çerçevesinde yayınlanır. Alıcılar sizinle mesaj veya teklif üzerinden iletişime geçebilir.
            </p>
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
            >
              İptal
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs shadow-lg shadow-red-600/30 transition flex items-center gap-2 cursor-pointer"
            >
              <span>İlanı Yayına Al</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

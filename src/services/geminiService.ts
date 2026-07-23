import { ValuationResult } from '../types';

export async function requestAiValuation(params: {
  title: string;
  brand: string;
  scale: string;
  series: string;
  rarity: string;
  condition: string;
  notes?: string;
}): Promise<ValuationResult> {
  try {
    const response = await fetch('/api/gemini/evaluate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`Server returned status: ${response.status}`);
    }

    const data = await response.json();
    if (data.error) {
      throw new Error(data.error);
    }

    return data.result as ValuationResult;
  } catch (error) {
    console.warn('AI Valuation fallback used due to:', error);
    // Intelligent fallback estimation based on rarity rules
    const isSTH = params.rarity.includes('STH') || params.rarity.includes('Super Treasure Hunt');
    const isRLC = params.rarity.includes('RLC') || params.rarity.includes('Red Line');
    const isTH = params.rarity.includes('Treasure Hunt') && !isSTH;
    const isPremium = params.rarity.includes('Premium') || params.rarity.includes('Boulevard') || params.rarity.includes('Car Culture');
    const isMOC = params.condition.includes('MOC');

    let basePrice = 180;
    if (isSTH) basePrice = 3200;
    else if (isRLC) basePrice = 4500;
    else if (isPremium) basePrice = 650;
    else if (isTH) basePrice = 400;

    if (!isMOC) {
      basePrice = Math.round(basePrice * 0.65);
    }

    const minVal = Math.round(basePrice * 0.9);
    const maxVal = Math.round(basePrice * 1.15);

    return {
      modelName: params.title || `${params.brand} ${params.series}`,
      series: params.series || 'Genel Seri',
      rarity: params.rarity as any,
      estimatedValueMin: minVal,
      estimatedValueMax: maxVal,
      recommendedPrice: basePrice,
      conditionImpact: isMOC ? 'MOC (10/10) kondisyon piyasa değerini korumaktadır.' : 'Açık / Hasarlı kondisyon değerini %35 oranında düşürmektedir.',
      marketDemand: isSTH || isRLC ? 'Çok Yüksek 🔥' : isPremium ? 'Yüksek' : 'Orta',
      collectorNotes: `${params.brand} ${params.series} diecast koleksiyonerleri arasında yüksek talep gören ve Türkiye ikincil piyasasında likiditesi yüksek bir modeldir.`,
      suggestedTags: ['#GoDiecast', '#HotWheelsTurkiye', `#${params.brand.replace(/\s+/g, '')}`, '#Koleksiyon', '#DiecastPazari']
    };
  }
}

export async function generateAiListingDescription(params: {
  title: string;
  brand: string;
  series: string;
  rarity: string;
  condition: string;
  tradeWishlist?: string;
}): Promise<string> {
  try {
    const response = await fetch('/api/gemini/generate-description', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error(`Server status: ${response.status}`);
    }

    const data = await response.json();
    return data.description || '';
  } catch (error) {
    console.warn('AI Description fallback used:', error);
    return `🔥 GoDiecast İlanı: ${params.title}\n\n• Marka/Ölçek: ${params.brand} (1:64)\n• Seri: ${params.series}\n• Nadirlik: ${params.rarity}\n• Kondisyon: ${params.condition}\n\nÜrün GoDiecast Güvenli Havuz koruması altındadır. Zırhlı kargo kutusu ve baloncuklu ambalaj ile zarar görmeden sevk edilecektir.${params.tradeWishlist ? `\n\n🔄 Takas İsteği: ${params.tradeWishlist}` : ''}`;
  }
}

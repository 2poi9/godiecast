import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper lazy init for Gemini API
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({ apiKey });
  };

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'GoDiecast API' });
  });

  // AI Diecast Valuation Endpoint
  app.post('/api/gemini/evaluate', async (req, res) => {
    try {
      const { title, brand, scale, series, rarity, condition, notes } = req.body;
      const ai = getAi();

      if (!ai) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
      }

      const prompt = `
Sen Türkiye'nin en tecrübeli Diecast ve Hot Wheels uzmanı ve GoDiecast platformu baş eksperisin.
Aşağıdaki diecast model bilgilerini analiz ederek Türkiye 2. el ikincil pazar koşullarında gerçekçi bir piyasa değerlemesi ve eksper raporu üret.

Model Detayları:
- Başlık/Model: ${title || 'Bilinmiyor'}
- Marka: ${brand || 'Hot Wheels'}
- Ölçek: ${scale || '1:64'}
- Seri: ${series || 'Mainline'}
- Nadirlik Derecesi: ${rarity || 'Mainline'}
- Kondisyon: ${condition || 'MOC'}
- Ek Notlar: ${notes || 'Yok'}

Yanıtını YALNIZCA aşağıdaki geçerli JSON formatında döndür (başka açıklama veya markdown ekleme):
{
  "modelName": "${title || brand + ' ' + series}",
  "series": "${series}",
  "rarity": "${rarity}",
  "estimatedValueMin": 1500,
  "estimatedValueMax": 1800,
  "recommendedPrice": 1650,
  "conditionImpact": "MOC (10/10) kondisyon piyasa değerini tam olarak korumaktadır.",
  "marketDemand": "Çok Yüksek 🔥",
  "collectorNotes": "Türkiye piyasasında koleksiyonerler arasında yüksek likiditeye sahip aranılan bir parçadır.",
  "suggestedTags": ["#GoDiecast", "#HotWheelsTurkiye", "#Koleksiyon"]
}
Fiyat değerlerini Türk Lirası (₺ TRY) olarak gerçekçi belirle (Örn: STH modeller 2500-4500 TL arası, RLC 3000-6000 TL arası, Boulevard/Car Culture Premiumlar 500-900 TL arası, Mainline 100-250 TL arası).
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Gemini returned empty text');
      }

      const parsed = JSON.parse(responseText);
      return res.json({ result: parsed });
    } catch (err: any) {
      console.error('Error in /api/gemini/evaluate:', err);
      return res.status(500).json({ error: err.message || 'Valuation service error' });
    }
  });

  // AI Auto Description Generator Endpoint
  app.post('/api/gemini/generate-description', async (req, res) => {
    try {
      const { title, brand, series, rarity, condition, tradeWishlist } = req.body;
      const ai = getAi();

      if (!ai) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
      }

      const prompt = `
Sen GoDiecast platformunda profesyonel bir diecast satıcısısın.
Aşağıdaki ürün özellikleri için koleksiyonerlerin dikkatini çekecek, samimi, ayrıntılı ve güven veren Türkçe bir ilan açıklaması yaz.

Ürün Özellikleri:
- İlan Başlığı: ${title}
- Marka: ${brand}
- Seri: ${series}
- Nadirlik: ${rarity}
- Kondisyon: ${condition}
${tradeWishlist ? `- Takas Tercihi: ${tradeWishlist}` : ''}

Açıklamada şunlar bulunsun:
1. Ürün kondisyonu (kartonet, blister, boya durumu)
2. Koleksiyon değeri ve nadirliği
3. GoDiecast Güvenli Havuz koruması ve özenli kargo garantisi vurgusu.
Metni temiz madde işaretleriyle biçimlendir. Ekstra intro yapmadan doğrudan açıklama metnini döndür.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });

      return res.json({ description: response.text || '' });
    } catch (err: any) {
      console.error('Error in /api/gemini/generate-description:', err);
      return res.status(500).json({ error: err.message || 'Description generation failed' });
    }
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GoDiecast Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

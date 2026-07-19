/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined. AI Chat features will fall back to smart template responses.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

const ai = getGeminiClient();

// API: Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Context-Aware Chat Advisor for Ahmed El-Naqeeb
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages, financialSummary, elementsSummary } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'مطلوب مصفوفة رسائل صالحة.' });
    }

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || !lastMessage.text) {
      return res.status(400).json({ error: 'الرسالة الأخيرة فارغة.' });
    }

    // Contextual system prompt for Egypt/Alexandria football pitch planning
    const systemInstruction = `
أنت مستشار وخبير هندسي ومالي مخصص لمشاريع الاستثمار الرياضي في مصر، وتحديداً في منطقة محرم بك بمحافظة الإسكندرية.
أنت تقدم المشورة الفنية والإدارية والمالية للمستثمر الرياضي "أحمد النقيب" (Ahmad El-Naqeeb)، صاحب الأرض البالغة مساحتها 2000 متر مربع. هاتف أحمد النقيب هو: 01010781451.

الوضع الحالي للمشروع الذي اختاره الأستاذ أحمد النقيب في لوحة التحكم التفاعلية:
${JSON.stringify(financialSummary, null, 2)}
المكونات الإنشائية الحالية للموقع:
${JSON.stringify(elementsSummary, null, 2)}

إرشادات هامة في ردودك:
1. خاطب أحمد النقيب دائماً بكل احترام وتقدير ("يا أستاذ أحمد"، "حضرة المستشار أحمد"، "باشمهندس أحمد").
2. ركز على تقديم نصائح حقيقية وملموسة بالأسعار المتداولة في السوق المصري لعام 2026 (تجهيز التربة، النجيل التركي المعتمد، إضاءة الليد، كابلات الكهرباء السويدي الأصلية).
3. تحدث عن جغرافية محرم بك بالإسكندرية (القرب من وسط البلد، الكثافة السكانية المرتفعة للغاية، سهولة الوصول، الحاجة لعزل أساس الملاعب لمقاومة مياه الأمطار الشتوية الغزيرة والنوات بالإسكندرية).
4. اقترح استراتيجيات تسويقية فعالة (مثل الشراكة مع أكاديميات الأهلي أو الزمالك أو الاتحاد السكندري، تنظيم دوريات رمضانية ضخمة، عقود رعاية مع شركات المشروبات أو الاتصالات لتعليق بانرات على الأسوار).
5. رد دائماً باللغة العربية بأسلوب احترافي، واضح ومقنع، واختصر الشرح في نقاط مركزة ومبهرة لتسهيل قراءتها.
`;

    // Map conversation history into Gemini format
    const contents = messages.map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    // If key is missing, return a beautiful simulated professional response
    if (!process.env.GEMINI_API_KEY) {
      const mockResponses: Record<string, string> = {
        default: `أهلاً بك يا أستاذ أحمد النقيب. يسعدني جداً استشارتك بخصوص مشروعك في محرم بك بمساحة 2000 متر مربع. 

هذه المنطقة متميزة للغاية بكثافتها السكانية العالية، مما يعني أن نسبة إشغال الملاعب ستتجاوز 80% خاصة في الفترات المسائية (من 5 مساءً حتى 1 صباحاً). أنصحك بالتركيز على جودة العشب التركي 5 سم، وسور شبكي مجلفن عالي الجودة لمقاومة الرطوبة المرتفعة بالإسكندرية. 

هل تفضل مناقشة خطوات استخراج التراخيص من مديرية الشباب والرياضة بالإسكندرية، أم تود الحديث عن تنظيم الأكاديميات والدوريات الرياضية لزيادة الإيرادات النهارية؟`
      };
      return res.json({ text: mockResponses.default });
    }

    // Call Gemini API using modern SDK pattern
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || '';
    res.json({ text: replyText });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'حدث خطأ في معالجة طلب الذكاء الاصطناعي.' });
  }
});

// Configure Vite middleware and static serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted for development.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static files from dist.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

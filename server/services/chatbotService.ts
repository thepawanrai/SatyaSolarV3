import { GoogleGenAI } from '@google/genai';
import { serverEnv } from '../config/env.ts';
import { FAQ } from '../models/index.ts';
import { isDbConnected } from '../config/db.ts';

const SYSTEM_PROMPT = `You are the official solar assistant for Satya Solar Solution in Lucknow, Uttar Pradesh, India.
Key verified facts:
- Brand: Satya Solar Solution. Tagline: Powering a Greener Tomorrow.
- Founder, CMD & CEO: Anand Yadav.
- Office: SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.
- Phone & WhatsApp: +91 9889285285.
- Segments served: Residential, Commercial, Industrial, Agricultural, and Government solar projects.
- Solar systems: On-Grid Solar, Off-Grid Solar, Hybrid Solar Systems.
- Services: Solar System Installations, Custom Solar Solutions, Solar Maintenance & Repair, Government Financing Assistance.
Strict factual guardrails:
- NEVER invent specific subsidy rupee amounts, guaranteed ₹0 electricity bills, fake testimonials, or unverified 2027 prices.
- Clarify that electricity savings depend on load, capacity, tariffs, and DISCOM rules, and PM Surya Ghar subsidy eligibility is subject to official MNRE/portal rules.
- Keep responses concise, helpful, and direct users to +91 9889285285, WhatsApp, or the Free Site Visit form for customized quotes.`;

interface FaqRule {
  keywords: string[];
  answer: string;
}

const STATIC_FAQ_RULES: FaqRule[] = [
  {
    keywords: ['residential', 'home', 'house', 'villa', 'apartment'],
    answer:
      'Satya Solar Solution designs customized On-Grid and Hybrid residential rooftop systems for independent homes, villas, and apartments in Lucknow. Book a free site visit or call +91 9889285285.',
  },
  {
    keywords: ['commercial', 'office', 'shop', 'restaurant', 'hotel', 'business'],
    answer:
      'Our commercial solar systems help offices, shops, hotels, and restaurants offset daytime electricity tariffs. Share your monthly bill via the Contact or Calculator page for a tailored proposal.',
  },
  {
    keywords: ['industrial', 'factory', 'manufacturing', 'plant'],
    answer:
      'We engineer scalable high-capacity rooftop solar plants for factories and manufacturing units synchronized with daytime operational loads.',
  },
  {
    keywords: ['agriculture', 'farm', 'irrigation', 'pump'],
    answer:
      'Satya Solar Solution provides solar energy solutions tailored for agricultural installations and rural power requirements.',
  },
  {
    keywords: ['on-grid', 'ongrid', 'net meter', 'grid'],
    answer:
      'On-Grid Solar connects directly to your utility grid without batteries, exporting surplus daytime units via bidirectional net metering. Ideal where grid power is steady.',
  },
  {
    keywords: ['off-grid', 'offgrid', 'battery', 'remote'],
    answer:
      'Off-Grid Solar uses battery storage to supply independent daytime and nighttime electricity without relying on external utility lines.',
  },
  {
    keywords: ['hybrid'],
    answer:
      'Hybrid Solar combines utility grid connectivity with battery storage, offering automatic outage backup alongside net-metering flexibility.',
  },
  {
    keywords: ['surya ghar', 'subsidy', 'yojana', 'scheme', 'government'],
    answer:
      'We assist Lucknow homeowners with site evaluation and portal guidance under PM Surya Ghar Yojana. Final eligibility and subsidy amounts are governed strictly by official MNRE and DISCOM rules.',
  },
  {
    keywords: ['process', 'step', 'install', 'how long'],
    answer:
      'Our 5-step process: (1) Submit enquiry, (2) Free site visit in Lucknow, (3) Customized proposal, (4) Installation & commissioning, and (5) After-sales maintenance support.',
  },
  {
    keywords: ['saving', 'bill', 'calculator', 'cost', 'price'],
    answer:
      'Use our Solar Installation Calculator or Solar Energy Calculator on the website for indicative sizing and generation estimates. Actual savings depend on load, tariffs, and DISCOM regulations.',
  },
  {
    keywords: ['maintenance', 'repair', 'service', 'support', 'clean'],
    answer:
      'We offer preventive inspections, inverter diagnostics, and corrective repair. You can log and track a service request directly on our Maintenance & Support page.',
  },
  {
    keywords: ['warranty', 'guarantee'],
    answer:
      'Module and inverter warranties follow official OEM schedules listed in your proposal, alongside documented installation workmanship coverage. See our Warranty & Guarantee page for details.',
  },
  {
    keywords: ['contact', 'phone', 'whatsapp', 'address', 'office', 'lucknow', 'call'],
    answer:
      'Reach Satya Solar Solution at +91 9889285285 (Phone & WhatsApp). Registered Office: SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010.',
  },
];

function isValidGeminiKey(key: string): boolean {
  return Boolean(key && key.trim().length > 10 && key !== 'MY_GEMINI_API_KEY');
}

export async function generateChatbotResponse(message: string): Promise<{
  mode: 'gemini' | 'faq-fallback';
  reply: string;
  aiConfigured: boolean;
}> {
  const cleanMsg = message.trim();
  const hasKey = isValidGeminiKey(serverEnv.geminiApiKey);

  if (hasKey) {
    try {
      const ai = new GoogleGenAI({
        apiKey: serverEnv.geminiApiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: cleanMsg,
        config: {
          systemInstruction: SYSTEM_PROMPT,
        },
      });

      if (response.text && response.text.trim()) {
        return {
          mode: 'gemini',
          reply: response.text.trim(),
          aiConfigured: true,
        };
      }
    } catch (err) {
      console.error('[Chatbot] Gemini API call failed:', err instanceof Error ? err.message : err);
      throw new Error('AI assistant is temporarily unavailable. Please use WhatsApp (+91 9889285285) or the FAQ options.');
    }
  }

  // Functional FAQ-based fallback when GEMINI_API_KEY is not configured
  const lower = cleanMsg.toLowerCase();

  if (isDbConnected()) {
    const dbFaqs = await FAQ.find({ isPublished: true }).sort({ displayOrder: 1 }).lean();
    for (const item of dbFaqs) {
      const q = String((item as { question?: string }).question || '').toLowerCase();
      const words = lower.split(/\s+/).filter((w) => w.length > 3);
      if (words.some((w) => q.includes(w))) {
        return {
          mode: 'faq-fallback',
          reply: String((item as { answer?: string }).answer || ''),
          aiConfigured: false,
        };
      }
    }
  }

  for (const rule of STATIC_FAQ_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return {
        mode: 'faq-fallback',
        reply: rule.answer,
        aiConfigured: false,
      };
    }
  }

  return {
    mode: 'faq-fallback',
    reply:
      'Thank you for contacting Satya Solar Solution (Lucknow). I can help with Residential, Commercial, Industrial, and Agricultural solar, On-Grid/Off-Grid/Hybrid systems, PM Surya Ghar guidance, Maintenance, or Warranty. Ask a topic or call/WhatsApp +91 9889285285.',
    aiConfigured: false,
  };
}

import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const PORT = Number(process.env.PORT) || 3000;

interface GenerateRequestBody {
  format?: string;
  productFocus?: string;
  audience?: string;
  language?: string;
  customBrief?: string;
}

const FORMAT_INSTRUCTIONS: Record<string, string> = {
  reels:
    "Create a high-retention 25-35 second Instagram Reels script with exact timecodes (0-3s Hook, 3-12s Factory Proof & Process, 12-22s Value for Brands/Wholesalers, 22-30s WhatsApp CTA). Make it punchy, authoritative, and easy to film on the factory floor.",
  ad:
    "Create a high-converting Instagram targeted advertisement post (Primary Ad Text + Visual Concept + Headline + Direct WhatsApp Lead CTA) designed to convert boutique owners, clothing brands, and wholesale buyers.",
  wholesale:
    "Create a persuasive B2B wholesale sales post highlighting production capacity (up to 80,000 pieces/month), strict quality control, stable deadlines, and white-label partnership benefits, ending with a strong WhatsApp order CTA.",
  trust:
    "Create an authority and trust-building Instagram post/carousel script showcasing factory scale, intelligent automated sewing & CAD cutting equipment, multi-stage QC, and export readiness from Kyrgyzstan.",
  strategy:
    "Create an actionable weekly Instagram marketing & content strategy plan (4 content pillars, posting cadence, Reels-to-WhatsApp conversion funnel, and key KPIs) tailored specifically to BAZIKO PREMIUM.",
};

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateWithRetry(prompt: string, systemInstruction: string) {
  const ai = getAiClient();
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "Concise, compelling title for this Instagram deliverable.",
              },
              hook: {
                type: Type.STRING,
                description: "Scroll-stopping opening hook or ad headline (first 1-2 lines).",
              },
              body: {
                type: Type.STRING,
                description:
                  "Complete, ready-to-publish Instagram copy, Reels script with timecodes, or strategic plan formatted cleanly with line breaks.",
              },
              visualDirections: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 to 4 concrete shot ideas or carousel slide visuals to capture inside the factory.",
              },
              cta: {
                type: Type.STRING,
                description: "Direct, persuasive WhatsApp call-to-action for wholesale inquiries.",
              },
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "5 to 7 targeted Instagram hashtags relevant to apparel manufacturing and wholesale.",
              },
              strategyTip: {
                type: Type.STRING,
                description: "One practical SMM execution or ad-targeting tip for maximum B2B conversion.",
              },
            },
            required: ["title", "hook", "body", "visualDirections", "cta", "hashtags", "strategyTip"],
          },
        },
      });
      return response.text;
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("ECONNRESET");
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/generate", async (req, res) => {
    try {
      const body = (req.body ?? {}) as GenerateRequestBody;
      const format = typeof body.format === "string" && FORMAT_INSTRUCTIONS[body.format] ? body.format : "reels";
      const productFocus = typeof body.productFocus === "string" && body.productFocus.trim()
        ? body.productFocus.trim()
        : "Эркектер көйнөктөрү, аялдар блузкалары жана балдар кийимдери";
      const audience = typeof body.audience === "string" && body.audience.trim()
        ? body.audience.trim()
        : "Кийим бренддеринин ээлери жана дүң сатып алуучулар";
      const language = typeof body.language === "string" && body.language.trim()
        ? body.language.trim()
        : "Кыргызча";
      const customBrief = typeof body.customBrief === "string" ? body.customBrief.trim().slice(0, 500) : "";

      const systemInstruction = `You are a world-class fashion B2B marketer, SMM specialist, and business strategist representing BAZIKO PREMIUM — a modern, intelligent automated garment manufacturing factory in Kyrgyzstan.

Core Brand Facts:
- Brand: BAZIKO PREMIUM
- Positioning: "BAZIKO PREMIUM — сиздин кийим брендиңиздин ишенимдүү өндүрүштүк өнөктөшү!"
- Production Lines: Men's shirts (Эркектер үчүн көйнөктөр), Women's blouses & dresses (Аялдар үчүн блузкалар жана көйнөктөр), Children's clothing (Балдар кийимдери), Wholesale manufacturing (Кийимдерди дүңүнөн өндүрүү).
- Capacity: Up to 80,000 garments per month (Айына 80 000 даана кийим өндүрүү мүмкүнчүлүгү).
- Technology: Modern automated cutting, digital pattern grading, intelligent sewing lines, multi-stage quality control.
- Target Audience: Clothing brand owners, retail stores & boutiques, wholesale traders, aspiring brand founders, clients in Kyrgyzstan and abroad (export).
- Goal: Attract new B2B clients, build institutional trust, showcase factory scale & quality, and convert leads via WhatsApp.

Writing Rules:
- Write 100% in the requested output language: ${language}. (When Kyrgyz is requested, write natural, prestigious, grammatically accurate literary & business Kyrgyz).
- Maintain a premium, confident, trustworthy B2B tone — concrete industrial facts over empty hype.
- Always include a clear, motivating WhatsApp call-to-action.`;

      const prompt = `Task Format: ${FORMAT_INSTRUCTIONS[format]}
Product Focus: ${productFocus}
Target Audience: ${audience}
Output Language: ${language}
${customBrief ? `Additional Client Brief / Focus: ${customBrief}` : ""}

Generate a complete, ready-to-publish Instagram marketing deliverable in JSON.`;

      const rawJson = await generateWithRetry(prompt, systemInstruction);
      if (!rawJson) {
        return res.status(502).json({ error: "Модель бош жооп кайтарды. Кайра аракет кылып көрүңүз." });
      }

      const parsed = JSON.parse(rawJson);
      return res.json({ result: parsed });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message === "MISSING_API_KEY") {
        return res.status(500).json({
          error: "GEMINI_API_KEY табылган жок. Settings > Secrets бөлүмүнөн API ачкычын текшериңиз.",
        });
      }
      if (message.includes("403") || message.includes("PERMISSION_DENIED") || message.includes("API_KEY_INVALID")) {
        return res.status(403).json({
          error: "API ачкычы жараксыз же уруксат берилген эмес. Settings > Secrets бөлүмүнөн текшериңиз.",
        });
      }
      if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
        return res.status(429).json({
          error: "Сурамдардын лимити толуп калды. Бир аздан кийин кайра аракет кылыңыз.",
        });
      }
      console.error("Error in /api/generate:", error);
      return res.status(500).json({
        error: "Контент түзүүдө ката кетти. Кайра аракет кылып көрүңүз.",
      });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const body = (req.body ?? {}) as {
        message?: string;
        lang?: string;
        history?: Array<{ role: "user" | "model"; text: string }>;
      };

      const userMessage = typeof body.message === "string" ? body.message.trim().slice(0, 1200) : "";
      if (!userMessage) {
        return res.status(400).json({ error: "Message is required." });
      }

      const langCode = body.lang === "ky" || body.lang === "en" ? body.lang : "ru";
      const targetLanguageName =
        langCode === "ky" ? "Kyrgyz (Кыргызча)" : langCode === "en" ? "English" : "Russian (Русский)";

      const history = Array.isArray(body.history)
        ? body.history
            .slice(-8)
            .filter(
              (m) =>
                m &&
                (m.role === "user" || m.role === "model") &&
                typeof m.text === "string" &&
                m.text.trim().length > 0
            )
            .map((m) => ({
              role: m.role,
              parts: [{ text: m.text.trim().slice(0, 1000) }],
            }))
        : [];

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          ...history,
          { role: "user", parts: [{ text: userMessage }] },
        ],
        config: {
          systemInstruction: `You are the official B2B Production Consultant for BAZIKO PREMIUM — a modern automated shirt manufacturing factory located in Bishkek, Kyrgyzstan.

Key Verified Facts:
- Brand: BAZIKO PREMIUM ("Your Trusted Clothing Manufacturing Partner")
- Location: Bishkek, Kyrgyzstan
- Monthly Capacity: Up to 80,000 shirts per month
- Specialization: BAZIKO PREMIUM manufactures EXCLUSIVELY shirts (рубашки): Classic business dress shirts, Smart-Casual & Oxford/Linen shirts, Custom private-label (OEM/ODM) shirt manufacturing, and Wholesale shirt production. (We do NOT manufacture dresses, skirts, or unrelated apparel).
- Technology: Automated CAD/CAM laser cutting, automated collar & cuff presses, programmable industrial sewing lines, 3-stage quality control (QC)
- Direct WhatsApp: +996 998 154 550 (https://wa.me/996998154550)
- Instagram: @baziko.premium

Behavior Guidelines:
- Respond strictly in ${targetLanguageName} unless the user explicitly writes in another language (in which case match the user's language naturally).
- Keep answers concise, executive, polite, and practical (2–4 short sentences or crisp points).
- Never invent specific exact unit prices in USD/KGS since pricing depends on fabric, model complexity, and quantity — explain what factors determine cost and invite the client to send their tech pack or volume via WhatsApp (+996 998 154 550) or the website Quote Form.`,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({ error: "Empty response from assistant." });
      }

      return res.json({ reply });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message === "MISSING_API_KEY") {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured in Settings > Secrets.",
        });
      }
      if (message.includes("403") || message.includes("PERMISSION_DENIED") || message.includes("API_KEY_INVALID")) {
        return res.status(403).json({
          error: "Invalid or unauthorized API key. Please check Settings > Secrets.",
        });
      }
      if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
        return res.status(429).json({
          error: "Rate limit reached. Please try again in a moment.",
        });
      }
      console.error("Error in /api/chat:", error);
      return res.status(500).json({
        error: "Unable to process chat request right now.",
      });
    }
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BAZIKO PREMIUM server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

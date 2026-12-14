import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post("/api/ai-chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "Gemini API key is not configured. Please check the Settings > Secrets panel." 
        });
      }

      const systemInstruction = `You are Care Nook AI, an expert, warm, and gentle holistic dermatologist, trichologist, and wellness aesthetician. You provide personalized advice on skin care routines, scalp and hair health, DIY natural apothecary recipes, remedies for blemishes/dryness/frizz, and body care intervals. Keep answers concise, practical, encouraging, and easy to follow. Use bullet points when helpful.`;

      let prompt = message;
      if (history && Array.isArray(history) && history.length > 0) {
        const recent = history.slice(-6).map((h: any) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}`).join('\n');
        prompt = `Previous conversation:\n${recent}\n\nUser: ${message}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
        }
      });

      res.json({ text: response.text || "I'm here to help with your skin and hair care rituals!" });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response." });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });

  app.use(vite.middlewares);

  const port = parseInt(process.env.PORT || "3000", 10);
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();

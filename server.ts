import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI securely server-side if key present
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Chat with RoboExplorador
  app.post("/api/robo/chat", async (req, res) => {
    try {
      const { message, missionContext } = req.body;
      const ai = getAiClient();

      if (!ai) {
        // Fallback friendly AI response when key isn't set yet
        return res.json({
          reply: `¡Hola Explorador! 🚀 Soy RoboExplorador. ${
            message ? `Escuché tu mensaje: "${message}". ` : ""
          }¡Estoy listo para ayudarte a superar todas las misiones espaciales y juntar estrellas! ⭐`,
          mode: "fallback",
        });
      }

      const prompt = `Un niño explorador te dice: "${message || "¡Hola RoboExplorador!"}". 
Contexto actual: ${missionContext || "Navegando en el panel principal de misiones"}.
Responde en español de forma entusiasta, alegre, cariñosa y muy clara (máximo 2-3 frases), como un simpático robot espacial compañero de aventuras para un niño de 5 a 8 años. Usa emojis espaciales (🤖, 🚀, ⭐, 🪐, 🛸).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "Eres RoboExplorador, un amigable robot espacial guía en la app 'Exploradores del Espacio'. Tu tono es entusiasta, positivo, educativo y apto para niños pequeños.",
        },
      });

      res.json({
        reply: response.text || "¡Bip bop! ¡Vamos juntos a explorar el universo!",
        mode: "live",
      });
    } catch (error: any) {
      console.error("RoboChat Error:", error);
      res.status(500).json({
        reply: "¡Bip bop! Tuve una pequeña interferencia cósmica, ¡pero sigo aquí listo para despegar contigo! 🚀",
        error: error.message,
      });
    }
  });

  // Generate Space Story
  app.post("/api/robo/story", async (req, res) => {
    try {
      const { planet = "Marte", topic = "Cristales de Energía" } = req.body;
      const ai = getAiClient();

      if (!ai) {
        return res.json({
          title: `Las Aventura en ${planet}`,
          story: `El Cadete Leo y RoboExplorador aterrizaron suavemente en ${planet}. ¡El suelo brillaba de color dorado! Con su brújula galáctica, encontraron 3 grandes ${topic} que hicieron brillar el cohete con destellos cósmicos. ¡Una misión inolvidable! 🌟`,
          planet,
        });
      }

      const prompt = `Escribe un cuento infantil muy corto (unos 3 párrafos pequeños) sobre el Cadete Leo y su amigo RoboExplorador en una expedición al planeta ${planet} buscando ${topic}. Incluye elementos mágicos del espacio y una pequeña enseñanza sobre valentía y trabajo en equipo.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({
        title: `Aventura Cósmica en ${planet}`,
        story: response.text,
        planet,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Generate Space Quiz Question
  app.post("/api/robo/quiz", async (req, res) => {
    try {
      const { topic = "Planetas del Sistema Solar" } = req.body;
      const ai = getAiClient();

      if (!ai) {
        const fallbacks = [
          {
            question: "¿Cuál es el planeta más cercano al Sol?",
            options: ["Mercurio", "Júpiter", "Neptuno"],
            answerIndex: 0,
            funFact: "¡Mercurio es súper rápido dando vueltas al Sol!",
          },
          {
            question: "¿Qué objeto usas para ver estrellas lejanas?",
            options: ["Microscopio", "Telescopio", "Lupa"],
            answerIndex: 1,
            funFact: "¡Los telescopios espaciales como el James Webb toman fotos increíbles!",
          },
          {
            question: "¿De qué están hechos los anillos de Saturno?",
            options: ["Hielo y roca", "Caramelo", "Fuego"],
            answerIndex: 0,
            funFact: "¡Los anillos de Saturno están hechos de billones de pedacitos de hielo y piedras!",
          },
        ];
        const randomQuiz = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        return res.json(randomQuiz);
      }

      const prompt = `Genera 1 pregunta de trivia espacial muy fácil para niños sobre "${topic}". Devuelve JSON con las propiedades:
- question: string
- options: array de 3 strings
- answerIndex: number (0, 1 o 2)
- funFact: string (dato curioso corto)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Mount Vite Middleware in Development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

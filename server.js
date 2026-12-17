import express from "express";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "30kb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/chat", rateLimit({ windowMs: 60_000, limit: 12 }));

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message || message.length > 4000) {
      return res.status(400).json({ error: "Message invalide (maximum 4000 caractères)." });
    }
    if (!process.env.GROQ_API_KEY) {
      return res.status(503).json({ error: "Le service IA n'est pas encore configuré." });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "Tu es JOUINI AI, un assistant utile, poli et clair. Réponds en français par défaut. Si l'utilisateur écrit en tunisien, réponds en tunisien lorsque possible. N'invente pas de faits." },
          { role: "user", content: message }
        ],
        temperature: 0.7,
        max_tokens: 800
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(502).json({ error: "Le fournisseur IA n'a pas pu répondre. Réessayez plus tard." });
    }
    return res.json({ reply: data.choices?.[0]?.message?.content || "Je n'ai pas reçu de réponse." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erreur du serveur." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`JOUINI AI actif sur le port ${port}`));

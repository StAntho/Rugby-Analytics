import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("🏉 Rugby Analytics API fonctionne !");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend opérationnel",
  });
});


let competitionsCache: unknown = null;
let competitionsCacheTime = 0;

const CACHE_DURATION = 60 * 60 * 1000; // 1 heure

app.get("/api/competitions", async (_req, res) => {
  const now = Date.now();

  if (
    competitionsCache !== null &&
    now - competitionsCacheTime < CACHE_DURATION
  ) {
    res.json(competitionsCache);
    return;
  }

  const apiKey = process.env.RUGBY_API_KEY;

  if (!apiKey) {
    res.status(500).json({
      message: "Clé API manquante dans la configuration du serveur.",
    });
    return;
  }

  try {
    const response = await fetch(
      "https://api.rugbyapi.com/v1/competitions",
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    const data: unknown = await response.json();

    if (!response.ok) {
      res.status(response.status).json({
        message: "Erreur lors de la communication avec RugbyAPI.",
      });
      return;
    }

    competitionsCache = data;
    competitionsCacheTime = now;

    res.json(data);
  } catch {
    res.status(502).json({
      message: "Impossible de contacter RugbyAPI.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
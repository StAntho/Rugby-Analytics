import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import type { CompetitionResponse } from "./types/Competition.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

async function fetchCompetitions(): Promise<CompetitionResponse> {
  const apiKey = process.env.RUGBY_API_KEY;

  if (!apiKey) {
    throw new Error("Clé API manquante.");
  }

  const response = await fetch(
    "https://api.rugbyapi.com/v1/competitions",
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Erreur RugbyAPI : ${response.status}`);
  }

  const data: CompetitionResponse = await response.json();

  return data;
}

app.get("/", (req, res) => {
  res.send("🏉 Rugby Analytics API fonctionne !");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend opérationnel",
  });
});



let competitionsCache: CompetitionResponse | null = null;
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
    const data = await fetchCompetitions();

    competitionsCache = data;
    competitionsCacheTime = Date.now();

    res.json(data);
  } catch {
    res.status(502).json({
      message: "Impossible de récupérer les compétitions.",
    });
  } 
});


app.get("/api/competitions/:id", async (req, res) => {
  const id = req.params.id;

  if (competitionsCache === null) {
    try {
      competitionsCache = await fetchCompetitions();
      competitionsCacheTime = Date.now();
    } catch {
      res.status(502).json({
        message: "Impossible de récupérer les compétitions.",
      });
      return;
    }
  }

  const competition = competitionsCache.data.find(
    (comp) => comp.id === id
  );

  if (!competition) {
    res.status(404).json({
      message: "Compétition introuvable.",
    });
    return;
  }

  res.json(competition);
});


app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
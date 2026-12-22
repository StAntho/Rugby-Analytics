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

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
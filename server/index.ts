import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { analyzeCompany } from "../src/lib/research-agent.ts";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.post("/api/research", async (req, res) => {
  const { companyName } = req.body;
  if (typeof companyName !== "string" || !companyName.trim()) {
    return res.status(400).json({ error: "A company name is required." });
  }

  try {
    const analysis = await analyzeCompany(companyName);
    return res.json(analysis);
  } catch (error) {
    return res.status(500).json({ error: error instanceof Error ? error.message : "Research failed." });
  }
});

const server = app.listen(port, () => {
  console.log(`Research API listening on http://localhost:${port}`);
  console.log(`OPENAI_API_KEY loaded: ${Boolean(process.env.OPENAI_API_KEY)}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Set PORT in .env.local to a free port and restart.`);
  } else {
    console.error("Research API failed to start:", error);
  }
  process.exit(1);
});

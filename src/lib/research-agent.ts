import { ChatOpenAI } from "@langchain/openai";

export type Recommendation = "Invest" | "Pass";
export type Confidence = "High" | "Medium" | "Low";

export interface InvestmentAnalysis {
  company: string;
  score: number;
  recommendation: Recommendation;
  summary: string;
  rationale: string;
  catalyst: string;
  risk: string;
  confidence: Confidence;
  source: "ai" | "fallback";
}

export function extractJsonPayload(rawText: string): string {
  const fencedMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch?.[1] ?? rawText;
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return candidate.slice(firstBrace, lastBrace + 1).trim();
  }

  return candidate.trim();
}

function normalizeAnalysisPayload(payload: Partial<InvestmentAnalysis>, fallbackCompany: string): InvestmentAnalysis {
  return {
    company: payload.company || fallbackCompany,
    score: Number(payload.score ?? 50),
    recommendation: payload.recommendation === "Invest" ? "Invest" : "Pass",
    summary: payload.summary || "No summary available.",
    rationale: payload.rationale || "No rationale available.",
    catalyst: payload.catalyst || "No catalyst available.",
    risk: payload.risk || "No risk note available.",
    confidence: payload.confidence || "Medium",
    source: "ai",
  };
}

export function buildFallbackAnalysis(companyName: string): InvestmentAnalysis {
  const normalized = companyName.trim() || "the company";
  const lowered = normalized.toLowerCase();
  const positiveKeywords = [
    "ai",
    "artificial intelligence",
    "machine learning",
    "software",
    "cloud",
    "data",
    "analytics",
    "health",
    "biotech",
    "fintech",
    "platform",
    "enterprise",
    "semiconductor",
    "robotics",
    "cyber",
    "security",
    "automation",
    "energy",
    "renewable",
    "mobility",
    "payments",
  ];
  const negativeKeywords = [
    "meme",
    "coin",
    "token",
    "pump",
    "speculative",
    "lottery",
    "gambling",
    "debt",
    "bankruptcy",
    "fraud",
    "pre-revenue",
    "pre revenue",
    "capital",
    "ventures",
    "holdings",
    "incubation",
    "labs",
  ];

  const positiveHits = positiveKeywords.reduce((count, keyword) => lowered.includes(keyword) ? count + 1 : count, 0);
  const negativeHits = negativeKeywords.reduce((count, keyword) => lowered.includes(keyword) ? count + 1 : count, 0);
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  const strongBrand = lowered.includes("nvidia") || lowered.includes("apple") || lowered.includes("microsoft") || lowered.includes("google") || lowered.includes("amazon");
  const credibleTechSignal = lowered.includes("platform") || lowered.includes("enterprise") || lowered.includes("security") || lowered.includes("automation");
  const signalRichness = Math.min(positiveHits, 5) + (credibleTechSignal ? 1 : 0);
  const brandBoost = strongBrand ? 24 : 0;
  const aiBoost = lowered.includes("ai") ? 7 : 0;
  const negativePenalty = negativeHits * 10;
  const sectorPenalty = lowered.includes("bank") || lowered.includes("insurance") ? 10 : 0;
  const conservativeNameModifier = wordCount <= 2 && !strongBrand && !credibleTechSignal ? -4 : 0;
  const nameHash = [...normalized].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const uniqueNameModifier = (nameHash % 7) - 3;

  let score = 50 + signalRichness * 7 + brandBoost + aiBoost - negativePenalty - sectorPenalty + conservativeNameModifier + uniqueNameModifier;
  if (positiveHits >= 2) {
    score += 5;
  }
  if (positiveHits >= 4) {
    score += 4;
  }
  if (wordCount >= 3) {
    score += 3;
  }
  if (negativeHits >= 2) {
    score -= 10;
  }

  score = Math.max(25, Math.min(95, score));
  const recommendation: Recommendation = score >= 70 ? "Invest" : "Pass";
  const moat = positiveHits >= 2 ? "a durable moat and strong product demand" : "a narrower moat with execution risk";

  return {
    company: normalized,
    score,
    recommendation,
    summary: `${normalized} looks ${recommendation === "Invest" ? "promising" : "mixed"} for long-term investors because it shows ${moat}.`,
    rationale: `The fallback model sees ${moat} and a ${recommendation === "Invest" ? "healthy" : "uneven"} balance of growth opportunities versus risk.`,
    catalyst: recommendation === "Invest"
      ? "Momentum from recurring demand, pricing power, and expanding market share."
      : "Near-term uncertainty from weak differentiation or macro volatility.",
    risk: recommendation === "Invest"
      ? "Execution risk, competitive pressure, and valuation sensitivity."
      : "High uncertainty, fragile economics, or speculative market positioning.",
    confidence: score >= 80 ? "High" : score >= 65 ? "Medium" : "Low",
    source: "fallback",
  };
}

export async function analyzeCompany(companyName: string): Promise<InvestmentAnalysis> {
  const trimmed = companyName.trim();
  if (!trimmed) {
    throw new Error("A company name is required.");
  }

  if (!process.env.OPENAI_API_KEY) {
    console.log("OpenAI API key not found; using fallback analysis.");
    return buildFallbackAnalysis(trimmed);
  }

  try {
    const model = new ChatOpenAI({
      model: "gpt-4o-mini",
      temperature: 0,
      apiKey: process.env.OPENAI_API_KEY,
      modelKwargs: { response_format: { type: "json_object" } },
    });

    const prompt = `You are a disciplined investment research analyst.
Research the company named "${trimmed}" and produce a compact investment memo as valid JSON.
The JSON must include exactly these fields: company, score, recommendation, summary, rationale, catalyst, risk, confidence, source.
- score must be an integer between 0 and 100.
- recommendation must be Invest or Pass.
- confidence must be High, Medium, or Low.
- source must be ai.
Evaluate the business using durable competitive advantage, market opportunity, revenue quality, growth potential, execution risk, and valuation sensitivity.
Use only the company name as input. If the name is generic, ambiguous, or speculative, be conservative and lower confidence.
Do not invent financial details or metrics that cannot reasonably be inferred from the name.
Return JSON only, with no surrounding text.`;

    const response = await model.invoke(prompt);
    const rawText = typeof response.content === "string"
      ? response.content
      : Array.isArray(response.content)
        ? response.content
            .map((part) => typeof part === "string" ? part : part.type === "text" ? part.text : "")
            .join("")
        : "";
    const payload = JSON.parse(extractJsonPayload(rawText)) as Partial<InvestmentAnalysis>;
    const analysis = normalizeAnalysisPayload(payload, trimmed);

    console.log(`Using OpenAI analysis for ${trimmed}; score=${analysis.score}`);
    return analysis;
  } catch (error) {
    console.error("AI analysis failed:", error);
    return buildFallbackAnalysis(trimmed);
  }
}

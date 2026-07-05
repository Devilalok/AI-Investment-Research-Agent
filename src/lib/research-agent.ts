import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { JsonOutputParser } from "@langchain/core/output_parsers";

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

const parser = new JsonOutputParser<InvestmentAnalysis>();

export function buildFallbackAnalysis(companyName: string): InvestmentAnalysis {
  const normalized = companyName.trim() || "the company";
  const lowered = normalized.toLowerCase();
  const positiveKeywords = [
    "ai",
    "software",
    "cloud",
    "data",
    "health",
    "fintech",
    "platform",
    "enterprise",
    "semiconductor",
    "robotics",
    "cyber",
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
  ];

  const positiveHits = positiveKeywords.filter((keyword) => lowered.includes(keyword)).length;
  const negativeHits = negativeKeywords.filter((keyword) => lowered.includes(keyword)).length;

  let score = 60 + positiveHits * 5 - negativeHits * 8;
  if (lowered.includes("nvidia") || lowered.includes("apple") || lowered.includes("microsoft") || lowered.includes("google") || lowered.includes("amazon")) {
    score += 12;
  }
  if (lowered.includes("ai")) {
    score += 4;
  }
  if (lowered.includes("bank") || lowered.includes("insurance")) {
    score -= 6;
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
    return buildFallbackAnalysis(trimmed);
  }

  try {
    const model = new ChatOpenAI({
      model: "gpt-4o-mini",
      temperature: 0.2,
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = ChatPromptTemplate.fromTemplate(`
You are a cautious investment research analyst. Research the company named {companyName} and return a compact investment memo as JSON.
The JSON must include these fields exactly: company, score, recommendation, summary, rationale, catalyst, risk, confidence, source.
Use score as a 0-100 integer, recommendation as either Invest or Pass, confidence as High, Medium, or Low, and source as ai.
Keep the tone practical and concise.
{formatInstructions}
`);

    const chain = prompt.pipe(model).pipe(parser);
    const result = await chain.invoke({
      companyName: trimmed,
      formatInstructions: parser.getFormatInstructions(),
    });

    return {
      ...result,
      company: result.company || trimmed,
      score: Number(result.score ?? 50),
      recommendation: result.recommendation === "Invest" ? "Invest" : "Pass",
      source: "ai",
    } satisfies InvestmentAnalysis;
  } catch {
    return buildFallbackAnalysis(trimmed);
  }
}

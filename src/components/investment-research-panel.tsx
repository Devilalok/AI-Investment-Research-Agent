"use client";

import { useState } from "react";
import type { InvestmentAnalysis } from "@/lib/research-agent";

export function InvestmentResearchPanel() {
  const [companyName, setCompanyName] = useState("");
  const [analysis, setAnalysis] = useState<InvestmentAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const transcriptEntries = [
    {
      speaker: "User",
      line: "Build an AI investment research agent with an invest/pass decision and reasoning.",
    },
    {
      speaker: "Assistant",
      line: "Scaffolded a Next.js app, installed LangChain, and implemented the research flow.",
    },
    {
      speaker: "Assistant",
      line: "Added a fallback analyzer so the app still works without an OpenAI API key.",
    },
    {
      speaker: "Assistant",
      line: "Verified the implementation with tests, a production build, and linting.",
    },
  ];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName }),
      });

      if (!response.ok) {
        throw new Error("Research request failed.");
      }

      const data = (await response.json()) as InvestmentAnalysis;
      setAnalysis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Research request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full rounded-3xl border border-white/20 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
      <div className="mb-6 space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AI investment research agent</p>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">
          Research a company and get a disciplined invest/pass call.
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          Enter any company name to receive a short memo with growth context, risk, and a recommendation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={companyName}
          onChange={(event) => setCompanyName(event.target.value)}
          placeholder="e.g. NVIDIA"
          className="flex-1 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400"
        />
        <button
          type="submit"
          className="rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Researching..." : "Research company"}
        </button>
      </form>

      {error ? (
        <div className="mt-4 rounded-2xl border border-red-500/30 bg-red-950/40 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      {analysis ? (
        <div className="mt-6 rounded-3xl border border-cyan-400/20 bg-slate-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Recommendation</p>
              <h2 className="text-2xl font-semibold text-white">{analysis.recommendation}</h2>
            </div>
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Score</p>
              <p className="text-2xl font-semibold text-white">{analysis.score}/100</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm font-semibold text-cyan-200">Summary</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{analysis.summary}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm font-semibold text-cyan-200">Why</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{analysis.rationale}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm font-semibold text-cyan-200">Catalyst</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{analysis.catalyst}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-sm font-semibold text-cyan-200">Risk</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{analysis.risk}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span className="rounded-full border border-slate-700 px-3 py-1">Confidence: {analysis.confidence}</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Source: {analysis.source}</span>
          </div>
        </div>
      ) : null}

      <div className="mt-6 rounded-3xl border border-amber-400/20 bg-amber-500/10 p-6">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-300">LLM build transcript</p>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          This project was built with AI assistance from the initial scaffold through verification and packaging.
        </p>
        <ol className="mt-4 space-y-3">
          {transcriptEntries.map((entry) => (
            <li key={`${entry.speaker}-${entry.line}`} className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 text-sm text-slate-300">
              <span className="font-semibold text-white">{entry.speaker}:</span> {entry.line}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs leading-6 text-slate-400">
          A fuller copy of this session log is stored in <span className="text-slate-200">docs/llm-session-transcript.md</span>.
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";
import type { InvestmentAnalysis } from "@/lib/research-agent";

export function InvestmentResearchPanel() {
  const [companyName, setCompanyName] = useState("");
  const [analysis, setAnalysis] = useState<InvestmentAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCompanyName = companyName.trim();

    if (!trimmedCompanyName) {
      setError("Please enter a company name.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName: trimmedCompanyName }),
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
    <div className="relative w-full overflow-hidden rounded-[2.2rem] border border-white/10 bg-slate-950/85 p-6 shadow-[0_0_120px_rgba(8,145,178,0.24)] backdrop-blur-2xl sm:p-8 lg:p-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(192,132,252,0.18),_transparent_25%)]" />
      <div className="absolute left-6 top-6 h-24 w-24 rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-3xl" />
      <div className="absolute right-6 bottom-6 h-28 w-28 rounded-full border border-fuchsia-400/15 bg-fuchsia-400/10 blur-3xl" />

      <section className="relative mb-10 rounded-[1.8rem] border border-white/10 bg-slate-900/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-1.5 text-xs uppercase tracking-[0.35em] text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.08)]">
              Get a fast market signal
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Clear verdicts with confidence and context.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Use AI-driven reasoning and a robust fallback path to generate a compact investment memo for any company name.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
              <p className="font-semibold text-white">Instant score</p>
              <p className="mt-2 text-slate-300">A quick 0-100 signal you can act on.</p>
            </div>
            <div className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
              <p className="font-semibold text-white">Fallback safety</p>
              <p className="mt-2 text-slate-300">Still useful when OpenAI access is unavailable.</p>
            </div>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="rounded-[1.5rem] border border-white/10 bg-black/30 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.16)] sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <input
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
              placeholder="Search a company, e.g. Shopify"
              className="w-full rounded-[1rem] border border-slate-700/90 bg-slate-900/80 px-4 py-3 pr-12 text-base text-white outline-none placeholder:text-slate-500 transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
            <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-500">↗</span>
          </div>
          <button
            type="submit"
            className="rounded-[1rem] bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 px-6 py-3 text-base font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(34,211,238,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Researching..." : "Analyze"}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400">
          <span className="rounded-full border border-slate-700/80 px-3 py-1">Signal</span>
          <span className="rounded-full border border-slate-700/80 px-3 py-1">Catalyst</span>
          <span className="rounded-full border border-slate-700/80 px-3 py-1">Risk</span>
          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-cyan-200">Try: Apple, Nvidia, Shopify</span>
        </div>
      </form>

      {error ? (
        <div className="mt-6 rounded-[1.25rem] border border-red-500/30 bg-red-950/40 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      {analysis ? (
        <div className="mt-8 space-y-6">
          <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <div className="rounded-[1.6rem] border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-[0_22px_70px_rgba(6,182,212,0.16)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Verdict</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">{analysis.recommendation}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{analysis.summary}</p>
                </div>
                <div className="rounded-[1.25rem] border border-emerald-400/25 bg-emerald-500/10 px-5 py-4 text-right">
                  <p className="text-xs uppercase tracking-[0.35em] text-emerald-300">Score</p>
                  <p className="mt-2 text-4xl font-semibold text-white">{analysis.score}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-slate-800 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <p className="text-sm font-semibold text-cyan-200">Confidence</p>
                <p className="mt-3 text-lg font-semibold text-white">{analysis.confidence}</p>
              </div>
              <div className="rounded-[1.25rem] border border-slate-800 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <p className="text-sm font-semibold text-cyan-200">Source</p>
                <p className="mt-3 text-lg font-semibold text-white">{analysis.source === "ai" ? "AI model" : "Fallback heuristic"}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-[1.4rem] border border-slate-800 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <p className="text-sm font-semibold text-sky-200">Rationale</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{analysis.rationale}</p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-800 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <p className="text-sm font-semibold text-sky-200">Catalyst</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{analysis.catalyst}</p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-800 bg-slate-950/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <p className="text-sm font-semibold text-sky-200">Risk</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{analysis.risk}</p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <div className="rounded-[1.4rem] border border-cyan-400/20 bg-cyan-400/10 p-5">
          <p className="text-sm font-semibold text-cyan-900">Fast signal</p>
          <p className="mt-2 text-sm leading-7 text-cyan-950">A concise verdict with a clear score and confidence level.</p>
        </div>
        <div className="rounded-[1.4rem] border border-fuchsia-400/20 bg-fuchsia-400/10 p-5">
          <p className="text-sm font-semibold text-fuchsia-900">Context-rich</p>
          <p className="mt-2 text-sm leading-7 text-fuchsia-950">Rationale, catalysts, and risks are shown in polished cards.</p>
        </div>
        <div className="rounded-[1.4rem] border border-emerald-400/20 bg-emerald-400/10 p-5">
          <p className="text-sm font-semibold text-emerald-900">Reliable fallback</p>
          <p className="mt-2 text-sm leading-7 text-emerald-950">The app stays useful even when AI services are temporarily unavailable.</p>
        </div>
      </div>
    </div>
  );
}

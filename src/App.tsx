import { InvestmentResearchPanel } from "./components/investment-research-panel";

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.15),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_22%),#04050d] text-white">
      <div className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6 lg:px-10">
        <header className="mb-8 rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.55)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs uppercase tracking-[0.35em] text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.08)]">
                AI investment research
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Smart company research, clear invest/pass decisions.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Enter a company name and receive an intelligent research summary with conviction, score, and risk signal in one polished verdict.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <p className="font-semibold text-white">Designed for fast decisions</p>
              <p className="mt-2 text-slate-300">Clean outputs, clear reasoning, and fallback support when AI is unavailable.</p>
            </div>
          </div>
        </header>

        <InvestmentResearchPanel />
      </div>
    </div>
  );
}

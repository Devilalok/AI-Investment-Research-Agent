import { InvestmentResearchPanel } from "@/components/investment-research-panel";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.2),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#111827_100%)] px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        <InvestmentResearchPanel />
      </div>
    </main>
  );
}

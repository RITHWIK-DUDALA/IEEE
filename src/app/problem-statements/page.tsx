import { Metadata } from "next";
import ProblemStatementsView from "@/components/ProblemStatementsView";
import StrokeText from "@/components/StrokeText";

export const metadata: Metadata = {
  title: "Problem Statements | IEEE CS Hackathons",
  description: "Browse all 45 hardware-centric problem statements across MedTech, Cybersecurity, and FinTech.",
};

export default function ProblemStatementsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-24 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(185,108,255,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,184,0,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[10px] md:text-xs tracking-[4px] uppercase font-mono text-[#00E5FF] mb-3">
            IEEE COMPUTER SOCIETY • NEXORA HACKATHON
          </p>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            Problem Statements
          </h1>

          <p className="text-base md:text-lg text-[#8E9CB0] leading-relaxed max-w-2xl mx-auto">
            Explore 45 hardware-centric challenge briefs spanning connected MedTech care-team platforms, defensive Cybersecurity consoles, and FinTech money infrastructures.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#80D8FF]">
              15 MedTech Devices
            </span>
            <span className="px-3 py-1 rounded-full bg-[#B96CFF]/10 border border-[#B96CFF]/30 text-[#D09BFF]">
              15 Cybersecurity Devices
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFB800]/10 border border-[#FFB800]/30 text-[#FFE082]">
              15 FinTech Devices
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
            <a
              href="/NEXORA%20RULE.docx"
              download="NEXORA RULE.docx"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B96CFF]/15 border border-[#B96CFF]/30 text-xs font-mono text-[#D09BFF] hover:bg-[#B96CFF]/25 hover:text-white transition-all shadow-sm"
            >
              <span>Download Official Nexora Rules (.docx)</span>
              <span className="text-[10px] opacity-70">35 KB</span>
            </a>
            <a
              href="/resources"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-300 hover:text-white hover:bg-white/[0.08] transition-all"
            >
              <span>Resources Hub &rarr;</span>
            </a>
          </div>
        </div>

        {/* Interactive Problem Statements View */}
        <ProblemStatementsView initialCategory="All" sourceFrom="direct" />
      </div>
    </div>
  );
}

import { Metadata } from "next";
import ProblemStatementsView from "@/components/ProblemStatementsView";

export const metadata: Metadata = {
  title: "Hackathon Problem Statements | IEEE CS",
  description: "Official problem statements for IEEE CS hackathons across MedTech, Cybersecurity, and FinTech tracks.",
};

export default function HackathonProblemStatementsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pt-28 pb-24 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(185,108,255,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[10px] md:text-xs tracking-[4px] uppercase font-mono text-[#00E5FF] mb-3">
            HACKATHONS • PROBLEM STATEMENTS
          </p>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            Challenge Statements
          </h1>

          <p className="text-base md:text-lg text-[#8E9CB0] leading-relaxed max-w-2xl mx-auto">
            Official challenge briefs for participants. Select a track below to explore device architectures, technical constraints, and expected deliverables.
          </p>
        </div>

        {/* Problem Statements Component */}
        <ProblemStatementsView initialCategory="All" sourceFrom="hackathons" />
      </div>
    </div>
  );
}

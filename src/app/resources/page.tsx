import Link from "next/link";
import { ArrowRight, Activity, ShieldCheck, Landmark, Sparkles, FileText, Cpu, ExternalLink } from "lucide-react";
import { ResourcesTerminal } from "@/components/ResourcesTerminal";
import NexoraRulesDownload from "@/components/NexoraRulesDownload";

export const metadata = {
  title: "Resources & Problem Statements | IEEE CS",
  description: "Access official Nexora Hackathon rules, guidelines, event materials, and official problem statements across MedTech, Cybersecurity, and FinTech.",
};

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0910] text-white pt-32 pb-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(185,108,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex-1 flex flex-col items-center max-w-5xl">
        
        {/* Title Header */}
        <div className="text-center mb-10 max-w-2xl">
          <p className="text-[10px] tracking-[4px] uppercase font-mono text-[#B96CFF] mb-3">IEEE CS</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Resources Hub</h1>
          <p className="text-sm md:text-base text-[#8E9CB0]">
            Official guidelines, live notices, and challenge specifications for IEEE Computer Society events.
          </p>
        </div>

        {/* Featured Nexora Rules Download Section */}
        <NexoraRulesDownload />

        {/* Animated Terminal Window */}
        <div className="w-full mb-14">
          <ResourcesTerminal />
        </div>

        {/* Dedicated Problem Statements Feature Section (Blended, No Boxes) */}
        <div className="w-full border-t border-white/10 pt-16 mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-[3px] text-[#00E5FF] font-semibold">
                  Official Briefs
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-xs text-gray-400 font-mono">45 Total Challenges</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Hackathon Problem Statements
              </h2>
              <p className="text-sm text-gray-400 mt-1 max-w-xl">
                Detailed hardware-centric challenge briefs across three specialized engineering tracks.
              </p>
            </div>

            <Link
              href="/resources/problem-statements"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5FF] hover:text-[#80D8FF] transition-colors shrink-0 group"
            >
              Browse All Statements <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Three Tracks (Borderless) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* MedTech Track */}
            <Link
              href="/resources/problem-statements"
              className="group flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#00E5FF] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[#00E5FF]">
                    <Activity className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#00E5FF]">15 Challenges</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-[#00E5FF] transition-colors">
                  MedTech
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  15 connected medical devices requiring a care-team platform. Includes smart dispensers, ECG patches, and incubators.
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-gray-500 group-hover:text-[#00E5FF] transition-colors">
                <span>Rule: Synthetic patient data</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Cybersecurity Track */}
            <Link
              href="/resources/problem-statements"
              className="group flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#B96CFF] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[#B96CFF]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#B96CFF]">15 Challenges</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-[#B96CFF] transition-colors">
                  Cybersecurity
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  15 defensive security devices needing detection & response consoles. Encompasses door locks, SCADA taps, and drone masts.
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-gray-500 group-hover:text-[#B96CFF] transition-colors">
                <span>Rule: Defensive simulation only</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* FinTech Track */}
            <Link
              href="/resources/problem-statements"
              className="group flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#FFB800] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[#FFB800]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#FFB800]">15 Challenges</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-[#FFB800] transition-colors">
                  FinTech
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  15 payment, lending, and insurance devices requiring money platforms. Includes soundboxes, solar PAYG, and biometric micro-ATMs.
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-gray-500 group-hover:text-[#FFB800] transition-colors">
                <span>Rule: Mock payments & sandbox</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

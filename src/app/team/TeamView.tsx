'use client';

import { useState } from 'react';
import { teamData, SocietyType } from "@/data/team";
import { Users, Award, ShieldCheck } from "lucide-react";

const SOCIETIES: SocietyType[] = ['SB', 'WIE', 'CS', 'PES', 'ComSoc', 'SPS', 'IAS', 'CASS', 'IES', 'CIS'];

export default function TeamView() {
  const [activeSociety, setActiveSociety] = useState<SocietyType>('CS');

  const filteredTeam = teamData.filter(m => m.society === activeSociety);

  const getRoleStyle = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes('chair') && !r.includes('vice')) {
      return 'bg-[#FFB800]/10 text-[#FFE082] border-[#FFB800]/30';
    }
    if (r.includes('vice chair')) {
      return 'bg-[#00E5FF]/10 text-[#80D8FF] border-[#00E5FF]/30';
    }
    if (r.includes('secretary')) {
      return 'bg-[#B96CFF]/10 text-[#D8B4FE] border-[#B96CFF]/30';
    }
    if (r.includes('treasurer')) {
      return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    }
    return 'bg-sky-500/10 text-sky-300 border-sky-500/30';
  };

  return (
    <div className="pb-24">
      <div className="container mx-auto px-6 py-20 md:py-28 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[10px] tracking-[4px] uppercase font-mono text-[#B96CFF] mb-4">IEEE {activeSociety}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Team 2026</h1>
          <p className="text-[#8E9CB0] max-w-xl mx-auto">
            The dedicated student leaders and executive office bearers driving computing and technology innovation.
          </p>
        </div>

        {/* Society Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SOCIETIES.map(society => (
            <button
              key={society}
              onClick={() => setActiveSociety(society)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeSociety === society 
                  ? 'bg-[#B96CFF]/10 text-[#B96CFF] border-[#B96CFF]/30 shadow-[0_0_15px_rgba(185,108,255,0.1)]' 
                  : 'bg-[#111] text-[#8E9CB0] border-[#222] hover:bg-[#1a1a1a] hover:text-white hover:border-[#333]'
              }`}
            >
              IEEE {society}
            </button>
          ))}
        </div>

        {/* Content Layout: Code Terminal (Left) + Executive Directory (Right) - Zero Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full mt-10 mb-8">
          
          {/* Terminal (Left 7 cols) */}
          <div className="lg:col-span-7 w-full">
            <div className="w-full bg-[#0d0d0d] rounded-2xl overflow-hidden border border-[#222] shadow-2xl h-[560px] flex flex-col">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#161616] border-b border-[#222]">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                <div className="ml-4 text-xs font-mono text-gray-500">~/ieee-{activeSociety.toLowerCase()}/team_2026.json</div>
              </div>
              
              <div className="flex-1 p-6 md:p-8 font-mono text-sm md:text-base leading-relaxed overflow-y-auto text-gray-300">
                <span className="text-[#B96CFF]">const</span> <span className="text-[#FFB3A0]">team2026</span> = [
                <div className="pl-4 md:pl-8 py-2">
                  {filteredTeam.length === 0 && (
                    <div className="text-gray-500 italic">  // No team members found for this society yet.</div>
                  )}
                  {filteredTeam.map((member, i) => (
                    <div key={member.name} className="mb-4 group">
                      <span className="text-[#8E9CB0]">{"{"}</span><br/>
                      <span className="pl-4 md:pl-8 text-[#79C0FF]">"role"</span>: <span className="text-[#A5D6FF]">"{member.role}"</span>,<br/>
                      <span className="pl-4 md:pl-8 text-[#79C0FF]">"name"</span>: <span className="text-[#7EE787] font-semibold">"{member.name}"</span><br/>
                      <span className="text-[#8E9CB0]">{"}"}{i !== filteredTeam.length - 1 ? "," : ""}</span>
                    </div>
                  ))}
                </div>
                <span className="text-[#8E9CB0]">]</span>;
              </div>
            </div>
          </div>

          {/* Executive Committee Directory (Right 5 cols) - Zero Images */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full bg-[#0d0d0d]/90 rounded-2xl border border-white/10 p-6 md:p-8 h-[560px] flex flex-col justify-between backdrop-blur-md">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#B96CFF] block mb-1">Executive Board</span>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#00E5FF]" />
                      IEEE {activeSociety} Leaders
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-gray-400">
                    2026
                  </span>
                </div>

                {/* Member Roster List */}
                <div className="space-y-3 overflow-y-auto pr-1 max-h-[380px]">
                  {filteredTeam.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 font-mono text-xs">
                      No office bearers recorded for IEEE {activeSociety}
                    </div>
                  ) : (
                    filteredTeam.map((member) => (
                      <div
                        key={member.name}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 hover:bg-white/[0.04] transition-all flex items-center justify-between group"
                      >
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-white group-hover:text-[#00E5FF] transition-colors">
                            {member.name}
                          </span>
                          <span className="text-[11px] text-gray-500 font-mono">
                            IEEE {member.society} Chapter
                          </span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold border ${getRoleStyle(member.role)}`}>
                          {member.role}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Verified Chapter Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Official Student Branch
                </span>
                <span className="font-mono text-[11px] text-white/50">
                  {filteredTeam.length} Office Bearers
                </span>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}

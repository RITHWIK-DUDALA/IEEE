'use client';

import { useState } from 'react';
import { teamData, SocietyType } from "@/data/team";

const SOCIETIES: SocietyType[] = ['SB', 'WIE', 'CS', 'PES', 'ComSoc', 'SPS', 'IAS', 'CASS', 'IES', 'CIS'];

export default function TeamPreview() {
  const [activeSociety, setActiveSociety] = useState<SocietyType>('CS');

  const filteredTeam = teamData.filter(m => m.society === activeSociety);

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 max-w-5xl mx-auto w-full">
      {/* Vertical Society Selector */}
      <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide md:w-48 shrink-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style jsx>{`
          div::-webkit-scrollbar { display: none; }
        `}</style>
        {SOCIETIES.map(society => (
          <button
            key={society}
            onClick={() => setActiveSociety(society)}
            className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 border whitespace-nowrap ${
              activeSociety === society 
                ? 'bg-[#B96CFF]/10 text-[#B96CFF] border-[#B96CFF]/30 shadow-[0_0_15px_rgba(185,108,255,0.1)]' 
                : 'bg-transparent text-[#8E9CB0] border-transparent hover:bg-[#111] hover:text-white hover:border-[#222]'
            }`}
          >
            IEEE {society}
          </button>
        ))}
      </div>

      {/* Terminal Window */}
      <div className="flex-1 bg-[#0d0d0d] rounded-xl overflow-hidden border border-[#222] shadow-2xl text-left">
        {/* Terminal Top Bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#161616] border-b border-[#222]">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
          <div className="ml-4 text-xs font-mono text-gray-500">~/ieee-{activeSociety.toLowerCase()}/team_2026.json</div>
        </div>
        
        {/* Terminal Content */}
        <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-relaxed overflow-x-auto text-gray-300">
          <span className="text-[#B96CFF]">const</span> <span className="text-[#FFB3A0]">team2026</span> = [
          <div className="pl-4 md:pl-8 py-2">
            {filteredTeam.length === 0 && (
              <div className="text-gray-500 italic mb-2">  // No team members found for this society yet.</div>
            )}
            
            {/* Core Team (Preview limited to first 3 for homepage) */}
            {filteredTeam.slice(0,3).map((member, i) => (
              <div key={member.name} className="mb-4 group">
                <span className="text-[#8E9CB0]">{"{"}</span><br/>
                <span className="pl-4 md:pl-8 text-[#79C0FF]">"role"</span>: <span className="text-[#A5D6FF]">"{member.role}"</span>,<br/>
                <span className="pl-4 md:pl-8 text-[#79C0FF]">"name"</span>: <span className="text-[#7EE787] font-semibold">"{member.name}"</span><br/>
                <span className="text-[#8E9CB0]">{"}"}{i !== Math.min(2, filteredTeam.length - 1) ? "," : ""}</span>
              </div>
            ))}
            {filteredTeam.length > 3 && (
              <div className="text-[#5C667B]">... // see full team</div>
            )}
          </div>
          <span className="text-[#8E9CB0]">]</span>;
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { teamData, SocietyType } from "@/data/team";
import CircularCarousel from "@/components/CircularCarousel";
import { getAvatarDataUrl } from "@/lib/avatar";

const SOCIETIES: SocietyType[] = ['SB', 'WIE', 'CS', 'PES', 'ComSoc', 'SPS', 'IAS', 'CASS', 'IES', 'CIS'];

export default function TeamView() {
  const [activeSociety, setActiveSociety] = useState<SocietyType>('CS');

  const filteredTeam = teamData.filter(m => m.society === activeSociety);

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

        {/* Content Layout: Code Terminal (Left 60%) + 3D Carousel (Right 40%) */}
        <div className="flex flex-col lg:flex-row gap-8 items-start w-full mt-10 mb-8">
          
          {/* Terminal (Left 60%, hidden on mobile) */}
          <div className="hidden lg:block w-full lg:flex-1 min-w-0 relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-white/[0.12] via-transparent to-white/[0.06] rounded-3xl blur-2xl pointer-events-none opacity-60" />
            <div className="relative z-10 w-full bg-white/[0.06] backdrop-blur-2xl rounded-2xl overflow-hidden border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-1px_1px_rgba(255,255,255,0.06)] h-[560px] flex flex-col">
              <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.06] border-b border-white/15 backdrop-blur-xl">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                <div className="ml-4 text-xs font-mono text-gray-300/80">~/ieee-{activeSociety.toLowerCase()}/team_2026.json</div>
              </div>
              
              <div className="flex-1 p-6 md:p-8 font-mono text-sm md:text-base leading-relaxed overflow-y-auto text-gray-100 bg-gradient-to-br from-white/[0.05] via-white/[0.015] to-transparent backdrop-blur-xl">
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

          {/* Team Carousel (Right 40%) */}
          <div className="w-full lg:w-[40%] flex-shrink-0">
            {filteredTeam.length > 0 ? (
              <div className="w-full h-[560px] relative bg-transparent overflow-hidden">
                <CircularCarousel
                  key={activeSociety}
                  items={filteredTeam.map((member) => ({
                    src: member.image || getAvatarDataUrl(member.name, member.society),
                    alt: member.name,
                    title: member.name,
                    subtitle: member.role
                  }))}
                  preset="cylinder"
                  intro="rise"
                  cardWidth={260}
                  aspectRatio={1}
                  speed={14}
                  captions={true}
                  gap={20}
                  tilt={-5}
                  curve={1}
                  perspective={2500}
                  autoplay="drift"
                  interval={3}
                  direction="left"
                  momentum={0.6}
                  snap={true}
                  pauseOnHover={true}
                  focusOnClick={true}
                  draggable={true}
                  parallax={0.3}
                  stretch={0.5}
                  fadeColor="#000000"
                  depthFade={0.55}
                  innerShade={0.6}
                  cornerRadius={12}
                />
              </div>
            ) : (
              <div className="w-full h-[560px] flex items-center justify-center border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm">
                <p className="text-white/60 font-medium text-center px-4">No team members to display.</p>
              </div>
            )}
          </div>
          
        </div>

      </div>
    </div>
  );
}

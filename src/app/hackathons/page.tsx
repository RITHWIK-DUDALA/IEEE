export const metadata = {
  title: "Hackathons | IEEE CS",
  description: "Join upcoming hackathons hosted by IEEE CS.",
};
import Link from "next/link";
import Image from "next/image";
import { Image as ImageIcon, Calendar, ArrowRight } from "lucide-react";
import Threads from "@/components/Threads";
import StrokeText from "@/components/StrokeText";
import EventLikeButton from "@/components/EventLikeButton";
import { eventsData } from "@/data/events";

export default function HackathonsPage() {
  const hackathons = eventsData.filter(e => e.slug.includes('hackathon'));

  const EventCard = ({ event }: { event: typeof eventsData[0] }) => (
    <div className="flex flex-col md:flex-row h-full overflow-hidden bg-[#0d0d0d] border border-[#222] rounded-xl hover:border-[#00E5FF]/40 transition-colors group w-full">
      <div className="md:w-2/5 bg-[#161616] relative flex items-center justify-center border-b md:border-b-0 md:border-r border-[#222] min-h-[200px] overflow-hidden">
        <ImageIcon className="text-[#333] w-12 h-12 group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-1 justify-center text-left">
        <div className="flex flex-wrap items-center gap-3 mb-3 md:mb-4">
          <div className="flex items-center text-[10px] md:text-[11px] font-mono tracking-widest uppercase text-[#00E5FF]">
            <Calendar className="w-3.5 h-3.5 mr-2" />
            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
        
        <h3 className="font-semibold text-white mb-3 md:mb-4 text-2xl md:text-3xl">{event.title}</h3>
        
        {event.slug === 'nexora-hackathon' && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6 w-fit relative z-10">
            <div className="flex items-center gap-3 relative">
              <div className="absolute top-1/2 left-4 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#FFB800] opacity-20 blur-xl rounded-full -z-10"></div>
              <Image src="/cs.webp" alt="IEEE CS" width={40} height={40} className="w-8 h-auto object-contain relative z-10" />
              <span className="text-xs md:text-sm text-gray-300 font-medium leading-tight relative z-10">IEEE Computer<br/>Society</span>
            </div>
            <span className="hidden sm:inline-block text-[#555] font-light text-lg">×</span>
            <div className="flex items-center gap-3 relative">
              <div className="absolute top-1/2 left-4 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#00AEEF] opacity-20 blur-xl rounded-full -z-10"></div>
              <Image src="/ciis%20final.webp" alt="IEEE CIS" width={40} height={40} className="w-8 h-auto object-contain relative z-10" />
              <span className="text-xs md:text-sm text-gray-300 font-medium leading-tight relative z-10">IEEE Computational<br/>Intelligence Society</span>
            </div>
          </div>
        )}

        <p className="text-[#8E9CB0] leading-relaxed mb-8 flex-1 text-base line-clamp-4">{event.description}</p>
        
        <div className="flex flex-wrap items-center justify-between mt-auto pt-4 w-full gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/events/${event.slug}`} className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#00E5FF] border border-[#00E5FF] text-sm font-medium text-[#171020] hover:bg-[#80D8FF] hover:border-[#80D8FF] transition-all w-fit">
                View Hackathon <ArrowRight className="w-4 h-4 ml-1.5 transition-transform" />
              </Link>
              {event.isRegistrationClosed && (
                <div className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-xs font-semibold text-rose-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mr-2 animate-pulse" />
                  Registrations Closed
                </div>
              )}
              <Link href="/hackathons/problem-statements" className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white hover:bg-white/20 hover:border-[#00E5FF]/40 transition-all w-fit">
                Problem Statements (45) <ArrowRight className="w-4 h-4 ml-1.5 transition-transform" />
              </Link>
            </div>
          <EventLikeButton eventId={event.slug} initialCount={1204} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-[#050505]">
      {/* Hero Section */}
      <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Threads
              color={[1, 0, 0]}
              accentColor={[1, 0, 0]}
              lineCount={90}
              thickness={0.6}
              softness={1.3}
              amplitude={1.7}
              distance={0.4}
              waves={1.05}
              speed={0.6}
              split={0.04}
              fray={0.05}
              angle={25}
              taper={0.85}
              brightness={1.4}
              parting={0}
              enableMouseInteraction={true}
              fade={0}
              opacity={1}
            />
          </div>
        </div>

        <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto flex flex-col items-center">
          <p className="text-[10px] tracking-[4px] uppercase font-mono text-[#B96CFF] mb-4 mt-20">IEEE CS</p>
          <div className="mb-6 flex justify-center w-full max-w-[800px]">
            <StrokeText
              text="Hackathons"
              strokeColor="#00E5FF"
              fillColor="#ffffff"
              strokeWidth={1.4}
              drawDuration={1.6}
              fillDelay={0.2}
              stagger={0.05}
              ease="power2.out"
              trigger="mount"
              fillMode="wipe"
              fontSize={128}
              fontWeight={800}
              letterSpacing={-4}
            />
          </div>
          <p className="text-[#B9B3CC] max-w-2xl mx-auto text-lg md:text-xl">
            Explore our upcoming hackathons, showcase your skills, and build innovative solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/hackathons/problem-statements"
              className="px-6 py-3 rounded-full bg-[#00E5FF] text-[#171020] font-semibold text-sm hover:bg-[#80D8FF] transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] inline-flex items-center gap-2"
            >
              Browse 45 Problem Statements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="w-full relative z-20 pb-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="w-full flex flex-col gap-6">
            {hackathons.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
            {hackathons.length === 0 && (
              <div className="w-full flex items-center justify-center py-20 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm">
                <p className="text-white/60 font-medium">No active hackathons at the moment. Stay tuned!</p>
              </div>
            )}
          </div>

          {/* Dedicated Problem Statements Showcase (Blended, No Boxes) */}
          <div className="mt-24 w-full border-t border-white/10 pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[3px] text-[#00E5FF] font-semibold block mb-2">
                  CHALLENGE TRACKS ARCHIVE
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Official Problem Statements
                </h2>
                <p className="text-[#8E9CB0] text-sm md:text-base mt-2 max-w-xl">
                  45 comprehensive hardware briefs designed for the Nexora Hackathon across MedTech, Cybersecurity, and FinTech domains.
                </p>
              </div>

              <Link
                href="/hackathons/problem-statements"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5FF] hover:text-[#80D8FF] transition-colors shrink-0 group"
              >
                Explore All 45 Statements <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Tracks Showcase Grid (Borderless) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* MedTech Track */}
              <div className="flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#00E5FF] transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00E5FF]">
                      Track 01
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      15 Statements
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">MedTech</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    Connected medical devices requiring care-team platforms. Strict constraint: use synthetic patient data only.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6 text-[11px] font-mono text-gray-500">
                    <span>#DoseGuard</span>
                    <span>#ColdTrace</span>
                    <span>#PenSync</span>
                    <span>#+12_more</span>
                  </div>
                </div>
                <Link
                  href="/hackathons/problem-statements"
                  className="text-xs font-medium text-[#00E5FF] hover:underline inline-flex items-center gap-1"
                >
                  View MedTech Briefs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Cybersecurity Track */}
              <div className="flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#B96CFF] transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#B96CFF]">
                      Track 02
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      15 Statements
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Cybersecurity</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    Security devices requiring detection & response consoles. Defensive briefs with isolated simulator attack scenarios.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6 text-[11px] font-mono text-gray-500">
                    <span>#KeyNest</span>
                    <span>#NetCensus</span>
                    <span>#PortWarden</span>
                    <span>#+12_more</span>
                  </div>
                </div>
                <Link
                  href="/hackathons/problem-statements"
                  className="text-xs font-medium text-[#B96CFF] hover:underline inline-flex items-center gap-1"
                >
                  View Cybersecurity Briefs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* FinTech Track */}
              <div className="flex flex-col justify-between pt-6 border-t border-white/10 hover:border-[#FFB800] transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FFB800]">
                      Track 03
                    </span>
                    <span className="text-[11px] font-mono text-gray-400">
                      15 Statements
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">FinTech</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    Payment, lending, and insurance devices requiring money platforms. Sandbox APIs & mock payments only.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6 text-[11px] font-mono text-gray-500">
                    <span>#ChimeBox</span>
                    <span>#SunPay</span>
                    <span>#TapRide</span>
                    <span>#+12_more</span>
                  </div>
                </div>
                <Link
                  href="/hackathons/problem-statements"
                  className="text-xs font-medium text-[#FFB800] hover:underline inline-flex items-center gap-1"
                >
                  View FinTech Briefs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

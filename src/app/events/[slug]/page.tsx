"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Clock } from "lucide-react";
import CrystalizedBall from "./CrystalizedBall";
import { eventsData, findEventBySlug } from "@/data/events";
import EventChatbot from "@/components/EventChatbot";
import { safeRulebookText } from "@/data/rulebook";
import TechText from "@/components/TechText";
import SplitFlapText from "@/components/SplitFlapText";
import EventLikeButton from "@/components/EventLikeButton";

import RegistrationsClosedScreen from "@/components/RegistrationsClosedScreen";

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8 mb-4">
      <div className="flex flex-col items-center gap-2">
        <SplitFlapText
          text={String(timeLeft.days).padStart(2, '0')}
          flipDuration={0.12} stagger={0} cycleDelay={1000} charset="numeric" flipsPerChar={1}
          tileColor="#111111" textColor="#ffffff" tileRadius={8} gap={4} fontSize={32} padTo={2}
        />
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Days</span>
      </div>
      <div className="text-2xl text-white/20 font-light mb-6">:</div>
      <div className="flex flex-col items-center gap-2">
        <SplitFlapText
          text={String(timeLeft.hours).padStart(2, '0')}
          flipDuration={0.12} stagger={0} cycleDelay={1000} charset="numeric" flipsPerChar={1}
          tileColor="#111111" textColor="#ffffff" tileRadius={8} gap={4} fontSize={32} padTo={2}
        />
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Hours</span>
      </div>
      <div className="text-2xl text-white/20 font-light mb-6">:</div>
      <div className="flex flex-col items-center gap-2">
        <SplitFlapText
          text={String(timeLeft.minutes).padStart(2, '0')}
          flipDuration={0.12} stagger={0} cycleDelay={1000} charset="numeric" flipsPerChar={1}
          tileColor="#111111" textColor="#ffffff" tileRadius={8} gap={4} fontSize={32} padTo={2}
        />
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Mins</span>
      </div>
      <div className="text-2xl text-white/20 font-light mb-6">:</div>
      <div className="flex flex-col items-center gap-2">
        <SplitFlapText
          text={String(timeLeft.seconds).padStart(2, '0')}
          flipDuration={0.12} stagger={0} cycleDelay={1000} charset="numeric" flipsPerChar={1}
          tileColor="#111111" textColor="#ffffff" tileRadius={8} gap={4} fontSize={32} padTo={2}
        />
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Secs</span>
      </div>
    </div>
  );
};

export default function EventDetailedPage() {
  const params = useParams();
  const slug = params.slug as string;
  const event = findEventBySlug(slug);

  if (!event) {
    return <RegistrationsClosedScreen />;
  }

  // Signal Sabotage: no details disclosed, registrations are closed
  if (event.slug === "signal-sabotage") {
    return (
      <RegistrationsClosedScreen
        eventTitle="Signal Sabotage"
        eventDate="October 14, 2026"
        venue="Main Campus"
        time="8:30 AM - 3:00 PM"
        organizers="IEEE Student Branch"
        customMessage="Registrations for Signal Sabotage are officially closed. Challenge briefs and rules will be revealed directly to registered participants on event day."
      />
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-[#0A0910]">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.08)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <Link href="/events" className="inline-flex items-center text-sm font-medium text-[#00E5FF] hover:text-[#80D8FF] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to all events
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Event Details */}
          <div className="flex flex-col lg:col-span-7 pt-4">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="flex items-center text-[#00E5FF] text-sm font-semibold tracking-wider uppercase">
                <Calendar className="w-4 h-4 mr-2" /> {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center text-gray-400 text-sm">
                <Clock className="w-4 h-4 mr-1.5" /> {event.time || "8:30 AM - 3:00 PM"}
              </span>
              {event.venue && (
                <span className="flex items-center text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 mr-1.5" /> {event.venue}
                </span>
              )}
            </div>

            {event.slug === 'nexora-hackathon' ? (
              <div style={{ width: '100%', height: '180px', position: 'relative', marginTop: '-20px', marginBottom: '20px' }}>
                <TechText
                  text="NEXORA"
                  fontWeight={800}
                  fontSize={100}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  fontFamily=""
                  color="#ffffff"
                  accentColor="#00E5FF"
                  letterSpacing={-0.05}
                  reach={200}
                  softness={0.7}
                  strokeWidth={1.5}
                  speed={1}
                  lineStyle="dashed"
                  selection
                  labels
                  draggable
                  sweep
                  style={{}}
                />
              </div>
            ) : (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                {event.title}
              </h1>
            )}

            {event.slug === 'nexora-hackathon' && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-10 w-fit relative z-10">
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

            {event.slug === 'ieee-shark-tank' && (
              <div className="space-y-6 mb-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FFB800]/10 text-[#FFE082] border border-[#FFB800]/30">
                    IEEE CASS × SPS × WIE
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-gray-300">
                    Prize Pool: 6k
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-gray-300">
                    Team Size: 2-4
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-gray-300">
                    Fee: ₹50 / team
                  </span>
                </div>

                {/* 3 Rounds Visual Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#FFB800]/30 transition-all">
                    <div className="text-2xl mb-2">🧠</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#FFB800] font-semibold">ROUND 1</div>
                    <div className="text-base font-bold text-white">ENGINEER</div>
                    <p className="text-xs text-gray-400 mt-1">Design & ideation</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00E5FF]/30 transition-all">
                    <div className="text-2xl mb-2">🛠️</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#00E5FF] font-semibold">ROUND 2</div>
                    <div className="text-base font-bold text-white">BUILD</div>
                    <p className="text-xs text-gray-400 mt-1">Circuit implementation</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-rose-400/30 transition-all">
                    <div className="text-2xl mb-2">⚡</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-semibold">ROUND 3</div>
                    <div className="text-base font-bold text-white">SURVIVE</div>
                    <p className="text-xs text-gray-400 mt-1">Pitch & stress defense</p>
                  </div>
                </div>

                {/* Coordinators Contact List */}
                <div className="pt-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                    Event Coordinators
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {event.contacts?.map((c) => (
                      <div key={c.name} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all">
                        <div className="text-sm font-semibold text-white">{c.name}</div>
                        <a href={`tel:${c.phone.replace(/[^0-9+]/g, '')}`} className="text-xs text-[#00E5FF] hover:underline font-mono block mt-1">
                          {c.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {event.slug === 'nexora-hackathon' && (
              <div className="prose prose-invert prose-p:text-[#8E9CB0] prose-p:leading-relaxed prose-p:text-lg mb-10">
                <p className="whitespace-pre-wrap">{event.description || event.summary}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 mt-2">
              {event.isRegistrationClosed ? (
                <div className="px-8 py-4 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-semibold cursor-not-allowed inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span>
                  Registrations Closed
                </div>
              ) : (
                <a 
                  href={event.registrationUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-8 py-4 rounded-full bg-[#00E5FF] text-[#171020] font-semibold hover:bg-[#80D8FF] transition-colors shadow-[0_0_20px_rgba(0,229,255,0.3)] inline-block text-center"
                >
                  Register Now
                </a>
              )}
              {event.slug === 'nexora-hackathon' && (
                <>
                  <Link
                    href="/hackathons/problem-statements"
                    className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 hover:border-[#00E5FF]/40 transition-colors inline-block text-center"
                  >
                    Problem Statements (45)
                  </Link>
                  <a
                    href="/NEXORA%20RULE.docx"
                    download="NEXORA RULE.docx"
                    className="px-6 py-4 rounded-full bg-[#B96CFF]/15 border border-[#B96CFF]/30 text-[#D09BFF] font-semibold hover:bg-[#B96CFF]/25 hover:text-white transition-colors inline-block text-center"
                  >
                    Rules (.docx)
                  </a>
                </>
              )}
              <EventLikeButton eventId={event.slug} initialCount={1204} />
            </div>

            <CountdownTimer targetDate={event.date || '2026-10-14T08:30:00'} />
          </div>

          {/* Right Column: Crystalized Ball Component & Chatbot */}
          <div className="relative flex flex-col items-center lg:col-span-5 lg:sticky lg:top-24 h-auto lg:h-[calc(100vh-8rem)]">
            <div className="w-full max-w-[400px] h-[250px] lg:h-[350px] relative shrink-0 animate-continuous-hue">
              <CrystalizedBall
                preset="plasma"
                color="#6366F1"
                size={0.7}
                crackle={0.85}
                fill={0.5}
                interactive
                hoverStrength={0.7}
                strands={6}
                flares={0.65}
                glow={0.9}
                sparks={0.6}
                particleCount={15000}
                motion="rise"
                particleShape="square"
                depth={0.6}
                sway={0.5}
                twinkle={0.5}
                haze={0.7}
                dustSpeed={1}
                speed={1}
                intro
                paused={false}
              />
            </div>
            {/* Interactive Chatbot only for Nexora */}
            {event.slug === 'nexora-hackathon' ? (
              <div className="w-full">
                <EventChatbot rulebookText={safeRulebookText} />
              </div>
            ) : (
              <div className="w-full p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md text-left mt-4">
                <div className="flex items-center gap-2 text-rose-300 text-xs font-mono uppercase tracking-wider mb-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                  Notice to Participants
                </div>
                <h4 className="text-white font-semibold text-base mb-1">Registrations are Closed</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Teams participating in this track should arrive at {event.venue || "AB006 & AB007"} at {event.time?.split("-")[0] || "8:30 AM"}. Ensure all team members carry their student IDs.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

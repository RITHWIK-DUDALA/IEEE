"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Clock, ShieldAlert, Phone, Copy, Check, Users, Sparkles } from "lucide-react";

interface RegistrationsClosedProps {
  eventTitle?: string;
  eventDate?: string;
  venue?: string;
  time?: string;
  organizers?: string;
  customMessage?: string;
}

export default function RegistrationsClosedScreen({
  eventTitle = "Event Registration",
  eventDate = "October 14, 2026",
  venue = "AB006 & AB007 • Campus Grounds",
  time = "8:30 AM - 3:00 PM",
  organizers = "IEEE Student Branch",
  customMessage,
}: RegistrationsClosedProps) {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const contacts = [
    { name: "Someash T", phone: "+91 90802 26192", role: "Event Lead" },
    { name: "Shakthi Sangamithra M", phone: "+91 63811 69715", role: "Coordinator" },
    { name: "R K Dhanyashri", phone: "+91 78451 23567", role: "Coordinator" },
  ];

  const handleCopy = (phone: string) => {
    navigator.clipboard?.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 relative overflow-hidden bg-[#08070F] text-white flex flex-col items-center justify-center px-4 sm:px-6">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.12)_0%,rgba(0,229,255,0.06)_45%,transparent_75%)] pointer-events-none blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none opacity-40" />

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Navigation pill */}
        <div className="mb-8 w-full flex items-center justify-between">
          <Link
            href="/events"
            className="inline-flex items-center text-xs sm:text-sm font-medium text-[#00E5FF] hover:text-[#80D8FF] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Events
          </Link>
          <span className="text-[11px] font-mono tracking-widest uppercase text-white/40">
            {organizers}
          </span>
        </div>

        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 font-mono text-xs uppercase tracking-wider mb-6 shadow-[0_0_25px_rgba(244,63,94,0.18)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
          Registrations Are Closed
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          {eventTitle === "Event Registration" ? (
            <>
              Registrations Are{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-[#00E5FF]">
                Closed
              </span>
            </>
          ) : (
            <>
              {eventTitle}
              <span className="block text-xl sm:text-2xl md:text-3xl font-light text-rose-300/90 mt-2">
                Registration Window Closed
              </span>
            </>
          )}
        </h1>

        {/* Primary Message */}
        <p className="text-base sm:text-lg text-gray-300/90 max-w-xl mx-auto mb-8 font-light leading-relaxed">
          {customMessage ||
            "The official registration window for this event has reached maximum capacity and is now closed. No further team slots or on-spot registrations can be accepted."}
        </p>

        {/* Event Schedule Meta - Blended subtle row */}
        <div className="w-full flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-5 border-y border-white/10 text-xs sm:text-sm text-gray-300 mb-10">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#00E5FF]" />
            <span className="font-mono text-white/90">{eventDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#00E5FF]" />
            <span className="font-mono text-white/90">{time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#00E5FF]" />
            <span className="text-white/90">{venue}</span>
          </div>
        </div>

        {/* Notice for Confirmed Teams vs New Applicants */}
        <div className="w-full text-left space-y-4 mb-10 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white/95 mb-1">Already registered your team?</p>
                <p className="text-gray-400 leading-relaxed text-xs sm:text-sm">
                  Teams who received confirmation emails should report directly to the venue at 8:30 AM with college ID cards. Hall allotments and reporting instructions have been dispatched by the coordinators.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white/95 mb-1">Looking for problem statements?</p>
                <p className="text-gray-400 leading-relaxed text-xs sm:text-sm">
                  You can still study all 45 official hardware challenge tracks (MedTech, Cybersecurity, FinTech) and prepare your technical architecture.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Event Coordinators */}
        <div className="w-full mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="w-4 h-4 text-[#00E5FF]" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Event Coordinators & Contact
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            {contacts.map((c) => (
              <div
                key={c.name}
                className="flex flex-col items-center p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all text-center"
              >
                <span className="text-sm font-semibold text-white mb-0.5">{c.name}</span>
                <span className="text-[11px] text-gray-500 mb-2">{c.role}</span>
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#00E5FF] hover:underline font-mono"
                  >
                    <Phone className="w-3 h-3" />
                    {c.phone}
                  </a>
                  <button
                    onClick={() => handleCopy(c.phone)}
                    title="Copy Phone"
                    className="p-1 rounded text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {copiedPhone === c.phone ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/events"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#00E5FF] text-[#171020] text-sm font-semibold hover:bg-[#80D8FF] transition-all shadow-[0_0_25px_rgba(0,229,255,0.25)]"
          >
            ← Back to Events
          </Link>
          <Link
            href="/hackathons/problem-statements"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/10 border border-white/15 text-white text-sm font-medium hover:bg-white/20 hover:border-[#00E5FF]/40 transition-all"
          >
            Explore Problem Statements (45)
          </Link>
        </div>
      </div>
    </div>
  );
}

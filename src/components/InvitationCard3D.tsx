"use client";

import React, { useState, useRef } from "react";
import { CalendarPlus, RotateCw, MapPin, Clock, Crown, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

export default function InvitationCard3D() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 20;
    const rotateX = (0.5 - y) * 16;
    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const downloadICS = (e: React.MouseEvent) => {
    e.stopPropagation();
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Priyantha Tailors//Royal Grand Opening//EN",
      "BEGIN:VEVENT",
      "DTSTART:20261025T040000Z",
      "DTEND:20261025T133000Z",
      `SUMMARY:${EVENT_CONFIG.fullBrandName} — Royal Grand Opening`,
      `DESCRIPTION:${EVENT_CONFIG.showroomLine}. Featuring: ${EVENT_CONFIG.openingOffer}. ${EVENT_CONFIG.dressCode}.`,
      `LOCATION:${EVENT_CONFIG.addressLine1}, ${EVENT_CONFIG.addressLine2}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "priyantha-tailors-opening-ceremony.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-xl mx-auto perspective-1200">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => setIsFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        aria-label="Interactive 3D Royal Grand Opening Invitation Card. Tap to flip."
        className="relative w-full min-h-[450px] sm:min-h-[470px] cursor-pointer preserve-3d transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
      >
        <div
          className="relative w-full h-full min-h-[450px] sm:min-h-[470px] preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* FRONT OF THE 3D ROYAL INVITATION */}
          <div className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden border border-gold-300/45 bg-gradient-to-br from-[#0e0c09] via-[#0b0c0e] to-[#171209] shadow-gold-lg p-6 sm:p-10 flex flex-col justify-between">
            {/* Dynamic Metallic 24K Gold Glare */}
            <div
              className="pointer-events-none absolute inset-0 opacity-50 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 240, 166, 0.24), transparent 55%)`,
              }}
            />

            {/* Royal Arch Inner Gold Frame */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-t-[80px] rounded-b-2xl border border-gold-400/35" />
            <div className="pointer-events-none absolute inset-5 sm:inset-6 rounded-t-[72px] rounded-b-xl border border-gold-400/15" />

            {/* Top Header */}
            <div className="relative z-10 flex items-center justify-center gap-2 text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-300">
              <Crown className="w-3.5 h-3.5 text-gold-300" />
              <span>Royal Grand Opening</span>
              <Crown className="w-3.5 h-3.5 text-gold-300" />
            </div>

            {/* Official Logo & Display Title */}
            <div className="relative z-10 text-center my-3 flex flex-col items-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#0b0c0e] border border-gold-400/40 p-2 shadow-gold flex items-center justify-center mb-3">
                <img
                  src="/images/logo.jpg"
                  alt="Priyantha Tailors Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-gold-200/85">
                {EVENT_CONFIG.fullBrandName}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-gold-foil leading-tight">
                Opening Ceremony
              </h3>
              <p className="mt-2 text-xs text-ivory-200/75 tracking-wider uppercase">
                {EVENT_CONFIG.dateShort}
              </p>
            </div>

            {/* Bottom Prompt */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-3 border-t border-gold-400/20">
              <span className="text-[11px] text-gold-200/80 tracking-wider uppercase">
                {EVENT_CONFIG.dressCode}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-300/45 text-[11px] font-medium tracking-wider uppercase text-gold-200">
                <RotateCw className="w-3.5 h-3.5" />
                Tap to Flip Pass
              </span>
            </div>
          </div>

          {/* BACK OF THE 3D ROYAL INVITATION (VIP PASS) */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden border border-gold-300/55 bg-gradient-to-br from-[#161108] via-[#0b0c0e] to-[#120e07] shadow-gold-lg p-6 sm:p-10 flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-gold-400/35" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-gold-300">
                <Sparkles className="w-3.5 h-3.5 text-gold-300" />
                Royal VIP Pass
              </span>
              <span className="text-[10px] uppercase tracking-widest text-ivory-200/65">
                Tap to Flip Back
              </span>
            </div>

            <div className="relative z-10 space-y-4 my-4">
              <div className="text-center pb-3 border-b border-gold-400/25">
                <h4 className="font-display text-xl sm:text-2xl text-gold-foil font-bold">
                  {EVENT_CONFIG.dateDisplay}
                </h4>
                <p className="text-xs sm:text-sm text-gold-200/90 mt-1">
                  {EVENT_CONFIG.ceremonyTime}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                <div className="rounded-xl bg-obsidian-950/75 border border-gold-400/25 p-3.5">
                  <div className="flex items-center gap-2 text-gold-300 text-[11px] uppercase tracking-wider mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    Time &amp; Attire
                  </div>
                  <p className="text-xs sm:text-sm text-ivory-100 font-medium">
                    {EVENT_CONFIG.timeDisplay}
                  </p>
                  <p className="text-[11px] text-gold-200/75 mt-0.5">
                    {EVENT_CONFIG.dressCode}
                  </p>
                </div>

                <div className="rounded-xl bg-obsidian-950/75 border border-gold-400/25 p-3.5">
                  <div className="flex items-center gap-2 text-gold-300 text-[11px] uppercase tracking-wider mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Showroom Venue
                  </div>
                  <p className="text-xs sm:text-sm text-ivory-100 font-medium">
                    {EVENT_CONFIG.addressLine1}
                  </p>
                  <p className="text-[11px] text-gold-200/75 mt-0.5">
                    {EVENT_CONFIG.addressLine2}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-gold-500/10 border border-gold-300/35 px-4 py-3 text-center">
                <p className="text-[11px] sm:text-xs text-gold-100 font-medium uppercase tracking-wider">
                  Featuring: {EVENT_CONFIG.openingOffer}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={downloadICS}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-obsidian-950 font-bold text-xs tracking-wide hover:brightness-110 transition-all shadow-gold"
              >
                <CalendarPlus className="w-4 h-4" />
                Save to Calendar (.ics)
              </button>
              <a
                href="#rsvp"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-300/45 text-gold-200 hover:bg-gold-500/10 text-xs font-medium tracking-wide transition-colors"
              >
                Confirm RSVP
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

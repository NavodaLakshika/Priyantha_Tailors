"use client";

import React from "react";
import {
  Clock,
  MapPin,
  Phone,
  Navigation,
  Shirt,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

export default function VenueAndScheduleSection() {
  return (
    <>
      {/* Grand Opening Program Schedule */}
      <section
        id="schedule"
        className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-[11px] uppercase tracking-[0.28em] text-gold-300 mb-4">
              <Clock className="w-3.5 h-3.5" />
              Inaugural Program
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory-50">
              Order of <span className="text-gold-foil">Celebrations</span>
            </h2>
          </div>

          <div className="relative space-y-6 before:absolute before:left-5 sm:before:left-1/2 before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-gold-500/10 before:via-gold-400/50 before:to-gold-500/10">
            {EVENT_CONFIG.schedule.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.time}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 ${
                    isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Golden Thread Node */}
                  <div className="absolute left-5 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-gold-400 ring-4 ring-obsidian-950 shadow-gold mt-5 sm:mt-0" />

                  {/* Spacer for alternating layout on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0">
                    <div className="glass-atelier rounded-2xl p-5 sm:p-6 hover:border-gold-400/50 transition-all duration-300 hover:-translate-y-0.5">
                      <span className="inline-block px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/30 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                        {item.time}
                      </span>
                      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-ivory-50">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-ivory-200/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Venue & Directions */}
      <section
        id="venue"
        className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="glass-atelier rounded-3xl p-6 sm:p-10 lg:p-12 shadow-gold-lg overflow-hidden relative">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-[11px] uppercase tracking-[0.28em] text-gold-300">
                  <MapPin className="w-3.5 h-3.5" />
                  Flagship Location
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory-50 leading-tight">
                  Visit the <span className="text-gold-foil">Atelier</span>
                </h2>
                <p className="text-sm sm:text-base text-ivory-200/80 leading-relaxed max-w-xl">
                  Step into a sanctuary of Italian woolens, Savile-inspired
                  precision, and warm Sri Lankan hospitality. Complimentary
                  valet parking is available for all inaugural guests.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-2xl bg-obsidian-950/65 border border-gold-500/20 p-4">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-300 mb-1.5">
                      <MapPin className="w-4 h-4" />
                      Address
                    </div>
                    <p className="text-sm font-medium text-ivory-50">
                      {EVENT_CONFIG.venueName}
                    </p>
                    <p className="text-xs text-ivory-200/75 mt-0.5">
                      {EVENT_CONFIG.addressLine1}, {EVENT_CONFIG.addressLine2}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-obsidian-950/65 border border-gold-500/20 p-4">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-300 mb-1.5">
                      <Shirt className="w-4 h-4" />
                      Dress Code
                    </div>
                    <p className="text-sm font-medium text-ivory-50">
                      {EVENT_CONFIG.dressCode}
                    </p>
                    <p className="text-xs text-ivory-200/75 mt-0.5">
                      {EVENT_CONFIG.dateDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={EVENT_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-obsidian-950 font-semibold text-xs sm:text-sm tracking-wide hover:brightness-110 transition-all shadow-gold"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${EVENT_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold-400/40 text-gold-200 hover:bg-gold-500/10 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {EVENT_CONFIG.phone}
                  </a>
                  <a
                    href={`https://wa.me/${EVENT_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold-400/40 text-gold-200 hover:bg-gold-500/10 text-xs sm:text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Stylized Architectural Atelier Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-gold-400/35 bg-gradient-to-br from-[#191622] via-[#100f16] to-[#1d1416] p-6 sm:p-8 text-center space-y-5 shadow-gold">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gold-500/15 border border-gold-400/45 flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-gold-300">
                      Opening Day Privilege
                    </p>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-gold-foil">
                      25% Off Bespoke
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-ivory-200/75 leading-relaxed">
                      Enjoy an exclusive 25% inaugural privilege on custom suits,
                      wedding attire, and bespoke shirting measured on opening
                      day.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gold-500/20 text-xs text-gold-200/90 tracking-wider uppercase">
                    Complimentary Master Tailor Consultation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

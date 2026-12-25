"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Scissors } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

const NAV_LINKS = [
  { label: "Invitation", href: "#invitation" },
  { label: "3D Atelier", href: "#craft" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-obsidian-950/88 backdrop-blur-xl border-b border-gold-500/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 p-[1.5px] shadow-gold">
            <div className="w-full h-full rounded-full bg-obsidian-950 flex items-center justify-center">
              <span className="font-serif text-base font-bold text-gold-200 tracking-wider">
                {EVENT_CONFIG.monogram}
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-ivory-50 group-hover:text-gold-200 transition-colors leading-none">
              {EVENT_CONFIG.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-gold-400 mt-1">
              Grand Opening
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-ivory-200/80 hover:text-gold-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#rsvp"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-obsidian-950 text-xs font-semibold uppercase tracking-[0.16em] hover:brightness-110 transition-all shadow-gold"
          >
            <Scissors className="w-3.5 h-3.5" />
            RSVP Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden p-2.5 rounded-xl border border-gold-500/30 bg-obsidian-900/70 text-gold-200"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-gold-500/20 bg-obsidian-950/95 backdrop-blur-xl px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-[0.22em] text-ivory-100 hover:text-gold-300 border-b border-gold-500/10"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#rsvp"
            onClick={() => setMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-gradient text-obsidian-950 text-xs font-bold uppercase tracking-[0.18em] shadow-gold"
          >
            <Scissors className="w-4 h-4" />
            Confirm Your Attendance
          </a>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  RotateCcw,
  Navigation,
  Phone,
  MessageCircle,
  Sparkles,
  Crown,
  Send,
  Check,
  Copy,
  CalendarPlus,
  MapPin,
} from "lucide-react";
import SuitAutoCombineHero from "@/components/SuitAutoCombineHero";
import LuxuryAudioToggle from "@/components/LuxuryAudioToggle";
import CountdownTimer from "@/components/CountdownTimer";
import InvitationCard3D from "@/components/InvitationCard3D";
import { EVENT_CONFIG } from "@/config/event";

interface RsvpPass {
  guestName: string;
  guests: number;
  message: string;
  code: string;
}

export default function InvitationPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const introAudioRef = useRef<HTMLAudioElement>(null);
  const detailsAudioRef = useRef<HTMLAudioElement>(null);

  // Start Track 1 (Suit Film Soundtrack) & unlock Track 2 for mobile browsers inside the tap gesture
  const startAudio = useCallback(() => {
    const intro = introAudioRef.current;
    const details = detailsAudioRef.current;

    if (details) {
      details.pause();
      details.currentTime = 0;
      details.volume = 0;
      // Prime & immediately pause inside user gesture so iOS Safari allows Track 2 later
      details
        .play()
        .then(() => {
          details.pause();
          details.currentTime = 0;
        })
        .catch(() => {});
    }

    if (intro) {
      intro.volume = 0.65;
      intro.currentTime = 0;
      intro
        .play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => setIsAudioPlaying(false));
    }
  }, []);

  const toggleAudio = useCallback(() => {
    const active = isOpen ? detailsAudioRef.current : introAudioRef.current;
    const inactive = isOpen ? introAudioRef.current : detailsAudioRef.current;
    if (inactive) inactive.pause();
    if (!active) return;

    if (isAudioPlaying) {
      active.pause();
      setIsAudioPlaying(false);
    } else {
      active.volume = isOpen ? 0.58 : 0.65;
      active
        .play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => setIsAudioPlaying(false));
    }
  }, [isAudioPlaying, isOpen]);

  // Guest Book & RSVP State
  const [guestName, setGuestName] = useState("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [pass, setPass] = useState<RsvpPass | null>(null);
  const [copied, setCopied] = useState(false);

  // When entering the details page: smoothly switch from Track 1 -> Track 2 (Royal Showroom Music)
  const handleOpen = useCallback(() => {
    setIsOpen(true);

    const intro = introAudioRef.current;
    const details = detailsAudioRef.current;

    if (intro && !intro.paused) {
      // Smooth 500ms fade-out of intro track
      let step = 0;
      const startVol = intro.volume;
      const fadeOut = window.setInterval(() => {
        step += 1;
        intro.volume = Math.max(0, startVol * (1 - step / 10));
        if (step >= 10) {
          window.clearInterval(fadeOut);
          intro.pause();
        }
      }, 50);
    }

    if (details && isAudioPlaying) {
      details.currentTime = 0;
      details.volume = 0.05;
      details
        .play()
        .then(() => {
          let step = 0;
          const fadeIn = window.setInterval(() => {
            step += 1;
            details.volume = Math.min(0.58, (step / 12) * 0.58);
            if (step >= 12) window.clearInterval(fadeIn);
          }, 60);
        })
        .catch(() => {});
    }
  }, [isAudioPlaying]);

  const handleReplayIntro = () => {
    const details = detailsAudioRef.current;
    const intro = introAudioRef.current;
    if (details) {
      details.pause();
      details.currentTime = 0;
    }
    if (intro) {
      intro.pause();
      intro.currentTime = 0;
    }
    setIsAudioPlaying(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const suffix = Math.floor(1000 + Math.random() * 9000);
    setPass({
      guestName: guestName.trim(),
      guests,
      message: message.trim(),
      code: `PT-ROYAL-${suffix}`,
    });
  };

  const handleCopyPass = async () => {
    if (!pass) return;
    const text = `${EVENT_CONFIG.fullBrandName} — Royal Grand Opening VIP Pass\nGuest: ${pass.guestName} (${pass.guests} Guest${pass.guests > 1 ? "s" : ""})\nPass Code: ${pass.code}\nDate: ${EVENT_CONFIG.dateShort}\nVenue: ${EVENT_CONFIG.addressLine1}, ${EVENT_CONFIG.addressLine2}\nDress Code: ${EVENT_CONFIG.dressCode}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  const downloadICS = () => {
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

  const whatsappConfirmUrl = pass
    ? `https://wa.me/${EVENT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Warm Royal Wishes to ${EVENT_CONFIG.fullBrandName}!\nGuest: ${pass.guestName} (${pass.guests} guest${pass.guests > 1 ? "s" : ""})\nVIP Pass: ${pass.code}${pass.message ? `\nWishes: ${pass.message}` : ""}`
      )}`
    : "#";

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#08080a] text-ivory-100 overflow-x-hidden">
      {/* TRACK 1: FIRST PAGE SUIT FILM SOUNDTRACK */}
      <audio
        ref={introAudioRef}
        src="/audio/grand-opening.mp3"
        preload="auto"
      />
      {/* TRACK 2: ROYAL SHOWROOM AMBIENT SOUNDTRACK (PLAYS ON DETAILS PAGE) */}
      <audio
        ref={detailsAudioRef}
        src="/audio/showroom-royal.mp3"
        loop
        preload="auto"
      />

      {/* PERSISTENT GRAND OPENING LUXURY SOUNDTRACK TOGGLE */}
      <LuxuryAudioToggle isPlaying={isAudioPlaying} onToggle={toggleAudio} />

      {/* 1. FIRST PAGE: BESPOKE TAILOR BUTTON -> 1080P SUIT FILM + MUSIC -> LUXURY LOADING VEIL */}
      <SuitAutoCombineHero
        isOpen={isOpen}
        onOpen={handleOpen}
        onStartAudio={startAudio}
      />

      {/* FLOATING REPLAY BUTTON ONCE INSIDE */}
      {isOpen && (
        <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40">
          <button
            type="button"
            onClick={handleReplayIntro}
            title="Replay Opening Animation"
            aria-label="Replay Opening Animation"
            className="flex items-center gap-2 h-10 px-3.5 rounded-full bg-[#0b0c0e]/85 backdrop-blur-md shadow-gold border border-gold-300/45 text-gold-200 hover:bg-gold-500/15 transition-colors text-[10px] uppercase tracking-[0.22em]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Replay Intro</span>
          </button>
        </div>
      )}

      {/* 2. OPENED INVITATION DETAILS (FULL-WIDTH RESPONSIVE FOR BOTH WEB & MOBILE) */}
      <motion.main
        initial={false}
        animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.9, delay: isOpen ? 0.35 : 0, ease: "easeOut" }}
        className={`relative w-full ${
          isOpen
            ? "pointer-events-auto"
            : "pointer-events-none h-[100dvh] overflow-hidden"
        }`}
      >
        {/* FULL-BLEED ROYAL BOLLYWOOD HEADER BANNER (WEB & MOBILE) */}
        <section className="relative w-full min-h-[520px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col items-center justify-center px-5 sm:px-8 pt-16 pb-14 overflow-hidden">
          <img
            src="/images/royal-invitation.jpg"
            alt="Royal Bollywood Palace Backdrop"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top opacity-40"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08080a]/75 via-[#08080a]/55 to-[#08080a]" />

          <div className="relative z-10 w-full max-w-3xl mx-auto text-center flex flex-col items-center space-y-5">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#0b0c0e]/95 border border-gold-300/55 p-2 shadow-[0_0_45px_rgba(244,196,78,0.38)] flex items-center justify-center">
              <img
                src="/images/logo.jpg"
                alt="Priyantha Tailors Official Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.38em] text-gold-300 font-semibold">
              <Crown className="w-3.5 h-3.5" />
              <span>{EVENT_CONFIG.tagline}</span>
              <Crown className="w-3.5 h-3.5" />
            </div>

            <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-ivory-100/90">
              {EVENT_CONFIG.fullBrandName}
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-gold-foil leading-[1.08] drop-shadow-[0_6px_28px_rgba(244,196,78,0.32)]">
              Opening Ceremony
            </h1>

            <div className="flex items-center justify-center gap-3 w-48">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold-400/60" />
              <Sparkles className="w-3.5 h-3.5 text-gold-300" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gold-400/60" />
            </div>

            <p className="font-serif text-xl sm:text-2xl text-ivory-100/90 leading-relaxed max-w-2xl">
              You are cordially invited to celebrate the Grand Opening of our
              new luxury showroom.
            </p>

            {/* Clean, Non-Overflowing Countdown Card */}
            <div className="w-full max-w-xl pt-3">
              <div className="rounded-2xl glass-atelier p-4 sm:p-6 shadow-gold">
                <CountdownTimer />
              </div>
            </div>
          </div>
        </section>

        {/* FULL RESPONSIVE WEB & MOBILE CONTENT CONTAINER */}
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 space-y-20 sm:space-y-24">
          {/* DATE & TIME CENTERPIECE */}
          <section className="py-10 sm:py-12 border-y border-gold-400/20 flex flex-col items-center space-y-7 text-center">
            <h2 className="font-display text-3xl sm:text-5xl text-gold-foil font-bold tracking-wider">
              {EVENT_CONFIG.monthDisplay}
            </h2>

            <div className="flex items-center justify-center gap-7 sm:gap-16">
              <div className="text-right min-w-[80px] sm:min-w-[110px]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-bold text-gold-300">
                  {EVENT_CONFIG.dayOfWeek}
                </p>
                <p className="text-xs sm:text-sm text-ivory-200/70 mt-0.5">
                  {EVENT_CONFIG.yearDisplay}
                </p>
              </div>

              <div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gold-gradient border-2 border-gold-100/90 shadow-[0_0_45px_rgba(244,196,78,0.5)] ring-4 ring-gold-400/20">
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#08080a] leading-none">
                  {EVENT_CONFIG.dayNumber}
                </span>
              </div>

              <div className="text-left min-w-[80px] sm:min-w-[110px]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.24em] font-bold text-gold-300">
                  09:30 AM
                </p>
                <p className="text-xs sm:text-sm text-ivory-200/70 mt-0.5">
                  Onward
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs sm:text-base font-semibold uppercase tracking-[0.24em] text-ivory-50">
                {EVENT_CONFIG.addressLine1}, {EVENT_CONFIG.addressLine2}
              </p>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-gold-300">
                R.S.V.P: {EVENT_CONFIG.phone} &nbsp;|&nbsp;{" "}
                {EVENT_CONFIG.dressCode}
              </p>
            </div>

            <button
              type="button"
              onClick={downloadICS}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gold-gradient text-[#08080a] font-bold text-xs uppercase tracking-[0.24em] hover:brightness-110 active:scale-[0.98] transition-all shadow-gold"
            >
              <CalendarPlus className="w-4 h-4" />
              Save the Date (.ics)
            </button>
          </section>

          {/* FEATURING ROYAL CELEBRATIONS (3-Col Web / 1-Col Mobile) */}
          <section className="space-y-8 text-center">
            <div className="space-y-2">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.44em] text-gold-300 font-semibold">
                Featuring
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gold-foil">
                Royal Celebrations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EVENT_CONFIG.featuring.map((item) => (
                <div
                  key={item.title}
                  className="glass-atelier rounded-2xl p-6 sm:p-7 text-center space-y-3 border-gold-400/30 hover:border-gold-300/65 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-300/35 flex items-center justify-center mx-auto">
                    <Crown className="w-4 h-4 text-gold-300" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-gold-100">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory-200/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* INTERACTIVE 3D KEEPSAKE CARD + ORDER OF EVENTS (2-Col Web / 1-Col Mobile) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-center lg:text-left space-y-1.5">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-gold-300 font-semibold">
                  Official Keepsake Pass
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ivory-50">
                  Tap to Flip Your{" "}
                  <span className="text-gold-foil">Royal Card</span>
                </h2>
              </div>
              <InvitationCard3D />
            </div>

            <div className="lg:col-span-6 space-y-7">
              <div className="text-center lg:text-left space-y-1.5">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-gold-300 font-semibold">
                  Ceremony Schedule
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ivory-50">
                  Order of <span className="text-gold-foil">Events</span>
                </h2>
              </div>

              <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-gradient-to-b before:from-gold-500/15 before:via-gold-300/60 before:to-gold-500/15">
                {EVENT_CONFIG.schedule.map((item) => (
                  <div key={item.time} className="relative">
                    <span className="absolute -left-[21px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold-300 ring-4 ring-[#08080a] shadow-gold" />
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gold-300 font-semibold">
                      {item.time}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-ivory-50 mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ivory-200/75 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* VENUE MAP + RSVP GUEST BOOK (2-Col Web / 1-Col Mobile) */}
          <section
            id="rsvp"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Venue & Map */}
            <div className="lg:col-span-6 space-y-5">
              <div className="text-center lg:text-left space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-[0.38em] text-gold-300 font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Showroom Location</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-ivory-50">
                  Find Us <span className="text-gold-foil">Here</span>
                </h2>
              </div>

              <div
                className="relative overflow-hidden border border-gold-300/40 aspect-[16/10] shadow-gold"
                style={{ borderRadius: "18px 0px 18px 0px" }}
              >
                <iframe
                  title="Priyantha Tailors Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.865520028365!2d79.848!3d6.906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25960d359dbbf%3A0xd64947e9ab7a4c4f!2sGalle%20Road%2C%20Colombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1714210000000!5m2!1sen!2slk"
                  className="absolute inset-0 w-full h-full grayscale-[30%]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="text-xs sm:text-sm text-ivory-200/85 leading-relaxed text-center lg:text-left">
                {EVENT_CONFIG.addressLine1}, {EVENT_CONFIG.addressLine2} •{" "}
                <span className="text-gold-300">{EVENT_CONFIG.dressCode}</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={EVENT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-gold-gradient text-[#08080a] text-xs font-bold uppercase tracking-[0.16em] rounded-xl shadow-gold hover:brightness-110 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Directions
                </a>
                <a
                  href={`tel:${EVENT_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-gold-300/40 text-gold-200 hover:bg-gold-500/10 text-xs font-medium uppercase tracking-[0.14em] rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call RSVP
                </a>
                <a
                  href={`https://wa.me/${EVENT_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-gold-300/40 text-gold-200 hover:bg-gold-500/10 text-xs font-medium uppercase tracking-[0.14em] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Royal RSVP & Guest Book */}
            <div className="lg:col-span-6 space-y-5">
              <div className="text-center lg:text-left space-y-1.5">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-gold-300 font-semibold">
                  R.S.V.P &amp; Royal Guest Book
                </p>
                <h2 className="font-display text-2xl sm:text-4xl text-gold-foil font-bold">
                  Confirm Attendance
                </h2>
              </div>

              {!pass ? (
                <form
                  onSubmit={handleRsvpSubmit}
                  className="glass-atelier p-6 sm:p-8 space-y-6 shadow-gold-lg"
                  style={{ borderRadius: "24px 0px 24px 0px" }}
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="guestName"
                      className="block text-[10px] uppercase tracking-[0.24em] text-gold-300 font-semibold"
                    >
                      Your Name *
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="E.G. MR. KASUN PERERA"
                      className="w-full py-2.5 bg-transparent border-b border-gold-300/35 focus:outline-none focus:border-gold-200 text-ivory-50 text-sm tracking-wider placeholder:text-ivory-200/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-[10px] uppercase tracking-[0.24em] text-gold-300 font-semibold">
                      Number of Guests
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setGuests(num)}
                          className={`py-2.5 rounded-lg border text-xs font-bold transition-all ${
                            guests === num
                              ? "bg-gold-gradient text-[#08080a] border-gold-200 shadow-gold"
                              : "bg-[#0b0c0e]/70 border-gold-400/25 text-ivory-200 hover:border-gold-300/60"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="wishes"
                      className="block text-[10px] uppercase tracking-[0.24em] text-gold-300 font-semibold"
                    >
                      Royal Wishes (Optional)
                    </label>
                    <textarea
                      id="wishes"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Wishing Priyantha Tailors & Designers grand success..."
                      className="w-full py-2 bg-transparent border-b border-gold-300/35 focus:outline-none focus:border-gold-200 text-ivory-50 text-sm resize-none placeholder:text-ivory-200/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-gold-gradient text-[#08080a] text-xs uppercase tracking-[0.24em] font-bold rounded-xl shadow-gold hover:brightness-110 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Wishes &amp; Get VIP Pass
                  </button>
                </form>
              ) : (
                <div
                  className="glass-atelier p-7 text-center space-y-5 border-gold-300/50 shadow-gold-lg"
                  style={{ borderRadius: "24px 0px 24px 0px" }}
                >
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-300/40 text-[10px] uppercase tracking-[0.26em] text-gold-200">
                    <Crown className="w-3.5 h-3.5 text-gold-300" />
                    Royal VIP Pass Confirmed
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl text-gold-foil font-bold">
                      {pass.guestName}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-gold-300 tracking-widest">
                      {pass.code} • {pass.guests} Guest
                      {pass.guests > 1 ? "s" : ""}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gold-gradient text-[#08080a] text-xs font-bold uppercase tracking-[0.16em] shadow-gold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPass}
                      className="inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-gold-300/40 text-gold-200 text-xs uppercase tracking-[0.16em]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Pass
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPass(null)}
                    className="text-[11px] uppercase tracking-[0.2em] text-ivory-200/55 underline underline-offset-4"
                  >
                    Register Another Guest
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* FULL-WIDTH CANDLELIT ROYAL BOLLYWOOD "THANK YOU" FOOTER */}
        <footer className="relative w-full h-[420px] sm:h-[520px] overflow-hidden flex flex-col items-center justify-end pb-14 px-6 mt-8">
          <img
            src="/images/royal-invitation.jpg"
            alt="Candlelit Royal Grand Hall"
            className="absolute inset-0 w-full h-full object-cover object-bottom opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08080a] via-[#08080a]/50 to-[#08080a]/90" />

          <div className="relative z-10 text-center space-y-4 max-w-md mx-auto">
            <h2 className="font-display text-4xl sm:text-5xl text-gold-foil font-bold">
              Thank You
            </h2>
            <div className="h-px w-16 bg-gold-300/60 mx-auto" />
            <p className="text-xs sm:text-sm text-ivory-50/90 leading-relaxed">
              We look forward to welcoming you in grand style to our new luxury
              showroom.
            </p>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.42em] text-gold-300 font-bold pt-1">
              {EVENT_CONFIG.fullBrandName}
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#08080a]/75 backdrop-blur-md border border-gold-300/45 text-[10px] uppercase tracking-[0.28em] text-gold-200 hover:bg-gold-500/15 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay Royal Intro
              </button>
            </div>
          </div>
        </footer>
      </motion.main>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Send,
  Sparkles,
  UserCheck,
  Users,
  MessageCircle,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

interface RsvpPass {
  guestName: string;
  guests: number;
  interest: string;
  code: string;
}

export default function RsvpSection() {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(1);
  const [interest, setInterest] = useState("Bespoke Suiting");
  const [note, setNote] = useState("");
  const [pass, setPass] = useState<RsvpPass | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const suffix = Math.floor(1000 + Math.random() * 9000);
    setPass({
      guestName: guestName.trim(),
      guests,
      interest,
      code: `PT-VIP-${suffix}`,
    });
  };

  const handleCopy = async () => {
    if (!pass) return;
    const text = `${EVENT_CONFIG.brandName} — Grand Opening VIP Pass\nGuest: ${pass.guestName} (${pass.guests} Guest${pass.guests > 1 ? "s" : ""})\nPass Code: ${pass.code}\nDate: ${EVENT_CONFIG.dateDisplay} | ${EVENT_CONFIG.timeDisplay}\nVenue: ${EVENT_CONFIG.venueName}, ${EVENT_CONFIG.addressLine1}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const whatsappConfirmUrl = pass
    ? `https://wa.me/${EVENT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${EVENT_CONFIG.brandName}! I have RSVP'd for the Grand Opening.\nName: ${pass.guestName}\nGuests: ${pass.guests}\nInterest: ${pass.interest}\nVIP Code: ${pass.code}`
      )}`
    : "#";

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-[11px] uppercase tracking-[0.28em] text-gold-300 mb-4">
            <UserCheck className="w-3.5 h-3.5" />
            Reserve Your Place
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory-50">
            Confirm Your{" "}
            <span className="text-gold-foil">VIP Attendance</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ivory-200/75 max-w-xl mx-auto">
            RSVP below to generate your personal Grand Opening Digital VIP Pass
            and unlock our inaugural 25% bespoke privilege.
          </p>
        </div>

        {!pass ? (
          <form
            onSubmit={handleSubmit}
            className="glass-atelier rounded-3xl p-6 sm:p-10 shadow-gold-lg space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="guestName"
                  className="block text-xs uppercase tracking-[0.2em] text-gold-300 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="guestName"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Mr. Kasun Perera"
                  className="w-full rounded-xl bg-obsidian-950/75 border border-gold-500/25 px-4 py-3.5 text-sm text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-gold-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs uppercase tracking-[0.2em] text-gold-300 mb-2"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 77 000 0000"
                  className="w-full rounded-xl bg-obsidian-950/75 border border-gold-500/25 px-4 py-3.5 text-sm text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-gold-400 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="guests"
                  className="block text-xs uppercase tracking-[0.2em] text-gold-300 mb-2"
                >
                  Number of Guests
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setGuests(num)}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                        guests === num
                          ? "bg-gold-gradient text-obsidian-950 border-gold-300 font-bold shadow-gold"
                          : "bg-obsidian-950/60 border-gold-500/25 text-ivory-200 hover:border-gold-400/50"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-xs uppercase tracking-[0.2em] text-gold-300 mb-2"
                >
                  Sartorial Interest
                </label>
                <select
                  id="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl bg-obsidian-950/85 border border-gold-500/25 px-4 py-3.5 text-sm text-ivory-50 focus:outline-none focus:border-gold-400 transition-colors"
                >
                  <option value="Bespoke Suiting">Bespoke Suiting</option>
                  <option value="Wedding & Ceremonial">Wedding & Ceremonial</option>
                  <option value="Artisan Shirting & Trousers">
                    Artisan Shirting & Trousers
                  </option>
                  <option value="Celebrating the Opening">
                    Celebrating the Opening
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="note"
                className="block text-xs uppercase tracking-[0.2em] text-gold-300 mb-2"
              >
                Wishes or Note (Optional)
              </label>
              <textarea
                id="note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share your warm wishes for Priyantha Tailors..."
                className="w-full rounded-xl bg-obsidian-950/75 border border-gold-500/25 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-gold-400 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gold-gradient text-obsidian-950 font-bold text-sm uppercase tracking-[0.18em] hover:brightness-110 transition-all shadow-gold"
            >
              <Send className="w-4 h-4" />
              Generate My 3D VIP Pass
            </button>
          </form>
        ) : (
          /* Personalized Digital VIP Pass */
          <div className="glass-atelier rounded-3xl p-6 sm:p-10 shadow-gold-lg border-gold-400/50 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/40 text-xs uppercase tracking-[0.25em] text-gold-200">
              <Sparkles className="w-4 h-4 text-gold-300" />
              RSVP Confirmed — VIP Pass Ready
            </div>

            <div className="max-w-md mx-auto rounded-2xl border border-gold-400/45 bg-gradient-to-br from-[#1b1824] via-[#0e0d14] to-[#1a1314] p-6 text-left shadow-gold">
              <div className="flex items-center justify-between pb-4 border-b border-gold-500/20">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold-300">
                    {EVENT_CONFIG.brandName}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-gold-foil">
                    {pass.guestName}
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full bg-burgundy-600 border border-gold-300/60 flex items-center justify-center font-serif text-lg font-bold text-gold-100">
                  {EVENT_CONFIG.monogram}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 text-xs">
                <div>
                  <span className="text-ivory-200/60 uppercase tracking-wider block">
                    Pass Code
                  </span>
                  <span className="font-mono text-sm font-bold text-gold-200">
                    {pass.code}
                  </span>
                </div>
                <div>
                  <span className="text-ivory-200/60 uppercase tracking-wider block">
                    Party Size
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory-50">
                    <Users className="w-3.5 h-3.5 text-gold-400" />
                    {pass.guests} Guest{pass.guests > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-ivory-200/60 uppercase tracking-wider block">
                    Selected Privilege
                  </span>
                  <span className="text-sm font-medium text-gold-100">
                    {pass.interest} — 25% Opening Day Offer
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gold-500/20 text-[11px] text-ivory-200/75 flex items-center justify-between">
                <span>{EVENT_CONFIG.dateDisplay}</span>
                <span className="text-gold-300 font-medium">VIP ADMIT</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-obsidian-950 font-semibold text-xs sm:text-sm tracking-wide hover:brightness-110 transition-all shadow-gold"
              >
                <MessageCircle className="w-4 h-4" />
                Send Pass via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold-400/45 text-gold-200 hover:bg-gold-500/10 text-xs sm:text-sm font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Copied Pass!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Pass Details
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setPass(null)}
                className="text-xs text-ivory-200/60 hover:text-gold-300 underline underline-offset-4 px-3 py-2"
              >
                Register Another Guest
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

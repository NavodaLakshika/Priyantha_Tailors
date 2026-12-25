"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Crown, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

interface SuitAutoCombineHeroProps {
  isOpen: boolean;
  onOpen: () => void;
  onStartAudio: () => void;
}

type IntroStage = "video" | "loading" | "done";

const AMBIENT_SPARKS = [
  { left: "12%", top: "18%", size: 4, dur: 6.5, delay: 0.0 },
  { left: "24%", top: "74%", size: 3, dur: 7.2, delay: 0.8 },
  { left: "34%", top: "28%", size: 5, dur: 8.0, delay: 1.4 },
  { left: "44%", top: "82%", size: 3, dur: 6.8, delay: 0.4 },
  { left: "56%", top: "20%", size: 4, dur: 7.6, delay: 1.1 },
  { left: "68%", top: "78%", size: 5, dur: 8.4, delay: 0.3 },
  { left: "78%", top: "32%", size: 3, dur: 6.9, delay: 1.7 },
  { left: "86%", top: "68%", size: 4, dur: 7.4, delay: 0.6 },
  { left: "18%", top: "48%", size: 3, dur: 7.8, delay: 2.0 },
  { left: "82%", top: "16%", size: 4, dur: 6.6, delay: 1.2 },
  { left: "28%", top: "88%", size: 4, dur: 7.5, delay: 0.9 },
  { left: "72%", top: "88%", size: 3, dur: 6.4, delay: 1.5 },
  { left: "48%", top: "12%", size: 5, dur: 7.9, delay: 0.2 },
  { left: "62%", top: "42%", size: 3, dur: 6.7, delay: 1.9 },
  { left: "10%", top: "84%", size: 4, dur: 8.2, delay: 0.5 },
  { left: "90%", top: "46%", size: 3, dur: 7.1, delay: 1.3 },
];

/**
 * High-Fashion Bespoke Tailor Opening Sequence (Web & Mobile):
 * - Immediately plays the 1080p slow-motion suit-combine video with animated Royal Gold
 *   typography above & below the suit.
 * - Transitions smoothly through the serious luxury logo loading veil into the
 *   Opening Ceremony details page when the video finishes (or when tapped).
 */
export default function SuitAutoCombineHero({
  isOpen,
  onOpen,
  onStartAudio,
}: SuitAutoCombineHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<number | null>(null);

  const [stage, setStage] = useState<IntroStage>("video");
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setStage("video");
      setProgressPct(0);

      // Attempt subtle audio start if browser policy allows
      onStartAudio();

      const vid = videoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {
          // Autoplay fallback
        });
      }
    }
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isOpen, onStartAudio]);

  const startLuxuryTransition = () => {
    if (stage !== "video") return;
    setStage("loading");

    timerRef.current = window.setTimeout(() => {
      setStage("done");
      onOpen();
    }, 1250);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgressPct(Math.min(100, (vid.currentTime / vid.duration) * 100));
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="luxury-suit-intro"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            opacity: 0.92,
            transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={stage === "video" ? startLuxuryTransition : undefined}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && stage === "video") {
              e.preventDefault();
              startLuxuryTransition();
            }
          }}
          aria-label="Tap to open Priyantha Tailors Grand Opening Invitation"
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-black cursor-pointer select-none"
        >
          {/* SHARED ANIMATED STUDIO SPOTLIGHT + 24K GOLD BOKEH BACKGROUND */}
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <motion.div
              animate={{
                opacity: [0.55, 0.92, 0.55],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 top-0 h-[72%] origin-top"
              style={{
                background:
                  "conic-gradient(from 180deg at 50% -10%, transparent 150deg, rgba(244, 196, 78, 0.14) 168deg, rgba(255, 244, 196, 0.28) 180deg, rgba(244, 196, 78, 0.14) 192deg, transparent 210deg)",
              }}
            />

            <motion.div
              animate={{
                opacity: [0.22, 0.42, 0.22],
                scale: [0.96, 1.06, 0.96],
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(244, 196, 78, 0.18) 0%, rgba(194, 136, 26, 0.07) 35%, transparent 68%)",
              }}
            />

            {AMBIENT_SPARKS.map((spark, idx) => (
              <motion.span
                key={idx}
                initial={{ y: 24, opacity: 0, scale: 0.6 }}
                animate={{
                  y: [-10, -75, -135],
                  x: [0, idx % 2 === 0 ? 12 : -12, 0],
                  opacity: [0, 0.85, 0],
                  scale: [0.6, 1.15, 0.5],
                }}
                transition={{
                  duration: spark.dur,
                  delay: spark.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute rounded-full bg-gold-200"
                style={{
                  left: spark.left,
                  top: spark.top,
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  boxShadow:
                    "0 0 10px 2px rgba(244, 196, 78, 0.75), 0 0 22px 4px rgba(194, 136, 26, 0.35)",
                }}
              />
            ))}
          </div>

          {/* 1080P SLOW-MOTION SUIT COMBINE VIDEO */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: stage === "video" ? 1 : 0,
              scale: stage === "video" ? 1 : 1.04,
            }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 72% 46% at 50% 50%, #000 52%, transparent 94%)",
                maskImage:
                  "radial-gradient(ellipse 72% 46% at 50% 50%, #000 52%, transparent 94%)",
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                onTimeUpdate={handleTimeUpdate}
                onEnded={startLuxuryTransition}
                className="w-full h-auto sm:h-full object-contain sm:object-cover scale-[1.32] sm:scale-100 mix-blend-lighten"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                }}
              >
                <source
                  src="/videos/suit-combine-slow.mp4?v=1080p"
                  type="video/mp4"
                />
              </video>
            </div>
          </motion.div>

          {/* ANIMATED ROYAL GOLD TOP TYPOGRAPHY */}
          {stage === "video" && (
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="pointer-events-none absolute top-7 sm:top-9 inset-x-0 z-30 flex flex-col items-center text-center px-5 space-y-1.5"
            >
              <motion.div
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, letterSpacing: "0.38em" }}
                transition={{ duration: 1.1, delay: 0.3 }}
                className="inline-flex items-center gap-2 text-[9px] sm:text-[11px] uppercase text-gold-300 font-semibold drop-shadow"
              >
                <Crown className="w-3.5 h-3.5 text-gold-300" />
                <span>{EVENT_CONFIG.tagline}</span>
                <Crown className="w-3.5 h-3.5 text-gold-300" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, delay: 0.45 }}
                className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-foil animate-shimmer-slow tracking-wider drop-shadow-[0_4px_22px_rgba(244,196,78,0.35)]"
              >
                {EVENT_CONFIG.brandName}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.9, delay: 0.65 }}
                className="text-[10px] sm:text-xs uppercase tracking-[0.34em] text-ivory-200/85"
              >
                &amp; Designers
              </motion.p>
            </motion.div>
          )}

          {/* ANIMATED BOTTOM CAPTION + FLOATING "OPEN INVITATION" PILL */}
          {stage === "video" && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="pointer-events-none absolute bottom-6 sm:bottom-9 inset-x-0 z-30 flex flex-col items-center text-center gap-3.5 px-5"
            >
              <AnimatePresence mode="wait">
                {progressPct < 52 ? (
                  <motion.div
                    key="caption-craft"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.55 }}
                    className="space-y-1"
                  >
                    <p className="inline-flex items-center gap-1.5 font-serif italic text-base sm:text-xl text-gold-100/95 drop-shadow">
                      <Sparkles className="w-3.5 h-3.5 text-gold-300" />
                      Bespoke Royal Craftsmanship
                      <Sparkles className="w-3.5 h-3.5 text-gold-300" />
                    </p>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-ivory-200/70">
                      New Luxury Showroom Unveiling
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="caption-date"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.55 }}
                    className="space-y-1"
                  >
                    <p className="font-display text-sm sm:text-lg font-bold text-gold-foil tracking-[0.2em] drop-shadow">
                      {EVENT_CONFIG.dateShort}
                    </p>
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-ivory-200/80">
                      {EVENT_CONFIG.addressLine1}, {EVENT_CONFIG.addressLine2}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black/75 backdrop-blur-md border border-gold-300/55 text-gold-200 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(244,196,78,0.3)]">
                <span>Tap to Open Invitation</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </motion.div>
          )}

          {/* SERIOUS HIGH-FASHION EDITORIAL LOADING VEIL */}
          {stage === "loading" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#08080a] px-6 text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="flex flex-col items-center space-y-6"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0b0c0e] border border-gold-300/45 p-2 shadow-[0_0_50px_rgba(244,196,78,0.28)] flex items-center justify-center">
                  <img
                    src="/images/logo.jpg"
                    alt="Priyantha Tailors"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>

                <div className="space-y-1.5">
                  <p className="font-display text-xl sm:text-2xl font-bold text-gold-foil tracking-[0.18em]">
                    {EVENT_CONFIG.brandName}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.42em] text-ivory-200/65">
                    Entering Luxury Showroom
                  </p>
                </div>

                <div className="w-52 sm:w-64 h-[1.5px] bg-gold-500/20 overflow-hidden rounded-full">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full bg-gold-gradient origin-center"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* HAIRLINE 24K GOLD VIDEO PROGRESS BAR */}
          {stage === "video" && (
            <div className="pointer-events-none absolute bottom-0 inset-x-0 z-30 h-[2px] bg-gold-500/15">
              <div
                className="h-full bg-gold-gradient transition-[width] duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

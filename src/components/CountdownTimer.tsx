"use client";

import React, { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.eventDateISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Mins", value: timeLeft?.minutes ?? 0 },
    { label: "Secs", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center justify-center gap-3.5 py-2 px-3">
      <span className="text-[10px] sm:text-xs uppercase tracking-[0.36em] font-semibold text-gold-300">
        Opening Starts In
      </span>

      <div className="w-full grid grid-cols-4 gap-2 sm:gap-4 items-center">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-xl bg-[#0b0c0e]/75 border border-gold-400/25 py-3 sm:py-4 px-2"
          >
            <span className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-gold-foil tabular-nums leading-none">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="mt-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] font-semibold text-ivory-200/75">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface LuxuryAudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Floating Sound On / Mute pill synced with the shared Grand Opening audio track.
 */
export default function LuxuryAudioToggle({
  isPlaying,
  onToggle,
}: LuxuryAudioToggleProps) {
  return (
    <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-[60]">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-label={
          isPlaying ? "Mute Grand Opening Sound" : "Play Grand Opening Sound"
        }
        title={isPlaying ? "Mute Sound" : "Play Grand Opening Sound"}
        className={`flex items-center gap-2.5 h-10 px-3.5 sm:px-4 rounded-full backdrop-blur-md border transition-all duration-300 shadow-gold text-[10px] uppercase tracking-[0.22em] font-semibold ${
          isPlaying
            ? "bg-gold-gradient text-[#08080a] border-gold-200"
            : "bg-[#0b0c0e]/85 text-gold-200 border-gold-300/45 hover:bg-gold-500/15"
        }`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
              <span className="w-[2px] h-2 bg-[#08080a] rounded-full animate-pulse" />
              <span className="w-[2px] h-3 bg-[#08080a] rounded-full animate-bounce" />
              <span className="w-[2px] h-1.5 bg-[#08080a] rounded-full animate-pulse" />
            </span>
            <span className="hidden sm:inline">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 shrink-0" />
            <span>Play Sound</span>
          </>
        )}
      </button>
    </div>
  );
}

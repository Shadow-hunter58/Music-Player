"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { Play, Pause, Volume2, Loader2 } from "lucide-react";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80";

export const HeroSection: React.FC = () => {
  const { currentTrack, isPlaying, isLoadingChart, togglePlay } = useAudio();

  if (!currentTrack) {
    return (
      <section className="relative rounded-3xl overflow-hidden glass-card p-6 md:p-10 flex items-center justify-center min-h-[240px] border border-white/10 my-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <Loader2 className="w-8 h-8 text-[#8b5cf6] animate-spin" />
          <p className="text-sm text-[#cbc3d7]">Loading trending music...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative rounded-3xl overflow-hidden glass-card p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(139,92,246,0.15)] border border-white/10 my-4">
      <div className="absolute inset-0 bg-[#8b5cf6]/10 blur-[100px] pointer-events-none -z-10" />

      {/* Album Cover */}
      <div className="w-48 h-48 md:w-60 md:h-60 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer border border-white/10 bg-[#080c17]">
        <img
          src={currentTrack.coverUrl || FALLBACK_COVER}
          onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_COVER; }}
          alt={currentTrack.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-[#8b5cf6]/40 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-[#8b5cf6]/60 hover:scale-105 transition-all shadow-xl"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white fill-white" />
            ) : (
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            )}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-grow w-full z-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full bg-[#222a3d]/80 backdrop-blur-sm border border-white/10 text-[11px] font-semibold text-[#d0bcff] flex items-center gap-1.5 uppercase tracking-widest">
            <Volume2 className="w-3.5 h-3.5 text-[#8b5cf6] animate-pulse" />
            <span>Now Playing</span>
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl text-white font-extrabold mb-2 tracking-tight truncate">
          {currentTrack.title}
        </h2>
        <p className="text-base md:text-lg text-[#cbc3d7] font-medium mb-6">
          {currentTrack.artist} • <span className="text-sm text-[#958ea0]">{currentTrack.album}</span>
        </p>

        {/* Visualizer */}
        <div className="flex items-end gap-1.5 h-14 mt-auto pt-2">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className={`visualizer-bar ${i > 8 ? "hidden sm:block" : ""}`}
              style={{
                animationDelay: `${(i % 5) * 0.15}s`,
                height: isPlaying ? `${Math.max(20, (i * 17) % 100)}%` : "20%",
                opacity: isPlaying ? 0.9 : 0.4,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

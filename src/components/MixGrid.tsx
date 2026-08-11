"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { Play, Loader2 } from "lucide-react";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80";

export const MixGrid: React.FC = () => {
  const { tracks, isLoadingChart, playTrack } = useAudio();

  // Build dynamic playlists from the actual loaded tracks
  const mixes = [
    { name: "Global Top Hits", subtitle: "Curated for you", startIdx: 0 },
    { name: "Pop Vibes", subtitle: "Upbeat & catchy", startIdx: 5 },
    { name: "Chill Lounge", subtitle: "Relax & unwind", startIdx: 10 },
    { name: "Late Night Drive", subtitle: "Dark synthwave", startIdx: 15 },
    { name: "Fresh Finds", subtitle: "New releases", startIdx: 2 },
  ];

  if (isLoadingChart && tracks.length === 0) {
    return (
      <section className="flex flex-col gap-5 my-6">
        <h3 className="font-display text-2xl text-white font-bold tracking-tight">Your Daily Mixes</h3>
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-8 h-8 text-[#8b5cf6] animate-spin" />
        </div>
      </section>
    );
  }

  if (tracks.length === 0) return null;

  return (
    <section className="flex flex-col gap-5 my-6">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="font-display text-2xl text-white font-bold tracking-tight">Your Daily Mixes</h3>
          <p className="text-xs text-[#cbc3d7] mt-0.5">Custom curated mixes from trending music</p>
        </div>
        <button className="text-xs font-semibold text-[#d0bcff] hover:text-white transition-colors uppercase tracking-wider">
          See All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {mixes.map((mix, i) => {
          const trackIdx = mix.startIdx % tracks.length;
          const mixTrack = tracks[trackIdx];
          const coverUrl = mixTrack?.coverUrl || FALLBACK_COVER;

          return (
            <div
              key={i}
              onClick={() => mixTrack && playTrack(mixTrack)}
              className="group flex flex-col gap-3 p-4 rounded-2xl bg-[#131b2e]/50 hover:bg-[#222a3d]/70 border border-white/5 hover:border-[#8b5cf6]/40 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(139,92,246,0.2)] transition-all duration-300 cursor-pointer backdrop-blur-md"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg border border-white/5 bg-[#080c17]">
                <img
                  src={coverUrl}
                  onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_COVER; }}
                  alt={mix.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#8b5cf6] text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-all duration-300">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm text-white font-semibold truncate group-hover:text-[#d0bcff] transition-colors">
                  {mix.name}
                </h4>
                <p className="text-xs text-[#cbc3d7] truncate mt-1 font-medium">{mix.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

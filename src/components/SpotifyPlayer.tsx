"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";

export const SpotifyPlayer: React.FC = () => {
  const { currentTrack } = useAudio();

  const query = currentTrack
    ? encodeURIComponent(`${currentTrack.title} ${currentTrack.artist}`)
    : "top hits";

  return (
    <div className="w-full max-w-xl mx-auto my-2 rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/40">
      <iframe
        src={`https://open.spotify.com/embed/track/${currentTrack?.id || "0VjIjW4GlUZAMYd2vXMi3b"}?utm_source=generator&theme=0`}
        width="100%"
        height="152"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-2xl"
      />
    </div>
  );
};

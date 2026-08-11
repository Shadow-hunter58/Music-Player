"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { Play, Heart, Music, Loader2 } from "lucide-react";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80";

interface TrackListProps {
  title?: string;
  filterFavorites?: boolean;
}

export const TrackList: React.FC<TrackListProps> = ({
  title = "Trending on MUSIQ",
  filterFavorites = false,
}) => {
  const {
    tracks,
    currentTrack,
    isPlaying,
    searchQuery,
    searchResults,
    isSearching,
    isLoadingChart,
    favorites,
    playTrack,
    togglePlay,
    toggleFavorite,
  } = useAudio();

  let tracksToDisplay = tracks;

  if (searchQuery.trim()) {
    tracksToDisplay = searchResults;
  } else if (filterFavorites) {
    tracksToDisplay = tracks.filter((t) => favorites.includes(t.id));
  }

  const displayTitle = searchQuery.trim()
    ? `Search: "${searchQuery}"`
    : title;

  const formatTime = (secs: number) => {
    if (!secs || isNaN(secs)) return "0:30";
    const mins = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${mins}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <section className="flex flex-col gap-4 my-6">
      <div className="flex justify-between items-center">
        <h3 className="font-display text-2xl text-white font-bold tracking-tight flex items-center gap-3">
          <span>{displayTitle}</span>
          {(isSearching || isLoadingChart) && (
            <Loader2 className="w-5 h-5 text-[#8b5cf6] animate-spin" />
          )}
        </h3>
        <span className="text-xs text-[#958ea0] font-medium">
          {tracksToDisplay.length} tracks
        </span>
      </div>

      {isSearching ? (
        <div className="p-12 text-center border border-white/5 rounded-2xl bg-[#131b2e]/30 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-[#8b5cf6] animate-spin mb-3" />
          <p className="text-sm font-semibold text-white">Searching music catalog...</p>
        </div>
      ) : isLoadingChart && tracksToDisplay.length === 0 ? (
        <div className="p-12 text-center border border-white/5 rounded-2xl bg-[#131b2e]/30 flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-[#8b5cf6] animate-spin mb-3" />
          <p className="text-sm font-semibold text-white">Loading real songs...</p>
        </div>
      ) : tracksToDisplay.length === 0 ? (
        <div className="p-12 text-center border border-white/5 rounded-2xl bg-[#131b2e]/30">
          <Music className="w-10 h-10 text-[#958ea0] mx-auto mb-3 opacity-60" />
          <p className="text-sm font-semibold text-white">No tracks found</p>
          <p className="text-xs text-[#958ea0] mt-1">Try searching for an artist or song title.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tracksToDisplay.map((track) => {
            const isCurrent = currentTrack?.id === track.id;
            const isFav = favorites.includes(track.id);

            return (
              <div
                key={track.id}
                onClick={() => (isCurrent ? togglePlay() : playTrack(track))}
                className={`group flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-300 cursor-pointer border backdrop-blur-sm ${
                  isCurrent
                    ? "bg-[#222a3d]/80 border-[#8b5cf6]/50 shadow-[0_4px_20px_rgba(139,92,246,0.15)]"
                    : "bg-[#131b2e]/40 hover:bg-[#222a3d]/60 border-white/5 hover:border-[#8b5cf6]/30 hover:shadow-[0_4px_20px_rgba(139,92,246,0.1)]"
                }`}
              >
                {/* Artwork */}
                <div className="relative w-14 h-14 flex-shrink-0 rounded-xl overflow-hidden shadow-md border border-white/5 bg-[#080c17]">
                  <img
                    src={track.coverUrl || FALLBACK_COVER}
                    onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_COVER; }}
                    alt={track.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                    isCurrent && isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}>
                    {isCurrent && isPlaying ? (
                      <div className="flex items-end gap-0.5 h-4">
                        <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "60%", animationDelay: "0s" }} />
                        <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "100%", animationDelay: "0.15s" }} />
                        <div className="w-1 bg-white rounded-full animate-pulse" style={{ height: "40%", animationDelay: "0.3s" }} />
                      </div>
                    ) : (
                      <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                    )}
                  </div>
                </div>

                {/* Track Info */}
                <div className="flex-grow min-w-0">
                  <h4 className={`text-sm font-semibold truncate transition-colors ${
                    isCurrent ? "text-[#d0bcff]" : "text-white group-hover:text-[#d0bcff]"
                  }`}>
                    {track.title}
                  </h4>
                  <p className="text-xs text-[#cbc3d7] truncate mt-0.5">
                    {track.artist} {track.album ? `• ${track.album}` : ""}
                  </p>
                </div>

                {/* Duration */}
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <span className="text-xs font-mono text-[#cbc3d7]">
                    {formatTime(track.duration)}
                  </span>
                </div>

                {/* Spotify Link */}
                {track.spotifyUrl && (
                  <a
                    href={track.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full text-[#1DB954] hover:bg-[#1DB954]/10 transition-colors flex-shrink-0"
                    title="Open in Spotify"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.42-1.2-.42-.18-.6.18-1.2.78-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                )}

                {/* Favorite */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(track.id); }}
                  className="p-2.5 rounded-full border border-white/10 text-[#958ea0] hover:text-[#8b5cf6] hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/10 transition-all active:scale-95 ml-1"
                >
                  <Heart className={`w-4 h-4 ${isFav ? "fill-[#8b5cf6] text-[#8b5cf6]" : ""}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

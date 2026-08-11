"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Heart, 
  Volume2, 
  VolumeX, 
  Maximize2,
} from "lucide-react";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80";

export const PlayerBar: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    isRepeat,
    favorites,
    togglePlay,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
    playNext,
    playPrev,
    toggleFavorite,
    setIsNowPlayingOpen,
  } = useAudio();

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const trackTitle = currentTrack?.title || "No Track Selected";
  const trackArtist = currentTrack?.artist || "MUSIQ";
  const coverUrl = currentTrack?.coverUrl || FALLBACK_COVER;
  const isFav = currentTrack ? favorites.includes(currentTrack.id) : false;
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const spotifyUrl = currentTrack?.spotifyUrl || `https://open.spotify.com/search/${encodeURIComponent(trackTitle + " " + trackArtist)}`;

  return (
    <div className="fixed bottom-0 left-0 md:left-64 right-0 z-40 bg-[#151c2e]/95 backdrop-blur-2xl border-t border-white/10 px-4 md:px-8 py-3 flex flex-col gap-2 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
      {/* Progress Bar */}
      <div className="w-full flex items-center gap-3">
        <span className="text-[11px] font-medium text-[#958ea0] w-9 text-right font-mono">
          {formatTime(currentTime)}
        </span>
        <div className="relative flex-1 flex items-center group cursor-pointer h-3">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => seek(parseFloat(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
          />
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
            <div className="h-full bg-gradient-to-r from-[#6d3bd7] to-[#d0bcff] transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
          <div
            className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.9)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-1/2"
            style={{ left: `${progressPercent}%` }}
          />
        </div>
        <span className="text-[11px] font-medium text-[#958ea0] w-9 font-mono">
          {formatTime(duration)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-3 min-w-[180px] max-w-[300px] flex-1">
          <div
            onClick={() => setIsNowPlayingOpen(true)}
            className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 group cursor-pointer shadow-md border border-white/10 bg-[#080c17]"
          >
            <img
              src={coverUrl}
              onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_COVER; }}
              alt={trackTitle}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <h4
              onClick={() => setIsNowPlayingOpen(true)}
              className="text-xs font-semibold text-white truncate cursor-pointer hover:text-[#d0bcff] transition-colors"
            >
              {trackTitle}
            </h4>
            <p className="text-[11px] text-[#cbc3d7] truncate">{trackArtist}</p>
          </div>
          {currentTrack && (
            <button
              onClick={() => toggleFavorite(currentTrack.id)}
              className="p-1.5 rounded-full text-[#958ea0] hover:text-[#8b5cf6] transition-colors active:scale-95 flex-shrink-0"
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-[#8b5cf6] text-[#8b5cf6]" : ""}`} />
            </button>
          )}
          {/* Spotify Link */}
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-[#1DB954] hover:bg-[#1DB954]/10 transition-colors flex-shrink-0"
            title="Open in Spotify"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.42-1.2-.42-.18-.6.18-1.2.78-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
          </a>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 md:gap-5 flex-shrink-0">
          <button onClick={toggleShuffle} className={`p-2 rounded-full transition-colors active:scale-95 ${isShuffle ? "text-[#d0bcff] bg-white/10" : "text-[#958ea0] hover:text-white"}`}>
            <Shuffle className="w-4 h-4" />
          </button>
          <button onClick={playPrev} className="p-2 rounded-full text-[#dae2fd] hover:text-[#d0bcff] transition-colors active:scale-95">
            <SkipBack className="w-5 h-5" />
          </button>
          <button onClick={togglePlay} className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#6d3bd7] to-[#8b5cf6] text-white flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-105 active:scale-95 transition-all">
            {isPlaying ? <Pause className="w-5 h-5 fill-white text-white" /> : <Play className="w-5 h-5 fill-white text-white ml-0.5" />}
          </button>
          <button onClick={playNext} className="p-2 rounded-full text-[#dae2fd] hover:text-[#d0bcff] transition-colors active:scale-95">
            <SkipForward className="w-5 h-5" />
          </button>
          <button onClick={toggleRepeat} className={`p-2 rounded-full transition-colors active:scale-95 ${isRepeat ? "text-[#d0bcff] bg-white/10" : "text-[#958ea0] hover:text-white"}`}>
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-end gap-3 min-w-[140px] flex-1">
          <div className="hidden sm:flex items-center gap-2">
            <button onClick={toggleMute} className="text-[#958ea0] hover:text-white transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input type="range" min={0} max={1} step={0.01} value={isMuted ? 0 : volume} onChange={(e) => changeVolume(parseFloat(e.target.value))} className="w-16 md:w-20 accent-[#8b5cf6] h-1 bg-white/20 rounded-lg cursor-pointer" />
          </div>
          <button onClick={() => setIsNowPlayingOpen(true)} className="p-2 rounded-full text-[#958ea0] hover:text-[#d0bcff] hover:bg-white/5 transition-all active:scale-95">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { 
  ChevronDown, 
  Radio, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Heart, 
  Volume2, 
  VolumeX 
} from "lucide-react";

const FALLBACK_COVER = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80";

export const NowPlayingModal: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    isRepeat,
    isNowPlayingOpen,
    favorites,
    setIsNowPlayingOpen,
    togglePlay,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
    playNext,
    playPrev,
    toggleFavorite,
  } = useAudio();

  if (!isNowPlayingOpen || !currentTrack) return null;

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const isFav = favorites.includes(currentTrack.id);
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const coverUrl = currentTrack.coverUrl || FALLBACK_COVER;
  const spotifyUrl = currentTrack.spotifyUrl || `https://open.spotify.com/search/${encodeURIComponent(currentTrack.title + " " + currentTrack.artist)}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#080c17] text-[#dae2fd] overflow-hidden flex flex-col justify-between">
      {/* Blurred Background Art */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center filter blur-3xl scale-125 opacity-40 transition-all duration-1000"
          style={{ backgroundImage: `url('${coverUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c17] via-[#080c17]/80 to-transparent" />
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex justify-between items-center h-20 px-6 md:px-12 w-full">
        <button
          onClick={() => setIsNowPlayingOpen(false)}
          className="text-[#cbc3d7] hover:text-[#d0bcff] transition-all p-2 rounded-full hover:bg-white/5 active:scale-95"
        >
          <ChevronDown className="w-8 h-8" />
        </button>

        <div className="flex items-center gap-2 text-[#958ea0] text-xs font-semibold uppercase tracking-widest">
          <Radio className="w-4 h-4 text-[#8b5cf6] animate-pulse" />
          <span>Playing from MUSIQ</span>
        </div>

        <a
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1DB954]/20 border border-[#1DB954]/40 text-[#1DB954] hover:bg-[#1DB954]/30 text-xs font-semibold transition-all active:scale-95"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-1.2-.42-1.2-.42-.18-.6.18-1.2.78-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span>Spotify</span>
        </a>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 max-w-4xl mx-auto w-full overflow-hidden my-auto">
        {/* Artwork */}
        <div className="w-full max-w-[420px] aspect-square relative mb-8">
          <img
            src={coverUrl}
            onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_COVER; }}
            alt={currentTrack.title}
            className={`w-full h-full object-cover rounded-2xl artwork-shadow transition-transform duration-700 ${isPlaying ? "playing-artwork" : ""}`}
          />
          <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        </div>

        {/* Track Info */}
        <div className="w-full max-w-[420px] flex items-end justify-between mb-4">
          <div className="flex flex-col min-w-0 pr-4">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-1 truncate">
              {currentTrack.title}
            </h1>
            <h2 className="text-lg text-[#cbc3d7] font-medium truncate">
              {currentTrack.artist} • <span className="text-xs text-[#958ea0]">{currentTrack.album}</span>
            </h2>
          </div>
          {isPlaying && (
            <div className="flex items-end gap-1 h-8 w-16 opacity-90 mb-1 flex-shrink-0">
              <div className="waveform-bar" style={{ animationDelay: "0.1s", height: "40%" }} />
              <div className="waveform-bar" style={{ animationDelay: "0.3s", height: "80%" }} />
              <div className="waveform-bar" style={{ animationDelay: "0.5s", height: "60%" }} />
              <div className="waveform-bar" style={{ animationDelay: "0.2s", height: "100%" }} />
              <div className="waveform-bar" style={{ animationDelay: "0.4s", height: "50%" }} />
              <div className="waveform-bar" style={{ animationDelay: "0.6s", height: "70%" }} />
            </div>
          )}
        </div>
      </main>

      {/* Bottom Controls */}
      <div className="relative z-10 bg-[#151c2e]/90 backdrop-blur-2xl border-t border-white/10 py-6 px-6 md:px-12 flex flex-col items-center shadow-2xl">
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-5">
          {/* Seeker */}
          <div className="w-full flex items-center gap-4">
            <span className="text-xs font-mono text-[#958ea0] w-12 text-right">{formatTime(currentTime)}</span>
            <div className="relative flex-1 flex items-center group cursor-pointer h-4">
              <input type="range" min={0} max={duration || 100} value={currentTime} onChange={(e) => seek(parseFloat(e.target.value))} className="absolute inset-0 w-full opacity-0 cursor-pointer z-10" />
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                <div className="h-full bg-[#d0bcff] transition-all" style={{ width: `${progressPercent}%` }} />
              </div>
              <div className="absolute w-3.5 h-3.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.9)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-1/2" style={{ left: `${progressPercent}%` }} />
            </div>
            <span className="text-xs font-mono text-[#958ea0] w-12">{formatTime(duration)}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-4 items-center">
              <button onClick={toggleShuffle} className={`p-2.5 rounded-full transition-colors active:scale-95 ${isShuffle ? "text-[#d0bcff] bg-white/10" : "text-[#958ea0] hover:text-white"}`}>
                <Shuffle className="w-5 h-5" />
              </button>
              <button onClick={() => toggleFavorite(currentTrack.id)} className="p-2.5 rounded-full text-[#958ea0] hover:text-[#8b5cf6] transition-colors active:scale-95">
                <Heart className={`w-5 h-5 ${isFav ? "fill-[#8b5cf6] text-[#8b5cf6]" : ""}`} />
              </button>
            </div>

            <div className="flex gap-6 items-center">
              <button onClick={playPrev} className="text-white hover:text-[#d0bcff] transition-colors active:scale-95">
                <SkipBack className="w-8 h-8" />
              </button>
              <button onClick={togglePlay} className="w-16 h-16 rounded-full bg-[#d0bcff] text-[#3c0091] flex items-center justify-center hover:scale-105 transition-all shadow-[0_0_30px_rgba(208,188,255,0.4)] active:scale-95">
                {isPlaying ? <Pause className="w-8 h-8 fill-[#3c0091]" /> : <Play className="w-8 h-8 fill-[#3c0091] ml-1" />}
              </button>
              <button onClick={playNext} className="text-white hover:text-[#d0bcff] transition-colors active:scale-95">
                <SkipForward className="w-8 h-8" />
              </button>
            </div>

            <div className="flex gap-4 items-center">
              <div className="hidden sm:flex items-center gap-2">
                <button onClick={toggleMute} className="text-[#958ea0] hover:text-white">
                  {isMuted || volume === 0 ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <input type="range" min={0} max={1} step={0.01} value={isMuted ? 0 : volume} onChange={(e) => changeVolume(parseFloat(e.target.value))} className="w-20 accent-[#8b5cf6] h-1.5 bg-white/20 rounded-lg cursor-pointer" />
              </div>
              <button onClick={toggleRepeat} className={`p-2.5 rounded-full transition-colors active:scale-95 ${isRepeat ? "text-[#d0bcff] bg-white/10" : "text-[#958ea0] hover:text-white"}`}>
                <Repeat className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

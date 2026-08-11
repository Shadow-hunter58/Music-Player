"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { HeroSection } from "@/components/HeroSection";
import { MixGrid } from "@/components/MixGrid";
import { TrackList } from "@/components/TrackList";

import { 
  Sparkles, 
  Compass, 
  Library, 
  History, 
  Heart, 
  Sliders, 
  ShieldCheck, 
  Headphones, 
  Zap,
  Volume2
} from "lucide-react";

export const MainContent: React.FC = () => {
  const { activeTab, searchQuery, favorites } = useAudio();

  const renderTabContent = () => {
    switch (activeTab) {
      case "discover":
        return (
          <div className="flex flex-col gap-8 animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">Explore Genres & Vibes</h2>
              <p className="text-sm text-[#cbc3d7]">Find your mood through curated categories</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { title: "Synthwave", color: "from-purple-600 to-indigo-800", count: "128 tracks" },
                { title: "Cyberpunk", color: "from-blue-600 to-violet-900", count: "95 tracks" },
                { title: "Ambient Lofi", color: "from-[#8b5cf6] to-pink-700", count: "210 tracks" },
                { title: "Future Bass", color: "from-cyan-600 to-blue-800", count: "84 tracks" },
                { title: "Chillhop", color: "from-emerald-600 to-teal-800", count: "140 tracks" },
                { title: "Electro Pop", color: "from-fuchsia-600 to-purple-800", count: "112 tracks" },
              ].map((g, idx) => (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${g.color} shadow-lg cursor-pointer hover:scale-[1.03] transition-all duration-300 border border-white/10 group`}
                >
                  <div className="absolute right-[-10px] bottom-[-10px] opacity-20 group-hover:scale-110 transition-transform">
                    <Compass className="w-24 h-24 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white relative z-10">{g.title}</h3>
                  <p className="text-xs text-white/80 mt-1 relative z-10">{g.count}</p>
                </div>
              ))}
            </div>

            <TrackList title="Top Charts This Week" />
          </div>
        );

      case "library":
        return (
          <div className="flex flex-col gap-8 animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">Your Personal Library</h2>
              <p className="text-sm text-[#cbc3d7]">Your playlists, saved albums, and custom audio collections</p>
            </div>

            <MixGrid />
            <TrackList title="Saved Tracks" />
          </div>
        );

      case "recently_played":
        return (
          <div className="flex flex-col gap-8 animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">Recently Played</h2>
              <p className="text-sm text-[#cbc3d7]">Track history from your recent sessions</p>
            </div>

            <TrackList title="Listening History" />
          </div>
        );

      case "favorites":
        return (
          <div className="flex flex-col gap-8 animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <span>Favorite Tracks</span>
                <Heart className="w-6 h-6 text-[#8b5cf6] fill-[#8b5cf6]" />
              </h2>
              <p className="text-sm text-[#cbc3d7]">Tracks you have liked across MUSIQ</p>
            </div>

            <TrackList title="Liked Tracks" filterFavorites={true} />
          </div>
        );

      case "settings":
        return (
          <div className="flex flex-col gap-8 max-w-3xl animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">Audio & Interface Settings</h2>
              <p className="text-sm text-[#cbc3d7]">Customize your sound quality and visual experience</p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="p-6 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Headphones className="w-6 h-6 text-[#8b5cf6]" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Audio Streaming Quality</h4>
                    <p className="text-xs text-[#958ea0]">Lossless Hi-Res FLAC (320kbps)</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#8b5cf6]/20 border border-[#8b5cf6]/40 text-xs text-[#d0bcff] font-semibold">
                  Hi-Fi Active
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Zap className="w-6 h-6 text-[#8b5cf6]" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Dynamic Audio Equalizer</h4>
                    <p className="text-xs text-[#958ea0]">Auto-enhance bass and spatial synth frequencies</p>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="accent-[#8b5cf6] w-5 h-5 cursor-pointer" />
              </div>

              <div className="p-6 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Sliders className="w-6 h-6 text-[#8b5cf6]" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Glassmorphic Cinematic Theme</h4>
                    <p className="text-xs text-[#958ea0]">Deep slate `#0b1326` with neon glows</p>
                  </div>
                </div>
                <span className="text-xs text-[#d0bcff] font-medium">Default Theme</span>
              </div>
            </div>
          </div>
        );

      case "support":
        return (
          <div className="flex flex-col gap-8 max-w-3xl animate-in fade-in duration-300">
            <div>
              <h2 className="font-display text-3xl font-bold text-white mb-2">Help & Keyboard Shortcuts</h2>
              <p className="text-sm text-[#cbc3d7]">Controls and tips for getting the most out of MUSIQ</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <span className="text-sm text-white font-medium">Play / Pause</span>
                <kbd className="px-2.5 py-1 rounded bg-[#0b1326] border border-white/10 text-xs text-[#d0bcff] font-mono">Space</kbd>
              </div>
              <div className="p-5 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <span className="text-sm text-white font-medium">Next Track</span>
                <kbd className="px-2.5 py-1 rounded bg-[#0b1326] border border-white/10 text-xs text-[#d0bcff] font-mono">Shift + N</kbd>
              </div>
              <div className="p-5 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <span className="text-sm text-white font-medium">Previous Track</span>
                <kbd className="px-2.5 py-1 rounded bg-[#0b1326] border border-white/10 text-xs text-[#d0bcff] font-mono">Shift + P</kbd>
              </div>
              <div className="p-5 rounded-2xl bg-[#171f33]/80 border border-white/10 flex items-center justify-between">
                <span className="text-sm text-white font-medium">Fullscreen Player</span>
                <kbd className="px-2.5 py-1 rounded bg-[#0b1326] border border-white/10 text-xs text-[#d0bcff] font-mono">F</kbd>
              </div>
            </div>
          </div>
        );

      case "home":
      default:
        return (
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            {/* User Greeting */}
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-1">
                Good evening, Vishesh
              </h1>
              <p className="text-sm text-[#cbc3d7]">
                Here is your daily mix based on your recent listening.
              </p>
            </div>

            {/* Featured Hero Banner */}
            <HeroSection />

            {/* Daily Mixes Grid */}
            <MixGrid />

            {/* Trending Track List */}
            <TrackList />
          </div>
        );
    }
  };

  return (
    <div className="px-6 md:px-10 py-6 max-w-7xl mx-auto w-full">
      {renderTabContent()}
    </div>
  );
};

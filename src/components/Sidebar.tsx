"use client";

import React, { useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { 
  Home, 
  Compass, 
  Library, 
  History, 
  Heart, 
  Plus, 
  Settings, 
  HelpCircle,
  Music2,
  X
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useAudio();
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [createdPlaylists, setCreatedPlaylists] = useState<string[]>([]);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "library", label: "Library", icon: Library },
    { id: "recently_played", label: "Recently Played", icon: History },
    { id: "favorites", label: "Favorites", icon: Heart },
  ];

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      setCreatedPlaylists([...createdPlaylists, newPlaylistName.trim()]);
      setNewPlaylistName("");
      setIsPlaylistModalOpen(false);
    }
  };

  return (
    <>
      <nav className="hidden md:flex flex-col h-full py-6 px-6 w-64 fixed left-0 top-0 border-r border-white/10 shadow-2xl bg-[#171f33]/80 backdrop-blur-3xl z-40">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-10 pt-2 cursor-pointer" onClick={() => setActiveTab("home")}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6d3bd7] to-[#d0bcff] flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            <Music2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-display text-3xl font-bold tracking-tight text-[#d0bcff]">
            MUSIQ
          </span>
        </div>

        {/* Primary Nav */}
        <ul className="flex flex-col gap-2 flex-grow">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95 ${
                    isActive
                      ? "bg-[#6d3bd7]/30 text-[#d0bcff] font-semibold border-r-4 border-[#d0bcff] shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                      : "text-[#cbc3d7] hover:bg-white/5 hover:text-[#d0bcff]"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-[#d0bcff]" : "text-[#cbc3d7]"}`} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}

          {/* User Playlists */}
          {createdPlaylists.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-1 max-h-36 overflow-y-auto">
              <span className="text-xs font-semibold text-[#958ea0] uppercase tracking-wider px-4 mb-2">
                My Playlists
              </span>
              {createdPlaylists.map((playlist, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab("library")}
                  className="flex items-center gap-3 py-2 px-4 rounded-lg text-xs font-medium text-[#cbc3d7] hover:bg-white/5 hover:text-[#d0bcff] transition-colors truncate"
                >
                  <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
                  <span className="truncate">{playlist}</span>
                </button>
              ))}
            </div>
          )}

          <li className="mt-6">
            <button
              onClick={() => setIsPlaylistModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-[#6d3bd7] to-[#8b5cf6] text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(139,92,246,0.35)] active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create Playlist</span>
            </button>
          </li>
        </ul>

        {/* Footer Nav */}
        <div className="mt-auto pt-6 border-t border-white/5">
          <ul className="flex flex-col gap-1">
            <li>
              <button
                onClick={() => setActiveTab("settings")}
                className={`w-full flex items-center gap-4 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === "settings" ? "text-[#d0bcff] bg-white/5" : "text-[#cbc3d7] hover:bg-white/5 hover:text-[#d0bcff]"
                }`}
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab("support")}
                className={`w-full flex items-center gap-4 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === "support" ? "text-[#d0bcff] bg-white/5" : "text-[#cbc3d7] hover:bg-white/5 hover:text-[#d0bcff]"
                }`}
              >
                <HelpCircle className="w-5 h-5" />
                <span>Support</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Modal for Creating Playlist */}
      {isPlaylistModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#171f33] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl relative">
            <button
              onClick={() => setIsPlaylistModalOpen(false)}
              className="absolute top-4 right-4 text-[#cbc3d7] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-xl font-bold text-white mb-2">Create New Playlist</h3>
            <p className="text-sm text-[#cbc3d7] mb-6">Give your customized mix a name to save it to your library.</p>
            <form onSubmit={handleCreatePlaylist} className="flex flex-col gap-4">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Playlist Name..."
                autoFocus
                className="w-full bg-[#0b1326] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#958ea0] focus:outline-none focus:border-[#8b5cf6]"
              />
              <div className="flex justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setIsPlaylistModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-white/10 text-sm font-medium text-[#cbc3d7] hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#8b5cf6] text-white text-sm font-semibold hover:bg-[#6d3bd7] shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

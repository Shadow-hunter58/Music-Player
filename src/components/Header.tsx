"use client";

import React, { useState } from "react";
import { useAudio } from "@/context/AudioContext";
import { Search, Bell, User, Music2, Check, SlidersHorizontal } from "lucide-react";

export const Header: React.FC = () => {
  const { searchQuery, setSearchQuery, activeTab, setActiveTab } = useAudio();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    { id: 1, text: "The Midnight released a new single!", time: "2m ago" },
    { id: 2, text: "Your daily mix 'Synthesized Dreams' has been updated.", time: "1h ago" },
    { id: 3, text: "3 friends are listening to Cyberpunk tracks.", time: "3h ago" },
  ];

  return (
    <header className="sticky top-0 z-30 w-full bg-[#0b1326]/80 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-10 flex items-center justify-between gap-4">
      {/* Mobile Logo */}
      <div className="flex md:hidden items-center gap-3 cursor-pointer" onClick={() => setActiveTab("home")}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#6d3bd7] to-[#d0bcff] flex items-center justify-center">
          <Music2 className="w-5 h-5 text-white" />
        </div>
        <span className="font-display text-xl font-bold tracking-tight text-[#d0bcff]">MUSIQ</span>
      </div>

      {/* Search Input */}
      <div className="flex-1 max-w-md relative">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#958ea0] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tracks, artists, or genres..."
            className="w-full bg-[#131b2e] border border-white/10 rounded-full pl-10 pr-10 py-2 text-sm text-white placeholder-[#958ea0] focus:outline-none focus:border-[#8b5cf6] focus:ring-1 focus:ring-[#8b5cf6] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 text-xs text-[#958ea0] hover:text-white bg-white/10 rounded-full w-4 h-4 flex items-center justify-center"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2.5 rounded-full bg-[#131b2e] border border-white/5 text-[#dae2fd] hover:text-[#d0bcff] hover:border-white/20 transition-all relative active:scale-95"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8b5cf6] animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8b5cf6]" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-[#171f33] border border-white/10 rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                <span className="font-display font-semibold text-sm text-white">Notifications</span>
                <span className="text-xs text-[#8b5cf6] cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-xl bg-[#0b1326]/60 hover:bg-[#131b2e] transition-colors cursor-pointer border border-white/5">
                    <p className="text-xs text-white">{n.text}</p>
                    <span className="text-[10px] text-[#958ea0] mt-1 block">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-full bg-[#131b2e] border border-white/5 hover:border-white/20 transition-all active:scale-95"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#8b5cf6] to-[#d0bcff] flex items-center justify-center text-black font-bold text-xs shadow-md">
              V
            </div>
            <span className="hidden sm:inline text-xs font-semibold text-[#dae2fd]">Vishesh</span>
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 bg-[#171f33] border border-white/10 rounded-2xl p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-3 py-2 border-b border-white/5 mb-2">
                <p className="text-xs font-bold text-white">Vishesh</p>
                <p className="text-[11px] text-[#958ea0]">vishesh@pulse-audio.io</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#8b5cf6]/20 border border-[#8b5cf6]/40 text-[10px] text-[#d0bcff] font-semibold">
                  PRO MEMBER
                </span>
              </div>
              <ul className="flex flex-col gap-1 text-xs">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("settings");
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-[#cbc3d7] hover:bg-white/5 hover:text-white transition-colors"
                  >
                    Account Settings
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("favorites");
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-[#cbc3d7] hover:bg-white/5 hover:text-white transition-colors"
                  >
                    Favorite Tracks
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

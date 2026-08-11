"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { MainContent } from "@/components/MainContent";
import { PlayerBar } from "@/components/PlayerBar";
import { NowPlayingModal } from "@/components/NowPlayingModal";

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden cinematic-bg text-[#dae2fd] selection:bg-[#a078ff] selection:text-[#3c0091] relative">
      {/* Dynamic Background Gradient Beam & Tech Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Tech Grid Dots Overlay */}
        <div className="absolute inset-0 bg-grid-dots opacity-40" />

        {/* Angular Diagonal Gradient Beam */}
        <div className="diagonal-beam opacity-70" />

        {/* Ambient Corner Radial Glows */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -left-32 w-[30rem] h-[30rem] bg-emerald-500/12 rounded-full blur-[140px]" />
        <div className="absolute -bottom-32 right-1/4 w-[32rem] h-[32rem] bg-purple-600/15 rounded-full blur-[140px]" />

        {/* Geometric Diamond Line Accents */}
        <div className="hidden lg:block absolute top-16 right-16 w-32 h-32 border border-white/10 rotate-45 pointer-events-none opacity-30" />
        <div className="hidden lg:block absolute bottom-36 left-80 w-24 h-24 border border-emerald-500/20 rotate-45 pointer-events-none opacity-40" />
      </div>

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64 h-full relative z-10 overflow-hidden">
        {/* Header Bar */}
        <Header />

        {/* Scrollable Main View */}
        <main className="flex-1 overflow-y-auto pb-32">
          <MainContent />
        </main>

        {/* Persistent Audio Player Bar */}
        <PlayerBar />
      </div>

      {/* Fullscreen Now Playing View Modal */}
      <NowPlayingModal />
    </div>
  );
}

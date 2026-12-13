import React from "react";
import { Navbar } from "@/components/nav/Navbar";
import { Preloader } from "@/components/preloader/Preloader";
import { ClickSpark } from "@/components/effects/ClickSpark";

interface HatchPerimeterProps {
  children: React.ReactNode;
  showPreloader?: boolean;
}

export function HatchPerimeter({ children, showPreloader = true }: HatchPerimeterProps) {
  return (
    <div className="relative min-h-screen w-full max-w-full flex flex-col bg-theme-page text-theme-primary overflow-x-hidden selection:bg-[var(--selection-bg)] selection:text-[var(--selection-text)]">
      {/* Tactile Micro-Point UI Click Sparks & Haptic Sound */}
      <ClickSpark />

      {/* High-Performance Marketing Preloader (Conditionally rendered) */}
      {showPreloader && <Preloader />}

      {/* Subtle background grain (controlled opacity, clean white or matte dark) */}
      <div className="bg-grain-layer" />

      {/* Floating Dynamic Island Navbar */}
      <Navbar />

      {/* 1. Sleek Top Multi-Color Hatch Band */}
      <div
        className="w-full h-2.5 sm:h-3.5 md:h-4 border-b border-theme bg-theme-band shrink-0 relative z-10 animate-hatch-top theme-level-0"
        style={{ backgroundImage: "var(--hatch-gradient)" }}
      />

      {/* 2. Middle Section: Left Hatch Band + Full-Width Body + Right Hatch Band */}
      <div className="w-full flex-1 flex flex-row relative z-10 min-w-0">
        {/* Sleek Left Vertical Multi-Color Hatch Band */}
        <div
          className="relative w-2.5 sm:w-3.5 md:w-4 border-r border-theme bg-theme-band shrink-0 animate-hatch-left theme-level-0"
          style={{ backgroundImage: "var(--hatch-gradient)" }}
        />

        {/* Full-Width Centered Body Content strictly constrained */}
        <div className="flex-1 min-w-0 flex flex-col overflow-x-hidden">
          {children}
        </div>

        {/* Sleek Right Vertical Multi-Color Hatch Band */}
        <div
          className="relative w-2.5 sm:w-3.5 md:w-4 border-l border-theme bg-theme-band shrink-0 animate-hatch-right theme-level-0"
          style={{ backgroundImage: "var(--hatch-gradient)" }}
        />
      </div>

      {/* 3. Sleek Bottom Multi-Color Hatch Band */}
      <div
        className="w-full h-2.5 sm:h-3.5 md:h-4 border-t border-theme bg-theme-band shrink-0 relative z-10 animate-hatch-bottom theme-level-0"
        style={{ backgroundImage: "var(--hatch-gradient)" }}
      />
    </div>
  );
}

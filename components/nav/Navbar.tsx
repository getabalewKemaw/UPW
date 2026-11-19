"use client";

import { useEffect, useState } from "react";
import { NavBrand } from "./NavBrand";
import { NavLinks } from "./NavLinks";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SoundToggle } from "@/components/theme/SoundToggle";
import { sound } from "@/utils/sound";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);

      // Section tracker for synchronized active highlighting
      const sections = ["overview", "projects", "engineering", "experience"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            setActiveId(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3.5 sm:top-5 md:top-6 right-3.5 sm:right-6 md:right-8 z-50 flex flex-col items-end pointer-events-auto max-w-[calc(100vw-1.75rem)] sm:max-w-[calc(100vw-3rem)] animate-nav-entrance">
      {/* Animated Multi-Color Hatch Border */}
      <nav
        className={`hatch-animated-border flex items-center gap-2 sm:gap-3 lg:gap-3.5 px-3 sm:px-4.5 py-1.5 sm:py-2 rounded-full transition-all duration-300 max-w-full ${
          scrolled
            ? "shadow-[0_16px_48px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_52px_rgba(0,0,0,0.7)]"
            : "shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
        }`}
        aria-label="Main Navigation"
      >
        {/* Left Wing: Photo Avatar & GK Monogram */}
        <NavBrand />

        {/* Divider before desktop links */}
        <span className="w-px h-5 sm:h-6 bg-theme-muted/20 shrink-0 hidden xl:inline" />

        {/* Center: Gliding Spotlight Nav Links (Desktop - xl screen to fit comfortably) */}
        <div className="hidden xl:flex items-center">
          <NavLinks activeId={activeId} onSelect={(id) => setActiveId(id)} />
        </div>

        {/* Divider before controls */}
        <span className="w-px h-5 sm:h-6 bg-theme-muted/20 shrink-0" />

        {/* Theme Switcher (Lucide Sun/Moon with Circular Ripple) */}
        <div className="shrink-0">
          <ThemeToggle inline={true} />
        </div>

        {/* Audio Mute / Unmute Toggle */}
        <div className="shrink-0">
          <SoundToggle />
        </div>

        {/* Mobile / Tablet Hamburger Button (Visible on screens < xl where links wrap or crowd) */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setMobileOpen((prev) => !prev);
          }}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="xl:hidden relative w-9 h-9 sm:w-10 sm:h-10 flex flex-col items-center justify-center gap-1 sm:gap-1.5 rounded-full hover:bg-theme-btn-secondary-hover transition-colors cursor-pointer select-none shrink-0"
        >
          <span
            className={`w-4 sm:w-5 h-[2px] rounded-full transition-all duration-300 ease-out origin-center ${
              mobileOpen ? "rotate-45 translate-y-[7px] sm:translate-y-[8px]" : ""
            }`}
            style={{ backgroundColor: "var(--text-primary)" }}
          />
          <span
            className={`w-4 sm:w-5 h-[2px] rounded-full transition-all duration-200 ease-out ${
              mobileOpen ? "opacity-0 scale-75" : "opacity-100"
            }`}
            style={{ backgroundColor: "var(--text-primary)" }}
          />
          <span
            className={`w-4 sm:w-5 h-[2px] rounded-full transition-all duration-300 ease-out origin-center ${
              mobileOpen ? "-rotate-45 -translate-y-[7px] sm:-translate-y-[8px]" : ""
            }`}
            style={{ backgroundColor: "var(--text-primary)" }}
          />
        </button>
      </nav>

      {/* Floating Animated Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={mobileOpen}
        activeId={activeId}
        onSelect={(id) => setActiveId(id)}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}

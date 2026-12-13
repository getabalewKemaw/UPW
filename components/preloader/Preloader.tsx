"use client";

import { useEffect, useState, useCallback, useRef, useSyncExternalStore } from "react";
import { sound } from "@/utils/sound";

const emptySubscribe = () => () => {};

function getCanShowPreloader(): boolean {
  try {
    if (
      sessionStorage.getItem("gk_preloader_seen") === "true" ||
      window.location.pathname !== "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return false;
    }
  } catch {
    // storage unavailable
  }
  return true;
}

interface PreloaderProps {
  onComplete?: () => void;
}

const PHASES = [
  {
    step: "01",
    tagline: "INTRODUCING",
    headline: "GETABALEW KEMAW",
    telemetry: "FULL-STACK SOFTWARE ENGINEER",
  },
  {
    step: "02",
    tagline: "CORE DISCIPLINES",
    headline: "WEB · BACKEND · QA · DEVOPS · AI",
    telemetry: "DESIGN · BUILD · TEST · DEPLOY",
  },
  {
    step: "03",
    tagline: "PORTFOLIO INITIALIZED",
    headline: "GK",
    subtext: "GETABALEW KEMAW",
    telemetry: "REVEALING WORKSPACE",
  },
];

export function Preloader({ onComplete }: PreloaderProps) {
  const canShowOnMount = useSyncExternalStore(
    emptySubscribe,
    getCanShowPreloader,
    () => false
  );
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const dismiss = useCallback(() => {
    sound.playClick();
    setIsExiting(true);
    setTimeout(() => {
      setIsFinished(true);
      try {
        sessionStorage.setItem("gk_preloader_seen", "true");
      } catch {
        // storage unavailable
      }
      onComplete?.();
    }, 450);
  }, [onComplete]);

  useEffect(() => {
    if (!canShowOnMount || isFinished) return;

    // GPU-composited progress animation via rAF + refs (zero React re-renders)
    const startTime = performance.now();
    const duration = 2400;
    let rafId = 0;
    let lastPct = -1;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - startTime) / duration);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      const pct = Math.round(ratio * 100);
      if (pct !== lastPct && progressTextRef.current) {
        lastPct = pct;
        progressTextRef.current.textContent = `${pct < 10 ? `0${pct}` : pct}%`;
      }
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    // 800ms per phase (2.4 seconds total duration)
    const t1 = setTimeout(() => setPhaseIndex(1), 800);
    const t2 = setTimeout(() => setPhaseIndex(2), 1600);
    const tExit = setTimeout(() => dismiss(), 2400);

    // Keyboard dismissal on Escape
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(tExit);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [canShowOnMount, isFinished, dismiss]);

  if (!canShowOnMount || isFinished) return null;

  const current = PHASES[phaseIndex];

  return (
    <aside
      onClick={dismiss}
      aria-label="Portfolio Introduction and Preloader"
      className={`fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16 bg-theme-page text-theme-primary font-sans cursor-pointer select-none overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isExiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Subtle Grain Overlay for Tactile Agency Feel */}
      <div className="bg-grain-layer" />

      {/* Top Multi-Color Hatch Accent Perimeter Band */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5 sm:h-2 animate-hatch-top z-10"
        style={{ backgroundImage: "var(--hatch-gradient)" }}
      />

      {/* Bottom Multi-Color Hatch Accent Perimeter Band */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1.5 sm:h-2 animate-hatch-bottom z-10"
        style={{ backgroundImage: "var(--hatch-gradient)" }}
      />

      {/* Header Bar: Status Telemetry & Clean Text Skip Button */}
      <div className="relative z-10 w-full flex items-center justify-between text-[11px] sm:text-xs md:text-sm font-sans text-theme-muted tracking-wider uppercase">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-dot)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[var(--accent-dot-strong)]" />
          </span>
          <span className="font-medium text-theme-primary truncate max-w-[200px] sm:max-w-none">
            GK // BOOT [{current.step}/03]
          </span>
        </div>

        {/* Clean Text Skip Button with comfortable touch target */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
          className="text-theme-muted hover:text-theme-primary transition-colors text-xs sm:text-sm font-sans font-medium uppercase tracking-widest cursor-pointer hover:underline underline-offset-4 py-2 px-1 shrink-0"
        >
          Skip ✕
        </button>
      </div>

      {/* Center Stage: Kinetic Masked Typography in Pure Lexend */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto py-4 sm:py-8 text-center font-sans w-full max-w-full px-2">
        {/* Pure Editorial Tagline */}
        <div className="overflow-hidden mb-2 sm:mb-4">
          <p
            key={current.tagline}
            className="animate-in fade-in slide-in-from-bottom-2 duration-300 text-[10px] sm:text-xs md:text-sm font-sans font-medium tracking-[0.2em] sm:tracking-[0.25em] text-theme-muted uppercase"
          >
            {current.tagline}
          </p>
        </div>

        {/* Tall Dramatic Kinetic Headline in Lexend with responsive fluid sizing */}
        <div className="relative min-h-[90px] sm:min-h-[140px] md:min-h-[220px] flex items-center justify-center overflow-hidden w-full max-w-5xl font-sans">
          {phaseIndex === 2 ? (
            /* Phase 3: Giant Multi-Color Monogram with Pure Lexend Subtitle */
            <div className="flex flex-col items-center animate-in zoom-in-90 fade-in duration-500 ease-out font-sans w-full">
              <p className="text-6xl sm:text-8xl md:text-[12rem] lg:text-[15rem] font-black tracking-tighter hatch-text-band leading-none select-none drop-shadow-sm font-sans">
                GK
              </p>
              <div className="mt-2 sm:mt-4 md:mt-5 flex items-center gap-2 sm:gap-3 font-sans text-xs sm:text-base md:text-xl lg:text-2xl font-bold tracking-[0.15em] sm:tracking-[0.25em] text-theme-primary uppercase">
                <span className="w-3 sm:w-6 md:w-8 h-px bg-theme-primary/40 shrink-0" />
                <span className="truncate">{current.subtext}</span>
                <span className="w-3 sm:w-6 md:w-8 h-px bg-theme-primary/40 shrink-0" />
              </div>
            </div>
          ) : (
            /* Phases 1 & 2: Tall Display Typography in Pure Lexend */
            <div className="overflow-hidden w-full font-sans px-2">
              <p
                key={current.headline}
                className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter uppercase leading-[1.05] sm:leading-[0.95] text-theme-primary animate-in slide-in-from-bottom-12 fade-in duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none font-sans break-words"
              >
                {current.headline}
              </p>
            </div>
          )}
        </div>

        {/* Clean Editorial Telemetry Readout in Pure Lexend */}
        <div className="overflow-hidden mt-3 sm:mt-6 min-h-[1.5rem] flex items-center justify-center">
          <p
            key={current.telemetry}
            className="animate-in fade-in slide-in-from-bottom-2 duration-300 text-[11px] sm:text-xs md:text-sm font-sans font-normal text-theme-muted/80 tracking-wide"
          >
            {current.telemetry}
          </p>
        </div>
      </div>

      {/* Bottom Dock: Multi-Color Flowing Progress Engine */}
      <div className="relative z-10 w-full flex flex-col gap-3 max-w-5xl mx-auto font-sans">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-sans text-theme-muted">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-dot-strong)] animate-pulse" />
            <span className="tracking-widest uppercase font-medium">
              REVEALING PORTFOLIO
            </span>
          </div>
          <span
            ref={progressTextRef}
            className="font-bold text-theme-primary tabular-nums text-sm sm:text-base font-sans"
          >
            00%
          </span>
        </div>

        {/* High-Precision Progress Bar (GPU-composited scaleX) */}
        <div className="w-full h-1.5 sm:h-2 rounded-full bg-theme-btn-secondary-hover overflow-hidden relative border border-theme/40 shadow-inner">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full relative"
            style={{
              transform: "scaleX(0)",
              backgroundImage: "var(--hatch-text-gradient)",
              backgroundSize: "50px 50px",
              willChange: "transform",
            }}
          >
            {/* Glowing leading-edge spark */}
            <span className="absolute right-0 top-0 bottom-0 w-3 bg-white/70 blur-[2px] rounded-full" />
          </div>
        </div>
      </div>
    </aside>
  );
}

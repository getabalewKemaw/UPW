"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/nav-data";
import { sound } from "@/utils/sound";

interface NavLinksProps {
  activeId?: string;
  onSelect?: (id: string) => void;
}

export function NavLinks({ activeId: propActiveId, onSelect }: NavLinksProps) {
  const pathname = usePathname();
  const isAboutPage = pathname === "/about";
  const isServicesPage = pathname === "/services" || pathname === "/service";
  const isEngineeringPage = pathname === "/engineering";
  const isSubPage = isAboutPage || isServicesPage || isEngineeringPage;

  const [internalActiveId, setInternalActiveId] = useState<string>(
    isAboutPage ? "about" : isServicesPage ? "services" : isEngineeringPage ? "engineering" : "overview"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pillRect, setPillRect] = useState<{ left: number; width: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const activeId = isAboutPage
    ? "about"
    : isServicesPage
    ? "services"
    : isEngineeringPage
    ? "engineering"
    : (propActiveId ?? internalActiveId);

  const updatePill = useCallback(() => {
    const targetId = hoveredId || activeId;
    const linkEl = linkRefs.current[targetId];
    const containerEl = containerRef.current;

    if (!linkEl || !containerEl || containerEl.offsetWidth === 0) return;

    const linkRect = linkEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();
    setPillRect({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
    });
  }, [hoveredId, activeId]);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      updatePill();
      raf2 = requestAnimationFrame(updatePill);
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [updatePill]);

  // Window resize observer to keep pill aligned
  useEffect(() => {
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill]);

  // Scroll-spy to automatically track active section on scroll (home page only)
  useEffect(() => {
    if (isSubPage) return;
    if (propActiveId) return; // parent controlled
    const sections = ["overview", "projects", "engineering", "experience", "contact"];
    const handleScroll = () => {
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            setInternalActiveId(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [propActiveId, isSubPage]);

  const handleLinkClick = (e: React.MouseEvent, id: string, href?: string) => {
    try {
      sessionStorage.setItem("gk_preloader_seen", "true");
    } catch {}
    sound.playClick();
    setInternalActiveId(id);
    onSelect?.(id);

    if (href && href.startsWith("#") && !isSubPage) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseLeave={() => setHoveredId(null)}
      className="relative flex items-center p-1 rounded-full select-none gap-0.5 sm:gap-1"
    >
      {/* Gliding Spotlight Magnetic Pill with Visible Theme Styling */}
      {pillRect && (
        <span
          className="absolute top-1 bottom-1 rounded-full nav-gliding-pill pointer-events-none transition-all duration-300 ease-out z-0"
          style={{
            left: `${pillRect.left}px`,
            width: `${pillRect.width}px`,
          }}
        />
      )}

      {/* Nav Link Items with Prominent Typography and Hover Micro-Animation */}
      {NAV_ITEMS.map((item) => {
        const isActive = activeId === item.id;
        const isHovered = hoveredId === item.id;
        const className = `relative z-10 px-3 lg:px-3.5 py-1.5 text-xs sm:text-sm font-medium tracking-tight transition-all duration-200 rounded-full whitespace-nowrap flex items-center gap-1.5 cursor-pointer active:scale-95 ${
          isActive
            ? "text-theme-primary font-semibold"
            : isHovered
            ? "text-theme-primary"
            : "text-theme-muted hover:text-theme-primary"
        }`;

        const innerContent = (
          <>
            <span className="transition-transform duration-200 hover:scale-105">
              {item.label}
            </span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-dot)] shrink-0 shadow-[0_0_6px_var(--accent-glow)]" />
            )}
          </>
        );

        // Internal route links (e.g. /about, /services)
        if (item.href.startsWith("/")) {
          return (
            <Link
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.id, item.href)}
              onMouseEnter={() => setHoveredId(item.id)}
              className={className}
            >
              {innerContent}
            </Link>
          );
        }

        const effectiveHref =
          isSubPage && item.href.startsWith("#") ? `/${item.href}` : item.href;

        if (isSubPage && item.href.startsWith("#")) {
          return (
            <Link
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={effectiveHref}
              onClick={(e) => handleLinkClick(e, item.id, effectiveHref)}
              onMouseEnter={() => setHoveredId(item.id)}
              className={className}
            >
              {innerContent}
            </Link>
          );
        }

        return (
          <a
            key={item.id}
            ref={(el) => {
              linkRefs.current[item.id] = el;
            }}
            href={effectiveHref}
            onClick={(e) => handleLinkClick(e, item.id, effectiveHref)}
            onMouseEnter={() => setHoveredId(item.id)}
            target={item.isExternal ? "_blank" : undefined}
            rel={item.isExternal ? "noopener noreferrer" : undefined}
            className={className}
          >
            {innerContent}
          </a>
        );
      })}
    </div>
  );
}

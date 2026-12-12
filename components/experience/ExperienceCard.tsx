"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { ExperienceItem } from "@/types/portfolio";
import { InteractiveMention } from "@/components/mentions/InteractiveMention";
import { sound } from "@/utils/sound";

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
}

function renderHighlightedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-theme-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function ExperienceCard({ item, index }: ExperienceCardProps) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const handleSkillClick = (skill: string) => {
    sound.playSelect();
    setActiveSkill(activeSkill === skill ? null : skill);
  };

  return (
    <article className="group py-8 sm:py-14 md:py-20 flex flex-col md:flex-row gap-6 sm:gap-10 md:gap-16 transition-colors">
      {/* ---------------- LEFT RAIL: Period, Company, Location (Fixed Column) ---------------- */}
      <div className="w-full md:w-[260px] lg:w-[320px] shrink-0 flex flex-col gap-2.5 sm:gap-3.5 text-left items-start">
        {/* Clean Period with Live Pulsing Beacon for Active Roles */}
        <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-[4px] text-xs sm:text-base font-mono bg-theme-chip text-theme-primary">
          {item.isCurrent ? (
            <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-dot)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-[var(--accent-dot-strong)]" />
            </span>
          ) : (
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-theme-muted/50" />
          )}
          <span className="font-medium">{item.period}</span>
        </div>

        {/* Company Name with Interactive Link if available */}
        <div className="flex flex-col gap-0.5 sm:gap-1 pt-1 text-left items-start w-full">
          {item.companyUrl ? (
            <div className="text-lg sm:text-xl md:text-2xl font-light text-theme-primary tracking-tight">
              <InteractiveMention
                label={item.company}
                href={item.companyUrl}
                urlText={item.companyUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                icon={<ExternalLink className="w-3.5 h-3.5 text-theme-primary" />}
              />
            </div>
          ) : (
            <span className="text-lg sm:text-xl md:text-2xl font-light text-theme-primary tracking-tight">
              {item.company}
            </span>
          )}

          {item.location && (
            <span className="text-xs sm:text-sm font-light text-theme-muted">
              {item.location}
            </span>
          )}
        </div>

        {/* Editorial Index Counter */}
        <span className="text-xs sm:text-sm font-mono tracking-widest text-theme-muted/40 hidden md:inline pt-1 uppercase">
          0{index + 1} / 04
        </span>
      </div>

      {/* ---------------- RIGHT RAIL: Role Title, Summary & Key Contributions ---------------- */}
      <div className="flex-1 flex flex-col gap-3.5 sm:gap-4.5 text-left items-start w-full min-w-0">
        {/* Role Title */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-theme-primary tracking-tight leading-snug">
          {item.role}
        </h3>

        {/* Summary Description */}
        <p className="text-base sm:text-lg md:text-xl font-light text-theme-narrative leading-relaxed">
          {item.description}
        </p>

        {/* High-Impact Highlights with Recruiter Bolds */}
        <ul className="flex flex-col gap-2.5 sm:gap-3 pt-0.5 w-full">
          {item.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-base md:text-lg font-light text-theme-narrative leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-theme-primary/40 mt-2 shrink-0" />
              <span>{renderHighlightedText(highlight)}</span>
            </li>
          ))}
        </ul>

        {/* Competencies Chips */}
        {item.skills && item.skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2">
            {item.skills.map((skill) => {
              const isActive = activeSkill === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleSkillClick(skill)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[4px] text-xs sm:text-sm transition-all duration-200 cursor-pointer select-none active:scale-95 ${
                    isActive
                      ? "bg-theme-chip-active text-theme-chip-active font-normal"
                      : "bg-theme-chip text-theme-chip hover:bg-theme-chip-hover font-light"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

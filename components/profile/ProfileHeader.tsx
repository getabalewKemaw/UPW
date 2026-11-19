import { ProfileAvatar } from "./ProfileAvatar";
import { SocialMentions } from "./SocialMentions";
import { LiveStatusBadge } from "./LiveStatusBadge";

export function ProfileHeader() {
  return (
    <header className="flex flex-col md:flex-row items-start gap-7 sm:gap-9 lg:gap-12 border-b border-theme pb-8 sm:pb-12 pt-1 sm:pt-3 theme-level-1">
      {/* Proportional Avatar (generous width & height showing shoulders & face) */}
      <ProfileAvatar />

      {/* Info Column containing Name/Title row and Social/Availability row */}
      <div className="flex-1 w-full flex flex-col justify-between self-stretch gap-6 sm:gap-8 pt-1 sm:pt-2">
        {/* Name on line 1, and Title styled with perimeter hatch band diagonal stripes across the text */}
        <div className="flex flex-col gap-2.5 sm:gap-3.5 theme-level-1 w-full min-w-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] font-light tracking-tight text-theme-primary leading-[1.08] break-words">
            Getabalew Kemaw
          </h1>

          {/* Multi-color diagonal hatch band pattern textured across the entire title text */}
          <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
            <span className="text-xl sm:text-2xl md:text-3xl font-light text-theme-muted">/</span>
            <span className="hatch-text-band text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold tracking-[0.08em] [font-variant-caps:all-small-caps] select-none break-words">
              fullstack software engineer
            </span>
          </div>
        </div>

        {/* Bottom: Social Links on Left + Live Availability on Right */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 sm:pt-4 theme-level-2">
          <SocialMentions />
          <LiveStatusBadge />
        </div>
      </div>
    </header>
  );
}

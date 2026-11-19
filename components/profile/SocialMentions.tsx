import { InteractiveMention } from "@/components/mentions/InteractiveMention";
import { GithubIcon, LinkedinIcon, TelegramIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/data/portfolio-data";

export function SocialMentions() {
  return (
    <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 lg:gap-6 text-sm sm:text-base md:text-lg font-light text-theme-muted">
      <span className="theme-level-2 inline-block">
        <InteractiveMention
          label="GitHub"
          href={SOCIAL_LINKS.github}
          urlText="github.com/getabalewKemaw"
          showInlineIcon={true}
          icon={<GithubIcon className="w-4 h-4 sm:w-5 sm:h-5 text-theme-primary" />}
        />
      </span>

      <span className="theme-level-2 inline-block">
        <InteractiveMention
          label="LinkedIn"
          href={SOCIAL_LINKS.linkedin}
          urlText="linkedin.com/in/getabalewkemaw"
          showInlineIcon={true}
          icon={<LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5 text-theme-primary" />}
        />
      </span>

      <span className="theme-level-2 inline-block">
        <InteractiveMention
          label="Telegram"
          href={SOCIAL_LINKS.telegram}
          urlText="t.me/GetabalewKemaw"
          showInlineIcon={true}
          icon={<TelegramIcon className="w-4 h-4 sm:w-5 sm:h-5 text-theme-primary" />}
        />
      </span>

      <span className="theme-level-2 inline-block">
        <InteractiveMention
          label="Phone"
          href={`tel:${SOCIAL_LINKS.phone}`}
          urlText={SOCIAL_LINKS.phoneFormatted}
          showInlineIcon={true}
          icon={<PhoneIcon className="w-4 h-4 sm:w-5 sm:h-5 text-theme-primary" />}
        />
      </span>

      <span className="theme-level-2 inline-block">
        <InteractiveMention
          label="Email"
          href={`mailto:${SOCIAL_LINKS.email}`}
          urlText={SOCIAL_LINKS.email}
          showInlineIcon={true}
          icon={<MailIcon className="w-4 h-4 sm:w-5 sm:h-5 text-theme-primary" />}
        />
      </span>
    </div>
  );
}

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { NarrativeBio } from "@/components/narrative/NarrativeBio";
import { ActionButtons } from "@/components/actions/ActionButtons";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { FooterSection } from "@/components/footer/FooterSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { FEATURED_PROJECTS } from "@/data/portfolio-data";

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://getabalewkemaw.pro.et/#webpage",
        url: "https://getabalewkemaw.pro.et/",
        name: "Getabalew Kemaw · Fullstack Software Engineer & AI Developer",
        description:
          "Portfolio of Getabalew Kemaw, Fullstack Software Engineer and AI Developer specializing in production web systems, RAG architecture, and intelligent automation.",
        isPartOf: { "@id": "https://getabalewkemaw.pro.et/#website" },
        mainEntity: { "@id": "https://getabalewkemaw.pro.et/#person" },
        breadcrumb: { "@id": "https://getabalewkemaw.pro.et/#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://getabalewkemaw.pro.et/#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://getabalewkemaw.pro.et/",
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": "https://getabalewkemaw.pro.et/#projects-list",
        name: "Featured Production Systems & Case Studies",
        itemListElement: FEATURED_PROJECTS.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            "@id": `https://getabalewkemaw.pro.et/#project-${project.id}`,
            name: project.title,
            description: project.subtitle,
            applicationCategory: project.category,
            url: `https://getabalewkemaw.pro.et/#project-${project.id}`,
            author: { "@id": "https://getabalewkemaw.pro.et/#person" },
          },
        })),
      },
    ],
  };

  return (
    <main
      id="overview"
      className="flex-1 w-full min-w-0 max-w-full bg-theme-main flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-32 md:pt-40 lg:pt-44 pb-12 sm:pb-16 md:pb-24"
    >
      <JsonLd data={homeSchema} />
      <div className="w-full flex flex-col gap-10 sm:gap-14 lg:gap-16">
        <ProfileHeader />
        <NarrativeBio />
        <ActionButtons />

        {/* Section Break Accent Line */}
        <div className="w-full h-px bg-theme-muted/15 my-2" />

        {/* Next-Gen Case Studies: The 5 Targeted Production Projects */}
        <ProjectsSection />

        {/* Section Break Accent Line */}
        <div className="w-full h-px bg-theme-muted/15 my-2" />

        {/* Engineering Experience History */}
        <ExperienceSection />

        {/* Section Break Accent Line */}
        <div className="w-full h-px bg-theme-muted/15 my-2" />

        {/* Direct Contact & Collaboration Section (Side-by-Side with World Connectivity Visual) */}
        <ContactSection />

        {/* Monumental Footer Section */}
        <FooterSection />
      </div>
    </main>
  );
}


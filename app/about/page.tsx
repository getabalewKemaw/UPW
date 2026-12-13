import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";
import { FooterSection } from "@/components/footer/FooterSection";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About — Fullstack Software Engineer & AI Researcher",
  description:
    "Learn about Getabalew Kemaw — fullstack software engineer, AI researcher, and builder known for fast execution velocity, exceptional UI/UX craftsmanship, clear communication, and client trust.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About · Getabalew Kemaw · Fullstack Software Engineer & AI Researcher",
    description:
      "Learn about Getabalew Kemaw — fullstack software engineer, AI researcher, and builder based in Addis Ababa, Ethiopia.",
    url: "https://getabalewkemaw.pro.et/about",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://getabalewkemaw.pro.et/about#webpage",
        url: "https://getabalewkemaw.pro.et/about",
        name: "About Getabalew Kemaw — Fullstack Software Engineer & AI Researcher",
        description:
          "Engineering story, AllCan Tech instructional work, UI/UX craftsmanship, and professional background of Getabalew Kemaw.",
        isPartOf: { "@id": "https://getabalewkemaw.pro.et/#website" },
        about: { "@id": "https://getabalewkemaw.pro.et/#person" },
        mainEntity: { "@id": "https://getabalewkemaw.pro.et/#person" },
        breadcrumb: { "@id": "https://getabalewkemaw.pro.et/about#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://getabalewkemaw.pro.et/about#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://getabalewkemaw.pro.et/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: "https://getabalewkemaw.pro.et/about",
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1 w-full min-w-0 max-w-full bg-theme-main flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-16 sm:pb-20 md:pb-24">
      <JsonLd data={aboutSchema} />
      <div className="w-full flex flex-col gap-14">
        <AboutPageView />
        <FooterSection />
      </div>
    </main>
  );
}

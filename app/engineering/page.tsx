import type { Metadata } from "next";
import { EngineeringPageView } from "@/components/engineering/EngineeringPageView";
import { FooterSection } from "@/components/footer/FooterSection";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Engineering & Technical Deep Dives",
  description:
    "Explore architectural decisions, database query optimizations, automated Playwright QA suites, multi-stage Docker DevOps pipelines, and Hybrid Search RAG architectures built by Getabalew Kemaw.",
  alternates: {
    canonical: "/engineering",
  },
  openGraph: {
    title: "Engineering & Technical Deep Dives · Getabalew Kemaw",
    description:
      "Explore architectural decisions, database query optimizations, automated Playwright QA suites, multi-stage Docker DevOps pipelines, and Hybrid Search RAG architectures built by Getabalew Kemaw.",
    url: "https://getabalewkemaw.pro.et/engineering",
  },
};

export default function EngineeringPage() {
  const engineeringSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://getabalewkemaw.pro.et/engineering#webpage",
        url: "https://getabalewkemaw.pro.et/engineering",
        name: "Engineering & Technical Deep Dives · Getabalew Kemaw",
        description:
          "Architectural decisions, database query optimizations, automated Playwright QA suites, multi-stage Docker DevOps pipelines, and Hybrid Search RAG architectures.",
        isPartOf: { "@id": "https://getabalewkemaw.pro.et/#website" },
        author: { "@id": "https://getabalewkemaw.pro.et/#person" },
        breadcrumb: { "@id": "https://getabalewkemaw.pro.et/engineering#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://getabalewkemaw.pro.et/engineering#breadcrumb",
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
            name: "Engineering",
            item: "https://getabalewkemaw.pro.et/engineering",
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1 w-full min-w-0 max-w-full bg-theme-main flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 md:pb-24">
      <JsonLd data={engineeringSchema} />
      <div className="w-full flex flex-col gap-14">
        <EngineeringPageView />
        <FooterSection />
      </div>
    </main>
  );
}

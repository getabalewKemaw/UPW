import type { Metadata } from "next";
import { EngineeringPageView } from "@/components/engineering/EngineeringPageView";
import { FooterSection } from "@/components/footer/FooterSection";

export const metadata: Metadata = {
  title: "Engineering & Technical Deep Dives · Getabalew Kemaw",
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
  return (
    <main className="flex-1 w-full min-w-0 max-w-full bg-theme-main flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 md:pb-24">
      <div className="w-full flex flex-col gap-14">
        <EngineeringPageView />
        <FooterSection />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { ServicesPageView } from "@/components/services/ServicesPageView";
import { FooterSection } from "@/components/footer/FooterSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SERVICES_LIST } from "@/data/services-data";

export const metadata: Metadata = {
  title: "Engineering Services & Advisory",
  description:
    "Custom software development, business automation, mobile application development, development mentorship, and technical talk appointment booking with Getabalew Kemaw.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Engineering Services & Advisory · Getabalew Kemaw",
    description:
      "Custom software development, business automation, mobile application development, development mentorship, and technical talk appointment booking with Getabalew Kemaw.",
    url: "https://getabalewkemaw.pro.et/services",
  },
};

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://getabalewkemaw.pro.et/services#webpage",
        url: "https://getabalewkemaw.pro.et/services",
        name: "Engineering Services & Advisory · Getabalew Kemaw",
        description:
          "Custom software solutions, business workflow automation, mobile app development, software training, and consultation booking.",
        isPartOf: { "@id": "https://getabalewkemaw.pro.et/#website" },
        mainEntity: { "@id": "https://getabalewkemaw.pro.et/services#service" },
        breadcrumb: { "@id": "https://getabalewkemaw.pro.et/services#breadcrumb" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://getabalewkemaw.pro.et/services#service",
        name: "Getabalew Kemaw Software Engineering & AI Services",
        url: "https://getabalewkemaw.pro.et/services",
        provider: { "@id": "https://getabalewkemaw.pro.et/#person" },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "@id": "https://getabalewkemaw.pro.et/services#catalog",
          name: "Engineering Services Catalog",
          itemListElement: SERVICES_LIST.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `https://getabalewkemaw.pro.et/services#service-${service.id}`,
              name: service.title,
              description: service.subtitle,
              url: `https://getabalewkemaw.pro.et/services#service-${service.id}`,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://getabalewkemaw.pro.et/services#breadcrumb",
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
            name: "Services",
            item: "https://getabalewkemaw.pro.et/services",
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1 w-full min-w-0 max-w-full bg-theme-main flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-16 pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-16 sm:pb-20 md:pb-24">
      <JsonLd data={servicesSchema} />
      <div className="w-full flex flex-col gap-14">
        <ServicesPageView />
        <FooterSection />
      </div>
    </main>
  );
}

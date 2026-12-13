import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import Script from "next/script";
import { HatchPerimeter } from "@/components/frame/HatchPerimeter";
import { VercelAnalytics } from "@/components/analytics/VercelAnalytics";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://getabalewkemaw.pro.et"),
  title: {
    default: "Getabalew Kemaw · Fullstack Software Engineer & AI Developer",
    template: "%s · Getabalew Kemaw",
  },
  description: "Getabalew Kemaw is a fullstack software engineer and AI developer based in Addis Ababa, Ethiopia, specializing in production web systems, RAG architecture, and intelligent automation.",
  applicationName: "Getabalew Kemaw Portfolio",
  authors: [{ name: "Getabalew Kemaw", url: "https://getabalewkemaw.pro.et" }],
  creator: "Getabalew Kemaw",
  publisher: "Getabalew Kemaw",
  keywords: [
    "Getabalew Kemaw",
    "Getabalew",
    "Getabalew Kemaw Software Engineer",
    "Getabalew Kemaw Developer",
    "Getabalee",
    "getabalewkema",
    "GetabalewKemaw",
    "Fullstack Developer in Ethiopia",
    "Software Engineer in Ethiopia",
    "Software Engineer Addis Ababa",
    "Fullstack Developer Ethiopia",
    "Backend Engineer Ethiopia",
    "Next.js Developer Ethiopia",
    "React Developer Ethiopia",
    "AI Developer",
    "AI Engineer",
    "AI Developer Ethiopia",
    "AI Engineer Ethiopia",
    "Machine Learning",
    "Machine Learning Engineer",
    "ML",
    "ML Engineer Ethiopia",
    "RAG System",
    "RAG Systems",
    "Retrieval-Augmented Generation",
    "RAG Developer",
    "Chapa Payment Gateway",
    "Telebirr API Integration",
    "Python FastAPI Developer",
    "PostgreSQL Optimization",
    "AllCan Tech",
    "Hire Developer in Ethiopia",
    "Hire AI Developer",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://getabalewkemaw.pro.et",
    title: "Getabalew Kemaw · Fullstack Software Engineer & AI Developer",
    description: "Getabalew Kemaw is a fullstack software engineer and AI developer specializing in production web systems, RAG architecture, and intelligent automation.",
    siteName: "Getabalew Kemaw Portfolio",
    firstName: "Getabalew",
    lastName: "Kemaw",
    username: "getabalewkemaw",
    gender: "male",
    images: [
      {
        url: "/bg/profilephoto2.png",
        width: 1200,
        height: 630,
        alt: "Getabalew Kemaw — Fullstack Software Engineer & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Getabalew Kemaw · Fullstack Software Engineer & AI Developer",
    description: "Getabalew Kemaw is a fullstack software engineer and AI developer specializing in production web systems, RAG architecture, and intelligent automation.",
    images: ["/bg/profilephoto2.png"],
    creator: "@GetabalewKemaw",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://getabalewkemaw.pro.et/#person",
    name: "Getabalew Kemaw",
    alternateName: ["Getabalew", "Getabalee", "getabalewkema", "GetabalewKemaw"],
    jobTitle: "Fullstack Software Engineer & AI Developer",
    url: "https://getabalewkemaw.pro.et",
    image: "https://getabalewkemaw.pro.et/bg/profilephoto2.png",
    email: "mailto:getabalewkemaw@gmail.com",
    telephone: "+251905952906",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    sameAs: [
      "https://github.com/getabalewKemaw",
      "https://www.linkedin.com/in/getabalewkemaw/",
      "https://t.me/GetabalewKemaw",
    ],
    knowsAbout: [
      "Software Engineering",
      "Fullstack Web Development",
      "Artificial Intelligence",
      "Retrieval-Augmented Generation (RAG)",
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Cloud Infrastructure & Docker",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://getabalewkemaw.pro.et/#website",
    url: "https://getabalewkemaw.pro.et",
    name: "Getabalew Kemaw Portfolio",
    description: "Personal portfolio and engineering showcase of Getabalew Kemaw, Fullstack Software Engineer and AI Developer.",
    author: {
      "@id": "https://getabalewkemaw.pro.et/#person",
    },
  };

  const siteNavigationSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://getabalewkemaw.pro.et/#navigation",
    name: "Primary Navigation",
    itemListElement: [
      {
        "@type": "SiteNavigationElement",
        position: 1,
        name: "Overview",
        description: "Portfolio overview, featured systems, and engineering background of Getabalew Kemaw.",
        url: "https://getabalewkemaw.pro.et/",
      },
      {
        "@type": "SiteNavigationElement",
        position: 2,
        name: "About Getabalew Kemaw",
        description: "Engineering story, AllCan Tech mentorship, and UI/UX craftsmanship philosophy.",
        url: "https://getabalewkemaw.pro.et/about",
      },
      {
        "@type": "SiteNavigationElement",
        position: 3,
        name: "Engineering & Architecture",
        description: "Backend performance optimization, Playwright QA automation, Docker DevOps, and RAG systems.",
        url: "https://getabalewkemaw.pro.et/engineering",
      },
      {
        "@type": "SiteNavigationElement",
        position: 4,
        name: "Services & Booking",
        description: "Custom software solutions, Chapa/Telebirr/Stripe automation, mobile apps, and technical consultation booking.",
        url: "https://getabalewkemaw.pro.et/services",
      },
      {
        "@type": "SiteNavigationElement",
        position: 5,
        name: "Projects",
        description: "Production systems spanning CRM signal ingestion, streaming transcoding, ML sentiment pipelines, and e-commerce.",
        url: "https://getabalewkemaw.pro.et/#projects",
      },
      {
        "@type": "SiteNavigationElement",
        position: 6,
        name: "Contact",
        description: "Direct inquiry form and communication channels for software engineering projects and advisory.",
        url: "https://getabalewkemaw.pro.et/#contact",
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${lexend.variable} ${lexend.className} h-full antialiased`}
    >
      <head>
        <link rel="ard" href="/.well-known/ard.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
        />
      </head>
      <body className={`${lexend.className} min-h-full flex flex-col font-sans text-theme-primary bg-theme-page`}>
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storedTheme = localStorage.getItem('theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = storedTheme === 'dark' || (!storedTheme && systemPrefersDark) ? 'dark' : 'light';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <HatchPerimeter>
          {children}
        </HatchPerimeter>
        <VercelAnalytics />
      </body>
    </html>
  );
}


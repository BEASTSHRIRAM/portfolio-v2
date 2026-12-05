import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../fonts/Inter-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Inter-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const indieFlower = localFont({
  src: "../fonts/IndieFlower-Regular.ttf",
  weight: "400",
  variable: "--font-indie-flower",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Sriram Kulkarni",
    "AI Engineer",
    "Zysk Technologies",
    "Generative AI",
    "Full Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sriram Kulkarni",
  jobTitle: "AI Engineer Intern",
  worksFor: {
    "@type": "Organization",
    name: "Zysk Technologies",
    url: "https://zysk.tech/",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "JSS Academy of Technical Education",
    },
  ],
  url: siteUrl,
  sameAs: [
    "https://linkedin.com/in/sriramkulkarni7878",
    "https://github.com/BEASTSHRIRAM",
  ],
  image: `${siteUrl}/assets/profile-pic.jpg`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="blueprint"
      className={`${inter.variable} ${indieFlower.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

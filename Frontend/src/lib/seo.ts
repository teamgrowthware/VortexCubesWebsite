import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/utils";
import { SITE } from "@/content/site";

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path.startsWith("/") ? path : path ? `/${path}` : ""}`;
  return {
    title,
    description,
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined },
    keywords: [
      "Vortexcubes",
      "software development company Indore",
      "SaaS product engineering",
      "custom software development",
      "AI automation",
      "digital transformation",
      "white-label development partner",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${siteUrl}/brand/vc-logo-dark.jpg`,
          width: 1200,
          height: 1200,
          alt: `${SITE.name} — ${SITE.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/brand/vc-logo-dark.jpg`],
    },
  };
}

export function buildOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": siteUrl + "/#organization",
    name: SITE.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/vc-logo-dark.jpg`,
    email: SITE.email,
    telephone: SITE.managementPhone,
    slogan: SITE.tagline,
    description:
      "Global IT services, digital transformation, software engineering, SaaS product development, AI automation, and technology consulting company based in Indore, India.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "675/A, 3rd Floor, Mbience Cafe, Mahalaxmi Nagar",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      postalCode: "452010",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.managementPhone,
        contactType: "sales",
        areaServed: ["IN", "US", "GB", "AU", "CA", "AE"],
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.directorWhatsApp,
        contactType: "executive",
        areaServed: ["IN", "US", "GB", "AU", "CA", "AE"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: ["https://www.instagram.com/vortexcubes/"],
  };
}


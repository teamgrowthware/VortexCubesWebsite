import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import { Analytics } from "@/components/layout/Analytics";
import { Assistant } from "@/components/layout/Assistant";
import "./globals.css";
import { AppProviders } from "@/components/layout/AppProviders";
import { FloatingPillNav } from "@/components/layout/FloatingPillNav";
import { ArchitecturalFooter } from "@/components/layout/ArchitecturalFooter";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { buildMetadata, buildOrganizationSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vortexcubes — Global Software Engineering, SaaS & AI Technology Partner",
  description:
    "Vortexcubes designs, engineers, and scales digital products, SaaS platforms, mobile apps, enterprise ERP/CRM systems, AI automation, and digital growth for startups and enterprises worldwide.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = buildOrganizationSchema();

  return (
    <html
      lang="en"
    >
      <body className="min-h-screen bg-obsidian text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:z-[90] focus:bg-black focus:p-3">Skip to content</a>
        <AppProviders>
          <FloatingPillNav />
          <main id="main-content" className="relative">
            {children}
          </main>
          <ArchitecturalFooter />
          <WhatsAppFab />
          <Assistant />
          <Analytics />
        </AppProviders>
      </body>
    </html>
  );
}


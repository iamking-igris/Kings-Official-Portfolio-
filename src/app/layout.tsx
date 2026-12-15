import type { Metadata } from "next";
import { personJsonLd, site } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { World } from "@/components/World";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "@fontsource/caveat/latin-700.css";
import "./globals.css";
import "./gallery.css";
import "./places.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s • " + site.name },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      { url: "/michael-portrait.jpg", width: 800, height: 800, alt: site.name },
    ],
  },
  twitter: { card: "summary", images: ["/michael-portrait.jpg"] },
  icons: { icon: "/favicon-256.png", apple: "/favicon-256.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('ma-night')==='true')document.documentElement.dataset.night='true'}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <World>
          <SiteHeader />
          {children}
          <SiteFooter />
        </World>
      </body>
    </html>
  );
}

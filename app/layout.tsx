import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Pradeepan Nagarasu",
    "software engineer London",
    "applied AI",
    "workflow automation",
    "cloud engineering",
    "VoxyDocs",
    "full-stack developer",
    "IT support",
    "Windows Linux iOS",
  ],
  alternates: {
    canonical: site.url,
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "profile",
    locale: "en_GB",
    images: [
      {
        url: "/founder.jpeg",
        width: 1254,
        height: 1254,
        alt: "Pradeepan Nagarasu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/founder.jpeg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

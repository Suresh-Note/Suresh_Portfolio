import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { profile, siteUrl } from "@/data/profile";

const geist = localFont({
  src: "../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description = `${profile.name} builds AI agents, retrieval systems and forecasting models. Explore his engineering projects, robotics research and experience.`;

export const metadata: Metadata = {
  title, description,
  authors: [{ name: profile.name }],
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(siteUrl),
  openGraph: { title, description, type: "website", url: siteUrl, siteName: profile.name },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={geist.className} suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org", "@type": "Person",
            name: profile.name, jobTitle: profile.role, url: siteUrl, email: profile.email,
            address: { "@type": "PostalAddress", addressLocality: profile.location },
            sameAs: [profile.links.linkedin, profile.links.github],
          }),
        }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

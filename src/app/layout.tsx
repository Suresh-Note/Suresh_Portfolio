import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { ParticlesBackground } from "@/components/layout/ParticlesBackground";
import { Loader } from "@/components/layout/Loader";
import { ResumeProvider } from "@/components/ResumeProvider";
import { profile } from "@/data/profile";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description = `Portfolio of ${profile.name}, ${profile.role}. ${profile.tagline}`;
const siteUrl = "https://sureshkanchamreddy.vercel.app";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Suresh Kanchamreddy",
    "Data Analyst",
    "AI Engineer",
    "Machine Learning Engineer",
    "Power BI",
    "LangGraph",
    "Agentic AI",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(siteUrl),
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: profile.role,
              url: siteUrl,
              email: profile.email,
              address: { "@type": "PostalAddress", addressLocality: profile.location },
              sameAs: [profile.links.linkedin, profile.links.github],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ResumeProvider>
            <a
              href="#about"
              className="fixed left-4 top-2 z-[100] -translate-y-full rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <Loader />
            <ParticlesBackground />
            <ScrollProgressBar />
            <Navbar />
            <main className="relative">{children}</main>
            <Footer />
            <BackToTop />
          </ResumeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

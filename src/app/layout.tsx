import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://nexoradigital.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aarav | Brand, Social Media & Website SEO Specialist Portfolio",
    template: "%s | Brand, Social Media & SEO Portfolio",
  },
  description:
    "Digital Marketing Portfolio specializing in Social Media Strategy, Viral Reels, Technical Website SEO, Performance Ads, and Interactive 3D Next.js Brand Growth.",
  keywords: [
    "digital marketing portfolio",
    "social media marketing specialist",
    "website SEO specialist",
    "brand strategist",
    "technical SEO",
    "GSAP 3D portfolio",
    "Next.js SEO portfolio",
    "performance marketing",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Aarav Digital",
    title: "Brand, Social Media & Website SEO Portfolio",
    description:
      "50M+ organic & paid reach, #1 Website SEO rankings, and 360° social media brand campaigns built with Next.js, GSAP & 3D motion.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand, Social Media & Website SEO Portfolio",
    description:
      "Social Media Growth, Technical Website SEO, and Data-Driven Performance Marketing Portfolio.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#fafafa] text-[#141416] selection:bg-orange-500/20 selection:text-orange-950">
        {children}
      </body>
    </html>
  );
}

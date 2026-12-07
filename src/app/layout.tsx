import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono, Sora } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import MotionProvider from "@/components/motion/MotionProvider";
import "./globals.css";
import { siteUrl, siteTitle, siteDescription, shortDescription } from "@/lib/site";

const inter = Manrope({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const productionMeasurementId = process.env.VERCEL_ENV === "production" ? "G-6K9QKBK3Z8" : "";
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? productionMeasurementId;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Nitesh Yadav Portfolio",
  keywords: [
    "Nitesh Yadav", "Nitesh Yadav frontend developer", "Nitesh Yadav UX4G", "Senior Frontend Developer", "Senior Frontend Developer Noida", "Senior Frontend Engineer", "Senior Angular Developer", "Senior React Developer", "Next.js Developer", "Senior UI Developer",
    "Angular developer", "React developer", "Next.js", "TypeScript", "UX4G", "UX4G design system", "NeGD", "MeitY",
    "Design Systems", "WCAG 2.1 AA", "GIGW 3.0", "Accessibility", "MCP server", "AI-driven development", "Claude Code",
  ],
  authors: [{ name: "Nitesh Yadav", url: siteUrl }],
  creator: "Nitesh Yadav",
  publisher: "Nitesh Yadav",
  category: "technology",
  alternates: { canonical: "/" },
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
  openGraph: {
    title: siteTitle,
    description: shortDescription,
    url: "/",
    type: "profile",
    firstName: "Nitesh",
    lastName: "Yadav",
    locale: "en_IN",
    siteName: "Nitesh Yadav",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Nitesh Yadav, Senior Frontend Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: shortDescription,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`noise-overlay font-sans antialiased ${inter.variable} ${jetbrainsMono.variable} ${sora.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: "Nitesh Yadav",
                  url: siteUrl,
                  image: `${siteUrl}/nitesh_img.jpeg`,
                  jobTitle: "Senior Frontend Developer",
                  description: siteDescription,
                  email: "mailto:nikyadav085@gmail.com",
                  telephone: "+91-9457181747",
                  address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
                  worksFor: { "@type": "Organization", name: "Netoyed (Grapes Telecom Pvt. Ltd.)" },
                  alumniOf: { "@type": "CollegeOrUniversity", name: "Meerut Institute of Engineering & Technology" },
                  sameAs: ["https://www.linkedin.com/in/niteshydv7", "https://github.com/nik089"],
                  knowsAbout: [
                    "Angular", "React", "Next.js", "TypeScript", "RxJS", "NgRx", "Design Systems", "UX4G",
                    "WCAG 2.1 AA", "GIGW 3.0", "Model Context Protocol", "AI-driven development",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Nitesh Yadav",
                  description: shortDescription,
                  publisher: { "@id": `${siteUrl}/#person` },
                  inLanguage: "en",
                },
                {
                  "@type": "ProfilePage",
                  "@id": `${siteUrl}/#profile`,
                  url: siteUrl,
                  name: siteTitle,
                  mainEntity: { "@id": `${siteUrl}/#person` },
                },
              ],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark">
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
        {/^G-[A-Z0-9]+$/.test(measurementId) && (
          <>
            <Script id="ga4-config" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag() { window.dataLayer.push(arguments); }
                gtag('js', new Date());
                gtag('config', ${JSON.stringify(measurementId)});
              `}
            </Script>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}

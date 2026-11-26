import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileContactBar } from "@/components/MobileContactBar";
import { siteConfig } from "@/lib/config";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteTitle = `${siteConfig.brandName} — ${siteConfig.tagline}`;
const siteDescription = `${siteConfig.roleBadge}. Coiffure et barbe à domicile partout en ${siteConfig.areaLabel} (${siteConfig.departments.join(", ")}). Déplacement inclus.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://barber-moo-loujdi.vercel.app"),
  title: {
    default: siteTitle,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://barber-moo-loujdi.vercel.app",
    siteName: siteConfig.brandName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/images/logo-barber-moo-loujdi.jpg",
        width: 1200,
        height: 1200,
        alt: `Logo ${siteConfig.brandName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/logo-barber-moo-loujdi.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#D4AF37]/30 selection:text-[#F5F3EF]">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileContactBar />
          <ScrollToTopButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
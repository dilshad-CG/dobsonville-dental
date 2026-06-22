import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import {
  BusinessSchema,
  OrganizationSchema,
} from "@/components/seo/Schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Dobsonville Dental Surgery | Trusted Dentist in Soweto",
    template: "%s | Dobsonville Dental Surgery",
  },
  description: SITE.description,
  keywords: [
    "Dentist Soweto",
    "Dental Clinic Soweto",
    "Dentist Dobsonville",
    "Tooth Extraction Soweto",
    "Family Dentist Soweto",
    "Dental Surgery Soweto",
    "Affordable Dentist Johannesburg",
    "Emergency Dentist Soweto",
    "Dental Fillings Soweto",
    "Teeth Cleaning Soweto",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE.url,
    siteName: SITE.name,
    title: "Dobsonville Dental Surgery | Trusted Dentist in Soweto",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dobsonville Dental Surgery | Trusted Dentist in Soweto",
    description: SITE.description,
  },
  alternates: {
    canonical: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0F4C81",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        {children}
        <BusinessSchema />
        <OrganizationSchema />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/content";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const title = "VB Concrete and ICF Structures";
const areaList = `${site.areaServed.slice(0, -1).join(", ")}, and ${site.areaServed.at(-1)}`;
const description = `VB Concrete & ICF Structures provides ICF and concrete construction in ${areaList}. Family-owned with 29+ years of experience building durable, energy-efficient structures.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  icons: {
    icon: [
      {
        url: "/images/favicon-32.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/images/favicon-dark-32.png",
        type: "image/png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [{ url: "/images/apple-touch-icon-180.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: site.url,
    siteName: title,
    title,
    description,
    images: [
      {
        url: "/images/og.png",
        width: 1159,
        height: 652,
        alt: "ICF home under construction by VB Concrete & ICF Structures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}

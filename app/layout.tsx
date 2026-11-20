import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const title = "VB Concrete and ICF Structures";
const description =
  "VB Concrete & ICF Structures delivers high-quality ICF installations and concrete services. Family-owned with 29+ years of experience, building durable, energy-efficient structures.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.icfbuild.ca"),
  title,
  description,
  icons: {
    icon: [
      { url: "/images/logo.png", media: "(prefers-color-scheme: light)" },
      { url: "/images/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/images/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    title,
    description,
    images: ["/images/og.png"],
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

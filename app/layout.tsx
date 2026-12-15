import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://d-richard-next.vercel.app"),
  title: "D. Richard — Senior Marketing Manager | Even Hospital",
  description:
    "D. Richard is a Senior Marketing Manager associated with Even Hospital, Bengaluru. Building brands. Shaping impact through healthcare marketing, brand strategy, and creative communication.",
  openGraph: {
    title: "D. Richard — Senior Marketing Manager",
    description:
      "Building brands. Shaping impact. Strategic healthcare marketing across Bengaluru.",
    images: [{ url: "/images/d-richard.webp" }],
    type: "website",
  },
  icons: {
    icon: "/images/even-logo2.webp",
  },
};

export const viewport: Viewport = {
  themeColor: "#101417",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}

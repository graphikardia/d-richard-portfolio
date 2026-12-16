import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = DM_Serif_Display({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"] });
const serif = DM_Serif_Display({ variable: "--font-serif", weight: "400", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://d-richard-next.vercel.app"),
  title: "D. Richard — Senior Marketing Manager | Even Hospital",
  description:
    "D. Richard is a Senior Marketing Manager at Even Hospital, Bengaluru. Healthcare marketing, partnerships, and patient outreach.",
  openGraph: {
    title: "D. Richard — Senior Marketing Manager",
    description: "Healthcare marketing across Bengaluru.",
    images: [{ url: "/images/d-richard.webp" }],
    type: "website",
  },
  icons: { icon: "/images/even-logo2.webp" },
};

export const viewport: Viewport = { themeColor: "#102638" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}

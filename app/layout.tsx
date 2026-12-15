import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const display = DM_Serif_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://d-richard-portfolio.vercel.app"),
  title: "D. Richard | Senior Marketing Manager | Even Hospital Bengaluru",
  description:
    "D. Richard, Senior Marketing Manager associated with Even Hospital. Connect for professional enquiries and find Even Hospital locations across Bengaluru.",
  openGraph: {
    title: "D. Richard | Senior Marketing Manager",
    description:
      "Strategic thinking. Creative execution. Stronger brand presence. Associated with Even Hospital, Bengaluru.",
    images: [{ url: "/images/d-richard.webp" }],
    type: "website",
  },
  icons: {
    icon: "/images/even-logo2.webp",
  },
};

export const viewport: Viewport = {
  themeColor: "#102638",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}

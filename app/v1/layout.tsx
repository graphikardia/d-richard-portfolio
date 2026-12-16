import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Instrument_Serif } from "next/font/google";
import "./v1.css";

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
  title: "D. Richard — Senior Marketing Manager | Even Hospital (V1)",
  description:
    "D. Richard is a Senior Marketing Manager associated with Even Hospital, Bengaluru.",
};

export const viewport: Viewport = {
  themeColor: "#101417",
};

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable} ${serif.variable} v1-root`}>{children}</div>;
}

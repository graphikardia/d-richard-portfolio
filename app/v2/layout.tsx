import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Source_Sans_3 } from "next/font/google";
import "./v2.css";

const display = DM_Serif_Display({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"] });
const serif = DM_Serif_Display({ variable: "--font-serif", weight: "400", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "D. Richard — Senior Marketing Manager | Even Hospital (V2)",
  description: "D. Richard is a Senior Marketing Manager at Even Hospital, Bengaluru.",
};

export const viewport: Viewport = { themeColor: "#102638" };

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${display.variable} ${body.variable} ${serif.variable} v2-root`}>{children}</div>;
}

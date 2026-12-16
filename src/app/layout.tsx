import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const accent = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-accent", display: "swap" });

const description = "SANRU is a creative marketing agency for branding, digital, marketing and production. We make ideas matter.";
export const metadata: Metadata = {
  title: { default: "SANRU® — We make ideas matter", template: "%s | SANRU®" },
  description,
  openGraph: { title: "SANRU® — We make ideas matter", description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#8ED1FF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-intro="playing" className={`${space.variable} ${dm.variable} ${accent.variable}`}>
      <body>
        <noscript><style>{`.intro{display:none!important}[data-nav-logo]{visibility:visible!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { StarsBackground } from "@/components/ui/stars-background";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  title: "Orbitdesk | Your Mission OS",
  description: "Crew-based workspace where Operations and IntelDeck work as one.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${GeistSans.variable} ${dmSerif.variable} font-sans font-light antialiased bg-black text-white`}
      >
        <StarsBackground />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import {
  Anton,
  Barlow_Condensed,
  Bebas_Neue,
  Libre_Baskerville,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
});
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
});
const space = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "John Solo — Mboko Sound",
  description:
    "L'authentique africain, le son d'aujourd'hui. Makossa, afrobeat, hip-hop — du Cameroun à la France.",
  metadataBase: new URL("https://mbokosound.com"),
  openGraph: {
    title: "John Solo — Mboko Sound",
    description: "The Real African Sound — Reborn.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${anton.variable} ${barlow.variable} ${bebas.variable} ${baskerville.variable} ${space.variable}`}
      >
        {children}
      </body>
    </html>
  );
}

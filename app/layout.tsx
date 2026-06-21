import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display-stack",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Geist({
  variable: "--font-sans-stack",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ekuajenny.com"),
  title: {
    default: "Ekua Jenny Ministries — Gospel. Worship. Encounter.",
    template: "%s · Ekua Jenny Ministries",
  },
  description:
    "Ekua Jenny is a gospel singer, worship leader and minister. Music that draws hearts into the presence of God. Listen, watch, and invite Ekua Jenny to your event.",
  keywords: [
    "Ekua Jenny",
    "Ekua Jenny Ministries",
    "gospel music",
    "worship leader",
    "praise and worship",
    "African gospel",
  ],
  openGraph: {
    title: "Ekua Jenny Ministries",
    description:
      "Gospel singer, worship leader and minister. Music that draws hearts into the presence of God.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="grain min-h-full">{children}</body>
    </html>
  );
}

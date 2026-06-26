import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kampunglah @ Raja Laut — Authentic Malay Kampung Dining in KL",
    template: "%s | Kampunglah @ Raja Laut",
  },
  description:
    "A restored Malay timber kampung house in the heart of Kuala Lumpur. Hidang-style communal dining, Negeri Sembilan & East Coast Malay cuisine. Located off Jalan Raja Laut, Chow Kit.",
  keywords: [
    "Malay restaurant KL",
    "kampung house restaurant",
    "hidang dining",
    "Negeri Sembilan food",
    "Raja Laut restaurant",
    "Chow Kit dining",
    "masak lemak cili api",
    "authentic Malay food Kuala Lumpur",
  ],
  openGraph: {
    title: "Kampunglah @ Raja Laut",
    description:
      "A village table in the heart of KL. Hidang-style Malay kampung dining in a restored timber house.",
    type: "website",
    locale: "en_MY",
    siteName: "Kampunglah @ Raja Laut",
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
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-kampung-cream">
        {children}
      </body>
    </html>
  );
}

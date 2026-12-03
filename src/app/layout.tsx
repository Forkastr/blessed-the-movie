import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Blessed - The Movie | A Comedy Film. Sort Of.",
  description: "When two unlikely friends in their sixties join forces at a backyard bike rental in New Orleans, an astonishing assortment of people pass through their gates, creating a hilarious, unpredictable portrait of friendship, human misunderstanding, and American life.",
  keywords: ["Blessed", "comedy", "movie", "film", "bike rental", "indie film", "J-Bird", "Linda", "New Orleans"],
  openGraph: {
    title: "Blessed - The Movie",
    description: "When two unlikely friends in their sixties join forces at a backyard bike rental in New Orleans, an astonishing assortment of people pass through their gates, creating a hilarious, unpredictable portrait of friendship, human misunderstanding, and American life.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blessed - The Movie",
    description: "When two unlikely friends in their sixties join forces at a backyard bike rental in New Orleans, an astonishing assortment of people pass through their gates, creating a hilarious, unpredictable portrait of friendship, human misunderstanding, and American life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/react-grab/dist/index.global.js"
        />
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}

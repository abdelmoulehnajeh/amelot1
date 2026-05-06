import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amelot 1 | Le Conseil Syndical",
  description:
    "Ce blog a pour vocation de faire le lien entre le conseil syndical et les habitants de l'immeuble Amelot 1, 14-18 Rue Amelot, 75011 Paris.",
  keywords: ["copropriété", "syndic", "Amelot", "Paris", "conseil syndical"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="font-sans antialiased min-h-full flex flex-col bg-background">
        {children}
      </body>
    </html>
  );
}

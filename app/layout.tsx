import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Codell | Kwaliteitsmanagement & Strategische Consultancy",
  description: "Wij begeleiden zorgondernemers in de thuiszorg en jeugdzorg met bedrijfseconomische visie en praktische kwaliteitssystemen.",
  keywords: "thuiszorg, jeugdzorg, kwaliteitsmanagement, HKZ certificering, ISO 9001, zorgconsultancy, Nederland",
  authors: [{ name: "Codell" }],
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://codell.nl",
    title: "Codell | Kwaliteitsmanagement & Strategische Consultancy",
    description: "Wij begeleiden zorgondernemers in de thuiszorg en jeugdzorg met bedrijfseconomische visie.",
    siteName: "Codell",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

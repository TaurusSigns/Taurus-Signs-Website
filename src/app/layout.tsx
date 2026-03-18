import type { Metadata } from "next";
import { Inter, Anton, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Taurus Signs | Heavy-Duty Signage & Number Plates Vryburg",
  description: "Vryburg's premium signage workshop. Number plates while you wait. Chromadek, ACM, Wraps, and Safety Signs.",
  keywords: ["signage", "Vryburg", "number plates", "vehicle branding", "industrial signs", "Chromadek", "ACM"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${montserrat.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground antialiased font-montserrat">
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

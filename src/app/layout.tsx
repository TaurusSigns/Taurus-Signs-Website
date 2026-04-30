import type { Metadata } from "next";
import { Inter, Anton, Montserrat } from "next/font/google";
import "./globals.css";
import AdminLayoutHider from "@/components/AdminLayoutHider";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Taurus Signs | Heavy-Duty Signage & Number Plates Vryburg",
  description: "Vryburg's premium signage workshop. Number plates while you wait. Chromadek, ACM, Wraps, and Safety Signs.",
  keywords: ["signage", "Vryburg", "number plates", "vehicle branding", "industrial signs", "Chromadek", "ACM"],
};

import { ModalProvider } from "@/context/ModalContext";
import QuoteModal from "@/components/QuoteModal";
import ContactModal from "@/components/ContactModal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${montserrat.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground antialiased font-montserrat">
        <ModalProvider>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <AdminLayoutHider>
            {children}
          </AdminLayoutHider>
          <QuoteModal />
          <ContactModal />
        </ModalProvider>
        <Analytics />
      </body>
    </html>
  );
}

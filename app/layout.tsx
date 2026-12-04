import type { Metadata } from "next";
import "./globals.css";
import { Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "RD Dental Care | Dr. Santhosh Dental Organization",
    template: "%s | RD Dental Care",
  },
  description:
    "RD Dental Care and GV Dental Care offer comprehensive dental care across four clinic locations in Chennai. Established in 2008.",
  metadataBase: new URL("https://www.prodentist.in"),
  openGraph: {
    title: "RD Dental Care | Dr. Santhosh Dental Organization",
    description: "Thoughtful dental care in Chennai since 2008.",
    url: "https://www.prodentist.in",
    siteName: "RD Dental Care",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} font-sans`}>
        <Header />
        <main>{children}</main>
        <Footer />
         <WhatsAppButton />
      </body>
    </html>
  );
}

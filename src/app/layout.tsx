import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FixIt Malawi | Find Local Service Providers",
  description: "Search service providers across Malawi, compare local listings and contact providers directly by phone or WhatsApp.",
  openGraph: {
    title: "FixIt Malawi | Find Local Service Providers",
    description: "Search service providers across Malawi and contact them directly.",
    locale: "en_MW",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sf", display: "swap" });

export const metadata: Metadata = {
  title: "Trust Wallet",
  description: "The most trusted, self-custody crypto wallet. Buy, store and swap 10M+ assets.",
  applicationName: "Trust Wallet",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Trust Wallet" },
  formatDetection: { telephone: false },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "Trust Wallet",
    description: "Self-custody wallet",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

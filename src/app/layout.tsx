import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cryptowisselen - Fast. Fierce. Unchained",
  description: "Built for secure, gas-optimized crypto swaps powered by 1inch API. Multi-chain support | Instant execution | Transparent on-chain fees",
  keywords: "crypto swap, decentralized exchange, DEX, ethereum, polygon, bnb chain, non-custodial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

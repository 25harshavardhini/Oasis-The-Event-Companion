import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

import { Toaster } from "sonner";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Oasis Event Companion",
  description: "Live venue intelligence and attendee guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable} antialiased font-sans bg-background text-foreground`}>
        <Providers>
          {children}
        </Providers>
        <Toaster position="bottom-center" toastOptions={{
          style: { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground)' },
        }} />
      </body>
    </html>
  );
}

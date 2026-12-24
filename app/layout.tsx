import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karta — smart context menu for restaurants in Dénia",
  description:
    "Companion to the printed menu: clear dish descriptions, spice and kid-friendly filters, verified allergen statuses (EU Reg 1169/2011), and AI handoff without hallucinations.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-bg text-text antialiased">
        {children}
      </body>
    </html>
  );
}

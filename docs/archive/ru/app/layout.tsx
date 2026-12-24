import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karta — контекстное меню для ресторанов Дении",
  description:
    "Компаньон к бумажному меню: понятные описания блюд на русском, фильтры по остроте и детям, проверенные статусы аллергенов (EU Reg 1169/2011) и чат без галлюцинаций.",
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
    <html lang="ru">
      <body className="min-h-dvh bg-bg text-text antialiased">
        {children}
      </body>
    </html>
  );
}

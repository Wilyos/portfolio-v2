import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Empaques Kraft | Catálogo de Empaques Personalizables",
  description:
    "Más de 12 referencias de empaques en papel kraft personalizables en 1 color o multicolor. Cotiza fácil por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-kraft-dark">{children}</body>
    </html>
  );
}

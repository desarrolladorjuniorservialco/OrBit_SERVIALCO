import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OrBit · Bitácora Digital de Telecomunicaciones",
  description:
    "Sistema premium de gestión y seguimiento para contratos de redes neutras de fibra óptica y telecomunicaciones.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}

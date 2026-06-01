import type React from "react";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-bg-canvas text-text-strong transition-colors duration-200">
      {/* Barra de Navegación Lateral (Sidebar) */}
      <Sidebar />

      {/* Contenido Principal con desplazamiento */}
      <div className="flex flex-col min-h-screen lg:pl-64">
        {/* Cabecera Interactiva (Header) */}
        <Header />

        {/* Área de Trabajo de las Ventanas */}
        <main className="flex-1 p-6 lg:p-8 animate-fade-in">
          <div className="max-w-7xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

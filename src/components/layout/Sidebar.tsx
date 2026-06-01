"use client";

import {
  Activity,
  BookOpen,
  ClipboardList,
  Cpu,
  Map,
  Network,
  Radio,
  Route as RouteIcon,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";
import { useSidebarStore } from "@/stores/sidebarStore";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  description: string;
}

const menuItems: SidebarItem[] = [
  {
    name: "F01: Encuestas",
    href: "/encuestas",
    icon: ClipboardList,
    description: "Viabilidad de rutas y predios",
  },
  {
    name: "F02: Infraestructura",
    href: "/infraestructura",
    icon: Network,
    description: "Levantamiento de postes y cámaras",
  },
  {
    name: "F03: TSS Nodos",
    href: "/tss-nodos",
    icon: Radio,
    description: "Technical Site Survey de sitios",
  },
  {
    name: "F04: Pruebas MAAT",
    href: "/pruebas-maat",
    icon: Zap,
    description: "Medición de Malla a Tierra",
  },
  {
    name: "F06: Enrutamiento",
    href: "/enrutamiento",
    icon: RouteIcon,
    description: "Trazados de Fibra Óptica",
  },
  {
    name: "F07: Instalaciones",
    href: "/instalaciones",
    icon: Cpu,
    description: "Montaje de equipos activos",
  },
  {
    name: "Mapa de Red",
    href: "/mapa-red",
    icon: Map,
    description: "Visualización geográfica",
  },
  {
    name: "Bitácora General",
    href: "/bitacora",
    icon: BookOpen,
    description: "Anotaciones de campo",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { mobileOpen, closeMobile } = useSidebarStore();

  return (
    <>
      {/* Backdrop para móviles */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar Contenedor */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 border-r border-divider/10 bg-navy-deep text-sidebar-text transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header del Sidebar */}
        <div className="flex items-center justify-between h-16 px-6 bg-[#041e40] text-white">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-green-success/20 text-green-success">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <span className="font-nunito text-lg font-extrabold tracking-wider uppercase text-white">
              OrBit
            </span>
          </div>
          {/* Botón cerrar para móvil */}
          <button
            onClick={closeMobile}
            className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info de Empresa/Contrato Muted */}
        <div className="px-6 py-4 border-b border-divider/10 bg-[#041e40]/40">
          <div className="font-nunito text-[11px] uppercase tracking-wider text-white/40">
            Contrato Activo
          </div>
          <div className="text-sm font-semibold truncate text-white/90">
            FIBRA-NEUTRA-2026
          </div>
          <div className="text-[11px] text-white/50">
            SERVIALCO Telecomunicaciones
          </div>
        </div>

        {/* Menú de Items */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className={`group relative flex items-center gap-3 px-4 py-3 rounded-md font-sans text-sm font-medium transition-expo active-press ${
                  isActive
                    ? "bg-navy-mid text-white"
                    : "hover:bg-white/5 hover:text-white text-white/75"
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive
                      ? "text-green-success"
                      : "text-white/50 group-hover:text-white/80"
                  }`}
                />
                <div className="flex flex-col min-w-0">
                  <span className="truncate">{item.name}</span>
                  <span
                    className={`text-[10px] truncate leading-none ${
                      isActive
                        ? "text-white/70"
                        : "text-white/40 group-hover:text-white/60"
                    }`}
                  >
                    {item.description}
                  </span>
                </div>

                {/* Franja verde lateral de acento (Toggle Hint) */}
                {isActive && (
                  <div className="absolute right-0 top-1/4 bottom-1/4 w-[3px] rounded-l bg-green-success" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer del Sidebar */}
        <div className="p-4 border-t border-divider/10 bg-[#041e40]/30 text-center font-nunito text-[10px] uppercase tracking-wider text-white/30">
          v1.0.0 · © 2026 SERVIALCO
        </div>
      </aside>
    </>
  );
}

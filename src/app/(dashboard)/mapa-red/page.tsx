"use client";

import { Compass, Globe, MapPin, RefreshCw } from "lucide-react";
import React from "react";

export default function MapaRedPage() {
  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <span className="font-nunito text-xs font-semibold text-navy-bright uppercase tracking-wider">
          Geolocalización
        </span>
        <h2 className="font-sans text-2xl font-bold text-text-strong">
          Mapa de Ejecución de Red
        </h2>
        <p className="font-sans text-sm text-text-subtle">
          Visualización en tiempo real de nodos centrales, rooftops y trazados
          de fibra óptica sincronizados desde QField.
        </p>
      </div>

      {/* KPIs de Red */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-navy-mid" />
          <div className="font-nunito text-[10px] text-text-subtle uppercase tracking-wider">
            Nodos Totales
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1">
            12 Nodos
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            Georreferenciados
          </div>
        </div>

        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-green-success" />
          <div className="font-nunito text-[10px] text-text-subtle uppercase tracking-wider">
            Fibra Tendida
          </div>
          <div className="font-nunito text-2xl font-extrabold text-[#3d7a1a] mt-1">
            15.27 km
          </div>
          <div className="font-sans text-[11px] text-green-success font-semibold">
            Trazado aéreo y canalizado
          </div>
        </div>

        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-amber-warning" />
          <div className="font-nunito text-[10px] text-text-subtle uppercase tracking-wider">
            Enlace Activos
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1">
            4 Enlaces
          </div>
          <div className="font-sans text-[11px] text-text-subtle font-medium">
            Bajo pruebas de ping
          </div>
        </div>

        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-purple-accent" />
          <div className="font-nunito text-[10px] text-text-subtle uppercase tracking-wider">
            Último Sync
          </div>
          <div className="font-nunito text-lg font-bold text-text-strong mt-2 flex items-center gap-1.5 font-mono">
            <RefreshCw className="w-4 h-4 text-purple-accent animate-spin" />
            Hoy, 05:00 AM
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            GitHub Actions Sync
          </div>
        </div>
      </div>

      {/* Contenedor del Mapa (Diseño premium con SVG interactivo para evitar fallos de Leaflet en server/SSG) */}
      <div className="rounded-lg border border-divider bg-bg-surface shadow-md p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-divider pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-navy-mid animate-spin-slow" />
            <h3 className="font-sans text-sm font-bold text-text-strong">
              Topología Geográfica de la Red Neutra
            </h3>
          </div>
          <div className="flex gap-2 text-[10px] font-semibold font-nunito uppercase">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0d4d9b]" /> Nodo
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7ac943]" /> Fibra
            </span>
          </div>
        </div>

        {/* Simulación del mapa geográfico usando SVG con topología de Suba/Chicó */}
        <div className="relative w-full aspect-video md:aspect-[21/9] rounded-lg overflow-hidden border border-divider bg-[#040e21]">
          <svg
            className="w-full h-full"
            viewBox="0 0 800 350"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Grid de fondo */}
            <defs>
              <pattern
                id="map-grid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(255,255,255,0.03)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#map-grid)" />

            {/* Vías / Calles del sector */}
            <path
              d="M 50,50 L 750,50 M 50,150 L 750,150 M 50,280 L 750,280"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="4"
              strokeDasharray="5,5"
              fill="none"
            />
            <path
              d="M 120,20 L 120,330 M 400,20 L 400,330 M 680,20 L 680,330"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="4"
              strokeDasharray="5,5"
              fill="none"
            />

            {/* Trazados de Fibra Óptica (F06 Enrutamiento) */}
            {/* Anillo Principal */}
            <path
              d="M 120,50 Q 260,30 400,150 T 680,280"
              stroke="#7ac943"
              strokeWidth="3.5"
              fill="none"
              strokeDasharray="8,4"
              className="animate-[dash_10s_linear_infinite]"
            />
            {/* Ramal Usaquén */}
            <path
              d="M 400,150 Q 540,120 680,50"
              stroke="#1e88e5"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="4,4"
            />
            {/* Ramal Usme */}
            <path
              d="M 120,50 L 120,280 L 400,280"
              stroke="#f59e0b"
              strokeWidth="2.5"
              fill="none"
            />

            {/* Marcadores de Nodos (F03 TSS Nodos) */}
            {/* Nodo Central Suba */}
            <g transform="translate(120,50)" className="cursor-pointer">
              <circle
                r="12"
                fill="rgba(13,77,155,0.2)"
                stroke="#0d4d9b"
                strokeWidth="2"
              />
              <circle r="5" fill="#0d4d9b" />
              <text
                x="18"
                y="4"
                fill="white"
                fontSize="9"
                fontFamily="Inter"
                fontWeight="bold"
              >
                Nodo Central Suba
              </text>
            </g>

            {/* Nodo RoofTop Chicó */}
            <g transform="translate(400,150)" className="cursor-pointer">
              <circle
                r="12"
                fill="rgba(13,77,155,0.2)"
                stroke="#0d4d9b"
                strokeWidth="2"
              />
              <circle r="5" fill="#0d4d9b" />
              <text
                x="18"
                y="4"
                fill="white"
                fontSize="9"
                fontFamily="Inter"
                fontWeight="bold"
              >
                Nodo RoofTop Chicó
              </text>
            </g>

            {/* Nodo Cabinet Usaquén */}
            <g transform="translate(680,50)" className="cursor-pointer">
              <circle
                r="12"
                fill="rgba(13,77,155,0.2)"
                stroke="#0d4d9b"
                strokeWidth="2"
              />
              <circle r="5" fill="#0d4d9b" />
              <text
                x="-120"
                y="4"
                fill="white"
                fontSize="9"
                fontFamily="Inter"
                fontWeight="bold"
              >
                Nodo Cabinet Usaquén
              </text>
            </g>

            {/* Nodo Sur Usme */}
            <g transform="translate(120,280)" className="cursor-pointer">
              <circle
                r="12"
                fill="rgba(245,158,11,0.2)"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <circle r="5" fill="#f59e0b" />
              <text
                x="18"
                y="4"
                fill="white"
                fontSize="9"
                fontFamily="Inter"
                fontWeight="bold"
              >
                GreenField Usme (En Construcción)
              </text>
            </g>

            {/* Nodo Sur Central */}
            <g transform="translate(400,280)" className="cursor-pointer">
              <circle
                r="10"
                fill="rgba(255,255,255,0.1)"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1.5"
              />
              <circle r="3" fill="rgba(255,255,255,0.5)" />
              <text
                x="18"
                y="4"
                fill="rgba(255,255,255,0.6)"
                fontSize="9"
                fontFamily="Inter"
              >
                Nodo Sur Central
              </text>
            </g>
          </svg>

          {/* Caja Flotante de Leyenda */}
          <div className="absolute bottom-4 left-4 p-3 bg-[#041e40]/90 border border-divider/10 rounded-lg text-white font-sans text-[10px] space-y-1.5 shadow-lg backdrop-blur-sm">
            <h4 className="font-bold border-b border-white/10 pb-1 mb-1">
              Estado de la Red
            </h4>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0d4d9b]" /> Nodos
              Principales
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" /> Sitios en
              Levantamiento
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#7ac943]" /> Tendido
              Aprobado (Green)
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-[#1e88e5] inline-block" /> Ramales
              de Conexión
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

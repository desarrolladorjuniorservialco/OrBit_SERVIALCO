"use client";

import {
  BookOpen,
  Calendar,
  Send,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import type { AnotacionGeneral } from "@/types/database";

export default function BitacoraPage() {
  const [annotations, setAnnotations] = useState<AnotacionGeneral[]>([
    {
      id: "a-1",
      contrato_id: "FIBRA-NEUTRA-2026",
      contenido:
        "Se completa la fusión de hilos en la recámara de empalme N° 12. Atenuación promedio medida con OTDR de 0.02 dB, dentro del umbral de calidad contractual de 0.05 dB.",
      usuario_nombre: "Ing. Carlos Mendoza",
      usuario_rol: "supervisión",
      usuario_empresa: "Interventoría VialCo",
      creado_en: "2026-05-28T09:30:00Z",
    },
    {
      id: "a-2",
      contrato_id: "FIBRA-NEUTRA-2026",
      contenido:
        "Inicia excavación de zanja para canalización subterránea de fibra óptica en el sector de Chicó. Se realiza coordinación previa con acueducto y gas para evitar interferencias de redes.",
      usuario_nombre: "Victor Pulido",
      usuario_rol: "admin",
      usuario_empresa: "SERVIALCO Telecomunicaciones",
      creado_en: "2026-05-25T14:15:00Z",
    },
    {
      id: "a-3",
      contrato_id: "FIBRA-NEUTRA-2026",
      contenido:
        "Reunión social exitosa con la junta del Condominio Altavista. Se acordó el paso de fibra aérea por los postes perimetrales a cambio del soporte de viabilidad técnica y mantenimiento de acometida.",
      usuario_nombre: "Liliana Gómez",
      usuario_rol: "operativo",
      usuario_empresa: "SERVIALCO Campo",
      creado_en: "2026-05-20T11:00:00Z",
    },
  ]);

  const [newContent, setNewContent] = useState("");

  const handleAddAnnotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const newAnno: AnotacionGeneral = {
      id: `a-${Date.now()}`,
      contrato_id: "FIBRA-NEUTRA-2026",
      contenido: newContent,
      usuario_nombre: "Victor Pulido",
      usuario_rol: "admin",
      usuario_empresa: "SERVIALCO Telecomunicaciones",
      creado_en: new Date().toISOString(),
    };

    setAnnotations([newAnno, ...annotations]);
    setNewContent("");
  };

  const handleDeleteAnnotation = (id: string) => {
    setAnnotations(annotations.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <span className="font-nunito text-xs font-semibold text-navy-bright uppercase tracking-wider">
          Bitácora Digital
        </span>
        <h2 className="font-sans text-2xl font-bold text-text-strong">
          Bitácora General de Contrato
        </h2>
        <p className="font-sans text-sm text-text-subtle">
          Registro oficial y auditoría de eventos de ingeniería, contingencias y
          coordinaciones en campo.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Formulario Nueva Anotación */}
        <div className="w-full lg:w-80 rounded-lg border border-divider bg-bg-surface shadow-md p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-divider pb-3">
            <BookOpen className="w-5 h-5 text-navy-mid" />
            <h3 className="font-sans text-sm font-bold text-text-strong">
              Nueva Anotación
            </h3>
          </div>

          <form onSubmit={handleAddAnnotation} className="space-y-4">
            <div className="space-y-1">
              <label className="font-sans text-[10px] text-text-subtle uppercase block">
                Contenido del Reporte
              </label>
              <textarea
                rows={5}
                required
                placeholder="Describa de manera objetiva los avances, problemas o eventos ocurridos en campo..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full p-2.5 border border-divider rounded-md font-sans text-xs bg-bg-surface text-text-strong focus:outline-none focus:border-navy-mid focus:ring-2 focus:ring-navy-mid/15 leading-relaxed"
              />
            </div>

            <div className="p-3 bg-bg-canvas/50 border border-divider rounded text-[10px] font-sans text-text-subtle space-y-1">
              <div className="flex items-center gap-1.5 text-text-strong font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-green-success" />
                Identidad Verificada
              </div>
              <p>
                El trigger de base de datos auto-completará su nombre y rol para
                evitar falsificación.
              </p>
              <p className="font-bold text-navy-mid mt-1">
                Autor: Victor Pulido (Admin)
              </p>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full h-10 rounded-md bg-navy-mid hover:bg-navy-mid/95 text-white font-sans text-xs font-semibold active-press transition-expo"
            >
              <Send className="w-3.5 h-3.5" />
              Asentar en Bitácora
            </button>
          </form>
        </div>

        {/* Feed de Anotaciones Cronológicas */}
        <div className="flex-1 w-full space-y-4">
          <h3 className="font-nunito text-[11px] font-bold text-text-subtle uppercase tracking-wider">
            Historial Cronológico de Anotaciones
          </h3>

          <div className="space-y-4">
            {annotations.map((anno) => {
              let badgeColor = "bg-text-subtle/10 text-text-subtle";
              if (anno.usuario_rol === "admin")
                badgeColor = "bg-red-danger/10 text-red-danger";
              if (anno.usuario_rol === "supervisión")
                badgeColor = "bg-amber-warning/10 text-amber-warning";
              if (anno.usuario_rol === "encargado")
                badgeColor = "bg-green-success/10 text-[#3d7a1a]";

              return (
                <div
                  key={anno.id}
                  className="relative p-5 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden transition-all duration-300"
                >
                  {/* Meta de Autor */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-divider pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-navy-mid/10 text-navy-mid">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-sans text-xs font-bold text-text-strong flex items-center gap-2">
                          {anno.usuario_nombre}
                          <span
                            className={`px-1.5 py-0.5 rounded-sm text-[8px] font-nunito uppercase font-bold tracking-wider ${badgeColor}`}
                          >
                            {anno.usuario_rol}
                          </span>
                        </div>
                        <div className="font-sans text-[10px] text-text-subtle">
                          {anno.usuario_empresa}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] font-sans text-text-subtle">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(anno.creado_en).toLocaleString("es-CO")}
                      </span>

                      {anno.usuario_nombre === "Victor Pulido" && (
                        <button
                          onClick={() => handleDeleteAnnotation(anno.id)}
                          className="p-1 rounded text-text-subtle hover:text-red-danger hover:bg-red-danger/10 transition-expo"
                          title="Eliminar Anotación"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Contenido Anotación */}
                  <p className="font-sans text-xs text-text-strong leading-relaxed whitespace-pre-line">
                    {anno.contenido}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

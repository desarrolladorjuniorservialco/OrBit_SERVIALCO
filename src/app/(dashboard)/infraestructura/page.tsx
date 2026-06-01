"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF02 } from "@/lib/mockData";
import type { FormularioF02 } from "@/types/database";

export default function InfraestructuraPage() {
  const headers = [
    "Zona",
    "Dirección",
    "Tipo Poste",
    "Canalización Existente",
    "Estado",
  ];

  const renderRowCells = (record: FormularioF02) => (
    <>
      <td className="px-4 py-3 text-text-strong">{record.zona}</td>
      <td className="px-4 py-3 text-text-strong truncate max-w-[150px]">
        {record.direccion}
      </td>
      <td className="px-4 py-3 font-mono">{record.tipo_poste || "N/A"}</td>
      <td className="px-4 py-3 font-bold">
        {record.canalizacion_existente ? "SÍ" : "NO"}
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.estado_infraestructura === "BUENO"
              ? "bg-green-success/15 text-[#3d7a1a]"
              : record.estado_infraestructura === "REGULAR"
                ? "bg-amber-warning/15 text-[#92400e]"
                : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.estado_infraestructura}
        </span>
      </td>
    </>
  );

  const renderDetailsList = (record: FormularioF02) => (
    <>
      <dt className="text-text-subtle">Zona / Sector:</dt>
      <dd className="font-semibold text-text-strong">{record.zona}</dd>

      <dt className="text-text-subtle">Dirección:</dt>
      <dd className="font-semibold text-text-strong">{record.direccion}</dd>

      <dt className="text-text-subtle">Tipo Poste:</dt>
      <dd className="text-text-strong">{record.tipo_poste || "No aplica"}</dd>

      <dt className="text-text-subtle">Altura:</dt>
      <dd className="text-text-strong">
        {record.altura_poste ? `${record.altura_poste} metros` : "No aplica"}
      </dd>

      <dt className="text-text-subtle">Canalización:</dt>
      <dd className="font-bold text-text-strong">
        {record.canalizacion_existente ? "Existente" : "No existente"}
      </dd>

      <dt className="text-text-subtle">Estado Físico:</dt>
      <dd className="font-bold text-text-strong">
        {record.estado_infraestructura}
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF02>
      title="F02: Levantamiento de Infraestructura"
      description="Inspección detallada de postes, apoyos aéreos de red, canalizaciones y ducterías existentes en la ruta."
      initialRecords={mockF02}
      formType="F02"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

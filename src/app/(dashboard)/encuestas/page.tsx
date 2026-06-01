"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF01 } from "@/lib/mockData";
import type { FormularioF01 } from "@/types/database";

export default function EncuestasPage() {
  const headers = [
    "Tramo Vial / Ubicación",
    "Propietario Predio",
    "Viab. Técnica",
    "Viab. Social",
  ];

  const renderRowCells = (record: FormularioF01) => (
    <>
      <td className="px-4 py-3 text-text-strong truncate max-w-[150px]">
        {record.tramo_via}
      </td>
      <td className="px-4 py-3 text-text-strong truncate max-w-[120px]">
        {record.propietario}
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.viabilidad_tecnica
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.viabilidad_tecnica ? "APTO" : "NO APTO"}
        </span>
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.viabilidad_social
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.viabilidad_social ? "APTO" : "NO APTO"}
        </span>
      </td>
    </>
  );

  const renderDetailsList = (record: FormularioF01) => (
    <>
      <dt className="text-text-subtle">Tramo / Vía:</dt>
      <dd className="font-semibold text-text-strong">{record.tramo_via}</dd>

      <dt className="text-text-subtle">Propietario:</dt>
      <dd className="font-semibold text-text-strong">{record.propietario}</dd>

      <dt className="text-text-subtle">Contacto:</dt>
      <dd className="text-text-strong">{record.contacto}</dd>

      <dt className="text-text-subtle">V. Técnica:</dt>
      <dd className="font-bold text-text-strong">
        {record.viabilidad_tecnica ? "APTA" : "NO APTA"}
      </dd>

      <dt className="text-text-subtle">V. Social:</dt>
      <dd className="font-bold text-text-strong">
        {record.viabilidad_social ? "APTA" : "NO APTA"}
      </dd>

      <dt className="text-text-subtle col-span-2 mt-2">
        Observación de Campo:
      </dt>
      <dd className="col-span-2 text-text-strong bg-bg-canvas/50 p-2 rounded text-[11px] leading-relaxed">
        {record.observaciones_campo || "Sin observaciones."}
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF01>
      title="F01: Encuestas de Viabilidad"
      description="Monitoreo de viabilidad de rutas, negociaciones prediales y concertación con juntas de acción comunal."
      initialRecords={mockF01}
      formType="F01"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

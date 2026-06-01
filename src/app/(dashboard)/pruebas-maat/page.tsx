"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF04 } from "@/lib/mockData";
import type { FormularioF04 } from "@/types/database";

export default function PruebasMaatPage() {
  const headers = [
    "Sitio / Nodo",
    "Resistencia (Ω)",
    "Suelo Tipo",
    "Telurómetro Calib.",
    "Aprobado RETIE",
  ];

  const renderRowCells = (record: FormularioF04) => (
    <>
      <td className="px-4 py-3 text-text-strong font-semibold">
        {record.sitio_id}
      </td>
      <td className="px-4 py-3 text-text-strong font-bold font-mono">
        {record.resistencia_ohm} Ω
      </td>
      <td className="px-4 py-3 text-text-strong">{record.suelo_tipo}</td>
      <td className="px-4 py-3 font-mono">{record.calibracion_telurometro}</td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.aprobado_maat
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.aprobado_maat ? "RETIE OK" : "NO CUMPLE"}
        </span>
      </td>
    </>
  );

  const renderDetailsList = (record: FormularioF04) => (
    <>
      <dt className="text-text-subtle">Sitio ID:</dt>
      <dd className="font-semibold text-text-strong">{record.sitio_id}</dd>

      <dt className="text-text-subtle">Resistencia Malla:</dt>
      <dd className="font-bold text-navy-mid font-mono">
        {record.resistencia_ohm} Ohmios (Ω)
      </dd>

      <dt className="text-text-subtle">Tipo Suelo:</dt>
      <dd className="text-text-strong">{record.suelo_tipo}</dd>

      <dt className="text-text-subtle">Telurómetro:</dt>
      <dd className="font-mono text-text-strong">
        {record.calibracion_telurometro}
      </dd>

      <dt className="text-text-subtle">Certificación RETIE:</dt>
      <dd className="font-bold text-text-strong">
        {record.aprobado_maat
          ? "Certificación Aprobada"
          : "Fuera de rango (Mayor a 10Ω)"}
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF04>
      title="F04: Sistemas de Puesta a Tierra (MAAT)"
      description="Certificación y registro de mediciones de resistencia eléctrica en mallas de puesta a tierra de los nodos."
      initialRecords={mockF04}
      formType="F04"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

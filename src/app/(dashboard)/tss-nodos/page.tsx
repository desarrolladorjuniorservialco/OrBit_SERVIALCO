"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF03 } from "@/lib/mockData";
import type { FormularioF03 } from "@/types/database";

export default function TssNodosPage() {
  const headers = [
    "Nombre Sitio",
    "Tipo Sitio",
    "Coordenadas GPS",
    "Viab. Eléctrica",
    "Espacio Disponible",
  ];

  const renderRowCells = (record: FormularioF03) => (
    <>
      <td className="px-4 py-3 text-text-strong font-semibold">
        {record.nombre_sitio}
      </td>
      <td className="px-4 py-3 text-text-strong">{record.tipo_sitio}</td>
      <td className="px-4 py-3 font-mono text-xs">{record.coordenadas_gps}</td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.viabilidad_electrica
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.viabilidad_electrica ? "SÍ" : "NO"}
        </span>
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.espacio_disponible
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.espacio_disponible ? "DISPONIBLE" : "SIN ESPACIO"}
        </span>
      </td>
    </>
  );

  const renderDetailsList = (record: FormularioF03) => (
    <>
      <dt className="text-text-subtle">Nombre Sitio:</dt>
      <dd className="font-semibold text-text-strong">{record.nombre_sitio}</dd>

      <dt className="text-text-subtle">Tipo Sitio:</dt>
      <dd className="font-semibold text-text-strong">{record.tipo_sitio}</dd>

      <dt className="text-text-subtle">Coordenadas:</dt>
      <dd className="font-mono text-text-strong">{record.coordenadas_gps}</dd>

      <dt className="text-text-subtle">Viab. Eléctrica:</dt>
      <dd className="font-bold text-text-strong">
        {record.viabilidad_electrica ? "Aptitud Eléctrica" : "Sin acometida"}
      </dd>

      <dt className="text-text-subtle">Espacio Rack:</dt>
      <dd className="font-bold text-text-strong">
        {record.espacio_disponible ? "Apto para Rack" : "Sin espacio"}
      </dd>

      <dt className="text-text-subtle">Altura Torre Req.:</dt>
      <dd className="text-text-strong">
        {record.altura_torre_requerida
          ? `${record.altura_torre_requerida} m`
          : "No requiere"}
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF03>
      title="F03: Technical Site Survey (TSS)"
      description="Estudios técnicos detallados en cuartos y predios destinados a nodos de distribución y concentración de red."
      initialRecords={mockF03}
      formType="F03"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

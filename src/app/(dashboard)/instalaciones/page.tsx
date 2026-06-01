"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF07 } from "@/lib/mockData";
import type { FormularioF07 } from "@/types/database";

export default function InstalacionesPage() {
  const headers = [
    "Nodo / Sitio",
    "Gabinete Modelo",
    "Equipos Instalados",
    "Energizado",
    "Pruebas Ping",
  ];

  const renderRowCells = (record: FormularioF07) => (
    <>
      <td className="px-4 py-3 text-text-strong font-semibold">
        {record.sitio_id}
      </td>
      <td className="px-4 py-3 text-text-strong font-mono">
        {record.gabinete_modelo || "N/A"}
      </td>
      <td className="px-4 py-3 text-text-strong truncate max-w-[160px]">
        {record.equipos_instalados.join(", ")}
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.energizado
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.energizado ? "CON ENERGÍA" : "SIN ENERGÍA"}
        </span>
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
            record.pruebas_conectividad
              ? "bg-green-success/15 text-[#3d7a1a]"
              : "bg-red-danger/15 text-red-danger"
          }`}
        >
          {record.pruebas_conectividad ? "PING OK" : "SIN PING"}
        </span>
      </td>
    </>
  );

  const renderDetailsList = (record: FormularioF07) => (
    <>
      <dt className="text-text-subtle">Sitio ID:</dt>
      <dd className="font-semibold text-text-strong">{record.sitio_id}</dd>

      <dt className="text-text-subtle">Gabinete Modelo:</dt>
      <dd className="font-semibold font-mono text-text-strong">
        {record.gabinete_modelo || "No aplica"}
      </dd>

      <dt className="text-text-subtle">Energizado:</dt>
      <dd className="font-bold text-text-strong">
        {record.energizado
          ? "Alimentación Eléctrica Activa"
          : "Falta energización"}
      </dd>

      <dt className="text-text-subtle">Pruebas Ping:</dt>
      <dd className="font-bold text-text-strong">
        {record.pruebas_conectividad
          ? "Ping Conectado 100%"
          : "Sin tráfico de datos"}
      </dd>

      <dt className="text-text-subtle col-span-2 mt-2">
        Equipos Activos Instalados:
      </dt>
      <dd className="col-span-2 text-text-strong bg-bg-canvas/50 p-2 rounded text-[11px] leading-relaxed">
        <ul className="list-disc pl-4 space-y-1">
          {record.equipos_instalados.map((eq) => (
            <li key={eq}>{eq}</li>
          ))}
        </ul>
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF07>
      title="F07: Montaje de Equipamiento Activo"
      description="Inspección de montaje de gabinetes de distribución, rectificadores, cargadores, baterías y equipos activos de red."
      initialRecords={mockF07}
      formType="F07"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

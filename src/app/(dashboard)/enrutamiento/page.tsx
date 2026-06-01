"use client";

import React from "react";
import { TelecomPage } from "@/components/pages/TelecomPage";
import { mockF06 } from "@/lib/mockData";
import type { FormularioF06 } from "@/types/database";

export default function EnrutamientoPage() {
  const headers = [
    "Segmento Red",
    "Origen Nodo",
    "Destino Nodo",
    "Capacidad (Hilos)",
    "Tendido Tipo",
    "Longitud (m)",
  ];

  const renderRowCells = (record: FormularioF06) => (
    <>
      <td className="px-4 py-3 text-text-strong font-semibold truncate max-w-[130px]">
        {record.segmento}
      </td>
      <td className="px-4 py-3 text-text-strong truncate max-w-[100px]">
        {record.origen_nodo}
      </td>
      <td className="px-4 py-3 text-text-strong truncate max-w-[100px]">
        {record.destino_nodo}
      </td>
      <td className="px-4 py-3 font-mono font-bold text-center">
        {record.hilos_cantidad} FO
      </td>
      <td className="px-4 py-3 font-semibold text-[10px] text-navy-bright">
        {record.tipo_tendido}
      </td>
      <td className="px-4 py-3 font-mono text-right">{record.longitud_m} m</td>
    </>
  );

  const renderDetailsList = (record: FormularioF06) => (
    <>
      <dt className="text-text-subtle">Segmento:</dt>
      <dd className="font-semibold text-text-strong">{record.segmento}</dd>

      <dt className="text-text-subtle">Nodo Origen:</dt>
      <dd className="font-semibold text-text-strong">{record.origen_nodo}</dd>

      <dt className="text-text-subtle">Nodo Destino:</dt>
      <dd className="font-semibold text-text-strong">{record.destino_nodo}</dd>

      <dt className="text-text-subtle">Capacidad Fibra:</dt>
      <dd className="font-bold text-text-strong font-mono">
        {record.hilos_cantidad} Hilos ópticos
      </dd>

      <dt className="text-text-subtle">Tipo Tendido:</dt>
      <dd className="font-bold text-text-strong">{record.tipo_tendido}</dd>

      <dt className="text-text-subtle">Longitud:</dt>
      <dd className="font-mono text-text-strong">
        {record.longitud_m} metros lineales
      </dd>
    </>
  );

  return (
    <TelecomPage<FormularioF06>
      title="F06: Tendido y Enrutamiento de Fibra"
      description="Seguimiento detallado a tendidos de cables de fibra óptica aéreos y subterráneos, empalmes y fusiones."
      initialRecords={mockF06}
      formType="F06"
      tableHeaders={headers}
      renderRowCells={renderRowCells}
      renderDetailsList={renderDetailsList}
    />
  );
}

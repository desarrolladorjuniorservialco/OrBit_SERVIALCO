"use client";

import {
  AlertTriangle,
  ArrowLeftRight,
  Calendar,
  CheckCircle,
  FileSpreadsheet,
  FileText,
  Filter,
  History,
  Image as ImageIcon,
  Search,
  User,
  X,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockFotos } from "@/lib/mockData";
import type { FormStatus, FormularioBase } from "@/types/database";

interface TelecomPageProps<T extends FormularioBase> {
  title: string;
  description: string;
  initialRecords: T[];
  formType: "F01" | "F02" | "F03" | "F04" | "F06" | "F07";
  tableHeaders: string[];
  renderRowCells: (record: T) => React.ReactNode;
  renderDetailsList: (record: T) => React.ReactNode;
}

export function TelecomPage<T extends FormularioBase>({
  title,
  description,
  initialRecords,
  formType,
  tableHeaders,
  renderRowCells,
  renderDetailsList,
}: TelecomPageProps<T>) {
  const [records, setRecords] = useState<T[]>(initialRecords);
  const [selectedRecord, setSelectedRecord] = useState<T | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("TODOS");

  // Aprobaciones temporales en cliente (Interactive workflow)
  const [comment, setComment] = useState("");

  // Filtrado de registros
  const filteredRecords = records.filter((rec) => {
    const matchesSearch = rec.folio
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      statusFilter === "TODOS" || rec.estado === statusFilter;
    return matchesSearch && matchesFilter;
  });

  // Contadores KPI
  const countTotal = records.length;
  const countAprobado = records.filter((r) => r.estado === "APROBADO").length;
  const countRevisado = records.filter((r) => r.estado === "REVISADO").length;
  const countDevuelto = records.filter((r) => r.estado === "DEVUELTO").length;
  const countBorrador = records.filter((r) => r.estado === "BORRADOR").length;

  // Obtener fotos asociadas
  const recordPhotos = selectedRecord
    ? mockFotos.filter((f) => f.folio === selectedRecord.folio)
    : [];

  // Manejar cambio de estado (Simulación)
  const handleStatusChange = (newStatus: FormStatus) => {
    if (!selectedRecord) return;

    // Actualizar la lista en memoria
    const updated = records.map((rec) => {
      if (rec.id === selectedRecord.id) {
        const nextRec = {
          ...rec,
          estado: newStatus,
          inmutable: newStatus === "APROBADO",
          fecha_encargado:
            newStatus === "APROBADO"
              ? new Date().toISOString()
              : rec.fecha_encargado,
          obs_supervision:
            newStatus === "REVISADO" ? comment : rec.obs_supervision,
          obs_encargado: newStatus === "APROBADO" ? comment : rec.obs_encargado,
        };
        setSelectedRecord(nextRec);
        return nextRec;
      }
      return rec;
    });

    setRecords(updated);
    setComment("");
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-nunito text-[11px] font-bold text-navy-bright uppercase tracking-widest">
            Telecomunicaciones · {formType}
          </span>
          <h2 className="font-nunito text-2xl font-extrabold text-text-strong leading-tight mt-0.5">
            {title}
          </h2>
          <p className="font-nunito text-sm text-text-subtle mt-0.5">{description}</p>
        </div>
      </div>

      {/* Tarjetas de KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Total */}
        <div className="relative p-4 rounded-xl bg-bg-surface border border-divider shadow-sm hover-elevate overflow-hidden">
          <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-navy-mid" />
          <div className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest pl-1">
            Total
          </div>
          <div className="font-nunito text-3xl font-extrabold text-text-strong mt-1 pl-1 leading-none">
            {countTotal}
          </div>
          <div className="font-nunito text-[11px] text-text-subtle pl-1 mt-1">
            Registros en campo
          </div>
        </div>

        {/* Borrador */}
        <div className="relative p-4 rounded-xl bg-bg-surface border border-divider shadow-sm hover-elevate overflow-hidden">
          <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-text-subtle" />
          <div className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest pl-1">
            Borradores
          </div>
          <div className="font-nunito text-3xl font-extrabold text-text-strong mt-1 pl-1 leading-none">
            {countBorrador}
          </div>
          <div className="font-nunito text-[11px] text-text-subtle pl-1 mt-1">
            Sin sincronizar
          </div>
        </div>

        {/* Revisado */}
        <div className="relative p-4 rounded-xl bg-bg-surface border border-divider shadow-sm hover-elevate overflow-hidden">
          <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-amber-warning" />
          <div className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest pl-1">
            Revisados
          </div>
          <div className="font-nunito text-3xl font-extrabold text-text-strong mt-1 pl-1 leading-none">
            {countRevisado}
          </div>
          <div className="font-nunito text-[11px] text-text-subtle pl-1 mt-1">
            Pendientes Nivel 2
          </div>
        </div>

        {/* Aprobado */}
        <div className="relative p-4 rounded-xl bg-bg-surface border border-divider shadow-sm hover-elevate overflow-hidden">
          <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-green-success" />
          <div className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest pl-1">
            Aprobados
          </div>
          <div className="font-nunito text-3xl font-extrabold mt-1 pl-1 leading-none text-[#3d7a1a]">
            {countAprobado}
          </div>
          <div className="font-nunito text-[11px] text-green-success font-semibold pl-1 mt-1">
            Inmutables en BD
          </div>
        </div>

        {/* Devueltos */}
        <div className="relative p-4 rounded-xl bg-bg-surface border border-divider shadow-sm hover-elevate overflow-hidden col-span-2 lg:col-span-1">
          <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-red-danger" />
          <div className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest pl-1">
            Devueltos
          </div>
          <div className="font-nunito text-3xl font-extrabold text-red-danger mt-1 pl-1 leading-none">
            {countDevuelto}
          </div>
          <div className="font-nunito text-[11px] text-text-subtle pl-1 mt-1">
            Requieren corrección
          </div>
        </div>
      </div>

      {/* Contenido Principal + Panel Lateral */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Tabla de Registros */}
        <div className="flex-1 min-w-0 rounded-xl border border-divider bg-bg-surface shadow-sm overflow-hidden">
          {/* Cabecera de filtros */}
          <div className="px-5 py-3.5 border-b border-divider bg-bg-canvas/40 flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Buscador */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-subtle" />
              <input
                type="text"
                placeholder="Buscar por folio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-divider rounded-lg font-nunito text-xs bg-bg-surface text-text-strong placeholder:text-text-subtle/60 focus:outline-none focus:border-navy-mid focus:ring-2 focus:ring-navy-mid/15 transition-expo"
              />
            </div>

            {/* Filtro de Estado */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Filter className="w-3.5 h-3.5 text-text-subtle" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-2 px-3 border border-divider rounded-lg font-nunito text-xs bg-bg-surface text-text-strong focus:outline-none focus:border-navy-mid transition-expo"
              >
                <option value="TODOS">Todos los estados</option>
                <option value="BORRADOR">Borrador</option>
                <option value="REVISADO">Revisado</option>
                <option value="APROBADO">Aprobado</option>
                <option value="DEVUELTO">Devuelto</option>
              </select>
            </div>
          </div>

          {/* Tabla de Datos */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              {/* Header */}
              <thead>
                <tr className="bg-bg-canvas/40 border-b border-divider">
                  <th className="px-5 py-3 font-nunito text-[11px] font-bold uppercase tracking-widest text-text-subtle">
                    Folio
                  </th>
                  <th className="px-5 py-3 font-nunito text-[11px] font-bold uppercase tracking-widest text-text-subtle">
                    Estado
                  </th>
                  {tableHeaders.map((head, idx) => (
                    <th
                      key={idx}
                      className="px-5 py-3 font-nunito text-[11px] font-bold uppercase tracking-widest text-text-subtle"
                    >
                      {head}
                    </th>
                  ))}
                  <th className="px-5 py-3 font-nunito text-[11px] font-bold uppercase tracking-widest text-text-subtle text-right">
                    Creado en
                  </th>
                </tr>
              </thead>

              {/* Rows */}
              <tbody>
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((record) => {
                    const isSelected = selectedRecord?.id === record.id;
                    return (
                      <tr
                        key={record.id}
                        onClick={() => {
                          setSelectedRecord(record);
                          setComment("");
                        }}
                        className={`border-b border-divider/60 font-nunito text-xs cursor-pointer transition-colors duration-100 hover:bg-navy-mid/[0.04] ${
                          isSelected
                            ? "bg-navy-mid/[0.07] font-semibold"
                            : ""
                        }`}
                      >
                        <td className="px-5 py-3.5 text-text-strong font-bold tracking-wide">
                          {record.folio}
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={record.estado} />
                        </td>
                        {renderRowCells(record)}
                        <td className="px-5 py-3.5 text-right text-text-subtle tabular-nums">
                          {new Date(record.creado_en).toLocaleDateString(
                            "es-CO",
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={tableHeaders.length + 3}
                      className="px-5 py-16 text-center"
                    >
                      <p className="font-nunito text-sm font-semibold text-text-subtle">
                        No se encontraron registros.
                      </p>
                      <p className="font-nunito text-xs text-text-subtle/60 mt-1">
                        Ajusta los filtros o el término de búsqueda.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel de Detalle Derecho */}
        {selectedRecord ? (
          <div className="w-full lg:w-[22rem] shrink-0 rounded-xl border border-divider bg-bg-surface shadow-sm overflow-hidden">
            {/* Header del Panel */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-[#041e40] text-white">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-green-success" />
                <span className="font-nunito text-sm font-bold tracking-wide">
                  {selectedRecord.folio}
                </span>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1 rounded-md hover:bg-white/10 text-white/60 hover:text-white transition-expo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cuerpo del Panel */}
            <div className="p-5 space-y-5 max-h-[calc(100vh-14rem)] overflow-y-auto">
              {/* Sección de Estado */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-bg-canvas/60 border border-divider">
                <div className="flex flex-col">
                  <span className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest">
                    Estado Actual
                  </span>
                  <span className="font-nunito text-xs font-semibold text-text-strong mt-0.5">
                    {selectedRecord.estado === "APROBADO"
                      ? "Inmutable en BD"
                      : "Sujeto a cambios"}
                  </span>
                </div>
                <StatusBadge status={selectedRecord.estado} />
              </div>

              {/* Parámetros Específicos del Formulario */}
              <div>
                <h3 className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest mb-3">
                  Detalles del Levantamiento
                </h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 font-nunito text-xs">
                  {renderDetailsList(selectedRecord)}
                </dl>
              </div>

              {/* Registro Fotográfico */}
              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <ImageIcon className="w-3.5 h-3.5 text-navy-mid" />
                  <h3 className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest">
                    Registro Fotográfico
                  </h3>
                </div>
                {recordPhotos.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {recordPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="group relative aspect-video rounded-lg border border-divider overflow-hidden bg-bg-canvas"
                      >
                        <img
                          src={photo.foto_url}
                          alt="Campo"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                          <p className="font-nunito text-[9px] text-white leading-tight line-clamp-2">
                            {photo.observaciones ||
                              "Inspección de telecomunicaciones."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-5 border border-dashed border-divider rounded-lg bg-bg-canvas/30">
                    <ImageIcon className="w-7 h-7 text-text-subtle/30 mb-1.5" />
                    <p className="font-nunito text-[11px] text-text-subtle">
                      Sin fotografías en este folio.
                    </p>
                  </div>
                )}
              </div>

              {/* Sección de Aprobaciones / Comentarios */}
              <div className="border-t border-divider pt-5">
                {selectedRecord.estado === "APROBADO" ? (
                  <div className="p-3.5 rounded-lg bg-green-success/10 border border-green-success/20 text-[#3d7a1a] flex gap-2.5">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div className="font-nunito text-xs">
                      <p className="font-bold">Aprobado y Cerrado</p>
                      <p className="text-[11px] opacity-80 mt-0.5 leading-relaxed">
                        Validado por la Interventoría/Supervisor. Inmutable en
                        base de datos.
                      </p>
                      {selectedRecord.obs_encargado && (
                        <p className="text-[11px] mt-2 italic bg-green-success/10 px-2 py-1.5 rounded">
                          "{selectedRecord.obs_encargado}"
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <h3 className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest flex items-center gap-1.5">
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      Flujo de Aprobación por Roles
                    </h3>

                    {/* Caja de Comentarios */}
                    <div className="space-y-1.5">
                      <label className="font-nunito text-[10px] font-bold text-text-subtle uppercase tracking-widest">
                        Comentarios y Observaciones
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Escribe comentarios técnicos..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full p-2.5 border border-divider rounded-lg font-nunito text-xs bg-bg-surface text-text-strong placeholder:text-text-subtle/50 focus:outline-none focus:border-navy-mid focus:ring-2 focus:ring-navy-mid/10 transition-expo resize-none"
                      />
                    </div>

                    {/* Botones de acción */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          const nextStatus =
                            selectedRecord.estado === "BORRADOR" ||
                            selectedRecord.estado === "DEVUELTO"
                              ? "REVISADO"
                              : "APROBADO";
                          handleStatusChange(nextStatus);
                        }}
                        className="flex items-center justify-center gap-1.5 h-9 rounded-lg bg-navy-mid hover:bg-navy-deep text-white font-nunito text-xs font-bold active-press transition-expo"
                      >
                        {selectedRecord.estado === "BORRADOR" ||
                        selectedRecord.estado === "DEVUELTO"
                          ? "Marcar Revisado"
                          : "Aprobar Nivel 2"}
                      </button>

                      <button
                        onClick={() => handleStatusChange("DEVUELTO")}
                        className="flex items-center justify-center gap-1.5 h-9 rounded-lg border border-red-danger/30 bg-red-danger/8 hover:bg-red-danger/15 text-red-danger font-nunito text-xs font-bold active-press transition-expo"
                      >
                        Devolver
                      </button>
                    </div>

                    <p className="font-nunito text-[10px] text-text-subtle/60 text-center italic">
                      Simulando perfil de interventoría.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden lg:flex w-[22rem] shrink-0 h-64 flex-col items-center justify-center border border-dashed border-divider bg-bg-surface/60 rounded-xl text-text-subtle p-6 text-center">
            <FileSpreadsheet className="w-10 h-10 text-text-subtle/25 mb-3" />
            <h3 className="font-nunito text-sm font-bold text-text-strong">
              Seleccione un Registro
            </h3>
            <p className="font-nunito text-xs text-text-subtle mt-1 leading-relaxed">
              Haga clic en una fila para ver la inspección técnica de campo y
              gestionar el flujo de aprobación.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
export default TelecomPage;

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
          <span className="font-nunito text-xs font-semibold text-navy-bright uppercase tracking-wider">
            Telecomunicaciones · {formType}
          </span>
          <h2 className="font-sans text-2xl font-bold text-text-strong">
            {title}
          </h2>
          <p className="font-sans text-sm text-text-subtle">{description}</p>
        </div>
      </div>

      {/* Tarjetas de KPI (Premium accent line de 3px) */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total */}
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-navy-mid" />
          <div className="font-nunito text-[10px] font-semibold text-text-subtle uppercase tracking-wider">
            Total
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1">
            {countTotal}
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            Registros en campo
          </div>
        </div>

        {/* Borrador */}
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-text-subtle" />
          <div className="font-nunito text-[10px] font-semibold text-text-subtle uppercase tracking-wider">
            Borradores
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1">
            {countBorrador}
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            Sin sincronizar
          </div>
        </div>

        {/* Revisado */}
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-amber-warning" />
          <div className="font-nunito text-[10px] font-semibold text-text-subtle uppercase tracking-wider">
            Revisados
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1">
            {countRevisado}
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            Pendientes Nivel 2
          </div>
        </div>

        {/* Aprobado */}
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-green-success" />
          <div className="font-nunito text-[10px] font-semibold text-text-subtle uppercase tracking-wider">
            Aprobados
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1 text-[#3d7a1a]">
            {countAprobado}
          </div>
          <div className="font-sans text-[11px] text-green-success font-semibold">
            Inmutables en BD
          </div>
        </div>

        {/* Devueltos */}
        <div className="relative p-4 rounded-lg bg-bg-surface border border-divider shadow-md hover-elevate overflow-hidden col-span-2 lg:col-span-1">
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-red-danger" />
          <div className="font-nunito text-[10px] font-semibold text-text-subtle uppercase tracking-wider">
            Devueltos
          </div>
          <div className="font-nunito text-2xl font-extrabold text-text-strong mt-1 text-red-danger">
            {countDevuelto}
          </div>
          <div className="font-sans text-[11px] text-text-subtle">
            Requieren corrección
          </div>
        </div>
      </div>

      {/* Contenido Principal + Panel Lateral */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Tabla de Registros */}
        <div className="flex-1 w-full rounded-lg border border-divider bg-bg-surface shadow-md overflow-hidden">
          {/* Cabecera de filtros */}
          <div className="p-4 border-b border-divider bg-bg-canvas/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Buscador */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-subtle" />
              <input
                type="text"
                placeholder="Buscar por folio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-divider rounded-md font-sans text-xs bg-bg-surface text-text-strong focus:outline-none focus:border-navy-mid focus:ring-2 focus:ring-navy-mid/15"
              />
            </div>

            {/* Filtro de Estado */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Filter className="w-4 h-4 text-text-subtle" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-1.5 px-3 border border-divider rounded-md font-sans text-xs bg-bg-surface text-text-strong focus:outline-none focus:border-navy-mid"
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
                <tr className="bg-bg-canvas/50 border-b border-divider">
                  <th className="px-4 py-3 font-nunito text-[11px] font-bold uppercase tracking-wider text-text-subtle">
                    Folio
                  </th>
                  <th className="px-4 py-3 font-nunito text-[11px] font-bold uppercase tracking-wider text-text-subtle">
                    Estado
                  </th>
                  {tableHeaders.map((head, idx) => (
                    <th
                      key={idx}
                      className="px-4 py-3 font-nunito text-[11px] font-bold uppercase tracking-wider text-text-subtle"
                    >
                      {head}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-nunito text-[11px] font-bold uppercase tracking-wider text-text-subtle text-right">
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
                        className={`border-b border-divider font-nunito text-xs cursor-pointer transition-all duration-100 hover:bg-navy-mid/5 ${
                          isSelected ? "bg-navy-mid/10 font-medium" : ""
                        }`}
                      >
                        <td className="px-4 py-3 text-text-strong font-bold">
                          {record.folio}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={record.estado} />
                        </td>
                        {renderRowCells(record)}
                        <td className="px-4 py-3 text-right text-text-subtle font-mono">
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
                      className="px-4 py-12 text-center text-text-subtle"
                    >
                      No se encontraron registros capturados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel de Detalle Derecho (QField inspection card) */}
        {selectedRecord ? (
          <div className="w-full lg:w-96 rounded-lg border border-divider bg-bg-surface shadow-md overflow-hidden transition-all duration-300">
            {/* Header del Panel */}
            <div className="flex items-center justify-between p-4 border-b border-divider bg-[#041e40] text-white">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-green-success" />
                <span className="font-nunito text-sm font-bold">
                  {selectedRecord.folio}
                </span>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1 rounded hover:bg-white/10 text-white/70 hover:text-white transition-expo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cuerpo del Panel */}
            <div className="p-5 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Sección de Estado */}
              <div className="flex items-center justify-between p-3 rounded bg-bg-canvas/50 border border-divider">
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] text-text-subtle uppercase">
                    Estado Actual
                  </span>
                  <span className="font-sans text-xs font-semibold text-text-strong mt-0.5">
                    {selectedRecord.estado === "APROBADO"
                      ? "Inmutable en BD"
                      : "Sujeto a cambios"}
                  </span>
                </div>
                <StatusBadge status={selectedRecord.estado} />
              </div>

              {/* Parámetros Específicos del Formulario */}
              <div>
                <h3 className="font-nunito text-[11px] font-bold text-text-subtle uppercase tracking-wider mb-2">
                  Detalles del Levantamiento
                </h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 font-sans text-xs">
                  {renderDetailsList(selectedRecord)}
                </dl>
              </div>

              {/* Registro Fotográfico (Cargado de Google Drive via proxy) */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <ImageIcon className="w-4 h-4 text-navy-mid" />
                  <h3 className="font-nunito text-[11px] font-bold text-text-subtle uppercase tracking-wider">
                    Registro Fotográfico
                  </h3>
                </div>
                {recordPhotos.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {recordPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="group relative aspect-video rounded border border-divider overflow-hidden bg-bg-canvas"
                      >
                        <img
                          src={photo.foto_url}
                          alt="Campo"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1.5">
                          <p className="text-[9px] text-white leading-tight line-clamp-2">
                            {photo.observaciones ||
                              "Inspección de telecomunicaciones."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 border border-dashed border-divider rounded bg-bg-canvas/20">
                    <ImageIcon className="w-8 h-8 text-text-subtle/50 mb-1" />
                    <p className="font-sans text-[10px] text-text-subtle">
                      Sin fotografías anexas a este folio.
                    </p>
                  </div>
                )}
              </div>

              {/* Sección de Aprobaciones / Comentarios */}
              <div className="border-t border-divider pt-5">
                {selectedRecord.estado === "APROBADO" ? (
                  <div className="p-3.5 rounded bg-green-success/10 border border-green-success/20 text-[#3d7a1a] flex gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <div className="font-sans text-xs">
                      <p className="font-bold">Aprobado y Cerrado</p>
                      <p className="text-[11px] opacity-90 mt-0.5">
                        Este registro fue validado por la
                        Interventoría/Supervisor y está marcado como inmutable
                        en base de datos.
                      </p>
                      {selectedRecord.obs_encargado && (
                        <p className="text-[11px] mt-2 italic bg-white/20 p-2 rounded">
                          "{selectedRecord.obs_encargado}"
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="font-nunito text-[11px] font-bold text-text-subtle uppercase tracking-wider flex items-center gap-1.5">
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      Flujo de Aprobación por Roles
                    </h3>

                    {/* Caja de Comentarios */}
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] text-text-subtle uppercase">
                        Comentarios y Observaciones
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Escribe comentarios técnicos..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full p-2 border border-divider rounded-md font-sans text-xs bg-bg-surface text-text-strong focus:outline-none focus:border-navy-mid"
                      />
                    </div>

                    {/* Botones de acción dinámicos de acuerdo al estado */}
                    <div className="grid grid-cols-2 gap-2">
                      {/* Botón de Aprobación */}
                      <button
                        onClick={() => {
                          const nextStatus =
                            selectedRecord.estado === "BORRADOR" ||
                            selectedRecord.estado === "DEVUELTO"
                              ? "REVISADO"
                              : "APROBADO";
                          handleStatusChange(nextStatus);
                        }}
                        className="flex items-center justify-center gap-1.5 h-9 rounded-md bg-navy-mid hover:bg-navy-mid/90 text-white font-sans text-xs font-semibold active-press transition-expo"
                      >
                        {selectedRecord.estado === "BORRADOR" ||
                        selectedRecord.estado === "DEVUELTO"
                          ? "Marcar Revisado"
                          : "Aprobar (Nivel 2)"}
                      </button>

                      {/* Botón de Devolución */}
                      <button
                        onClick={() => handleStatusChange("DEVUELTO")}
                        className="flex items-center justify-center gap-1.5 h-9 rounded-md border border-red-danger/30 bg-red-danger/10 hover:bg-red-danger/20 text-red-danger font-sans text-xs font-semibold active-press transition-expo"
                      >
                        Devolver / Rechazar
                      </button>
                    </div>

                    <p className="font-sans text-[10px] text-text-subtle text-center italic mt-2">
                      Simulando perfil activo de la interventoría.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden lg:flex w-96 h-[50vh] flex-col items-center justify-center border border-dashed border-divider bg-bg-surface rounded-lg text-text-subtle p-6 text-center shadow-md">
            <FileSpreadsheet className="w-12 h-12 text-text-subtle/30 mb-2 animate-bounce" />
            <h3 className="font-sans text-sm font-semibold text-text-strong">
              Seleccione un Registro
            </h3>
            <p className="font-sans text-xs mt-1">
              Haga clic sobre cualquier fila de la tabla para ver la inspección
              técnica de campo de QField y procesar firmas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
export default TelecomPage;

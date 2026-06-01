"use client";

import React from "react";
import type { FormStatus } from "@/types/database";

interface StatusBadgeProps {
  status: FormStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let bgClass = "";
  let textClass = "";
  let borderClass = "";
  let dotClass = "";
  let labelText = status;

  switch (status) {
    case "APROBADO":
      bgClass = "bg-[#7ac943]/10";
      textClass = "text-[#3d7a1a]";
      borderClass = "border-[#7ac943]/20";
      dotClass = "bg-[#7ac943]";
      labelText = "APROBADO";
      break;
    case "REVISADO":
      bgClass = "bg-[#fffbeb]";
      textClass = "text-[#92400e]";
      borderClass = "border-[#f59e0b]/20";
      dotClass = "bg-[#f59e0b]";
      labelText = "REVISADO";
      break;
    case "DEVUELTO":
      bgClass = "bg-[#fee2e2]";
      textClass = "text-[#991b1b]";
      borderClass = "border-[#dc2626]/20";
      dotClass = "bg-[#dc2626]";
      labelText = "DEVUELTO";
      break;
    case "BORRADOR":
    default:
      bgClass = "bg-[#f1f5f9]";
      textClass = "text-[#64748b]";
      borderClass = "border-[#64748b]/20";
      dotClass = "bg-[#64748b]";
      labelText = "BORRADOR";
      break;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border ${bgClass} ${textClass} ${borderClass} font-nunito text-[11px] font-semibold tracking-wider uppercase leading-none`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
      {labelText}
    </span>
  );
}
export default StatusBadge;

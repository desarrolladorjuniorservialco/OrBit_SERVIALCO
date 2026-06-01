"use client";

import { Bell, ChevronDown, LogOut, Menu, Moon, Sun, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useSidebarStore } from "@/stores/sidebarStore";
import { useThemeStore } from "@/stores/themeStore";

export function Header() {
  const { toggleMobile } = useSidebarStore();
  const { theme, toggleTheme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Prevenir problemas de hidratación en Zustand persistente
  useEffect(() => {
    setMounted(true);
    useThemeStore.persist.rehydrate();
  }, []);

  // Aplicar clase .dark de forma reactiva al montar
  useEffect(() => {
    if (mounted) {
      const root = document.documentElement;
      if (theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [theme, mounted]);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 border-b border-divider bg-bg-surface shadow-sm transition-colors duration-200">
      {/* Sección Izquierda: Burger y Título */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleMobile}
          className="p-2 rounded-md hover:bg-divider/50 lg:hidden text-text-subtle transition-expo active-press"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:block">
          <span className="font-nunito text-[11px] font-semibold text-text-subtle uppercase tracking-widest">
            Consola de Gestión
          </span>
          <h1 className="font-nunito text-base font-extrabold text-text-strong leading-tight">
            Redes de Fibra Óptica OrBit
          </h1>
        </div>
      </div>

      {/* Sección Derecha: Acciones y Perfil */}
      <div className="flex items-center gap-4">
        {/* Toggle de Tema */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full border border-divider hover:bg-divider/40 text-text-subtle transition-expo active-press"
          title={theme === "dark" ? "Modo Claro" : "Modo Oscuro"}
        >
          {mounted && theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-warning" />
          ) : (
            <Moon className="w-4 h-4 text-navy-mid" />
          )}
        </button>

        {/* Notificaciones */}
        <button
          className="relative p-2 rounded-full border border-divider hover:bg-divider/40 text-text-subtle transition-expo active-press"
          title="Notificaciones"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-0 right-0 flex w-2 h-2 rounded-full bg-red-danger" />
        </button>

        {/* Separador */}
        <div className="h-6 w-px bg-divider" />

        {/* Perfil del Usuario Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg border border-divider hover:bg-divider/30 text-left transition-expo active-press"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-navy-mid/10 text-navy-mid font-nunito font-extrabold text-sm uppercase">
              VP
            </div>
            <div className="hidden md:flex flex-col min-w-0 pr-1">
              <span className="font-sans text-xs font-semibold text-text-strong truncate leading-tight">
                Victor Pulido
              </span>
              <span className="font-nunito text-[9px] uppercase tracking-wider text-green-success font-bold leading-none">
                Administrador
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-text-subtle transition-transform duration-200" />
          </button>

          {/* Menú Dropdown */}
          {dropdownOpen && (
            <>
              {/* Overlay invisible para cerrar */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-52 rounded-lg border border-divider bg-bg-surface p-1.5 shadow-lg z-20 transition-all duration-200">
                <div className="px-3 py-2 border-b border-divider mb-1">
                  <div className="text-xs font-semibold text-text-strong">
                    Victor Pulido
                  </div>
                  <div className="text-[10px] text-text-subtle">
                    victor@servialco.com
                  </div>
                </div>

                <button
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center w-full gap-2 px-3 py-2 text-left font-sans text-xs rounded-md text-text-strong hover:bg-divider/40 transition-expo"
                >
                  <User className="w-3.5 h-3.5 text-text-subtle" />
                  Ver Perfil
                </button>

                <button
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center w-full gap-2 px-3 py-2 text-left font-sans text-xs rounded-md text-red-danger hover:bg-red-danger/10 transition-expo"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Cerrar Sesión
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

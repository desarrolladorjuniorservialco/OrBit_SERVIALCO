import { create } from "zustand";

interface SidebarState {
  mobileOpen: boolean;
  toggleMobile: () => void;
  openMobile: () => void;
  closeMobile: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  mobileOpen: false,
  toggleMobile: () => set((state) => ({ mobileOpen: !state.mobileOpen })),
  openMobile: () => set({ mobileOpen: true }),
  closeMobile: () => set({ mobileOpen: false }),
}));

export default useSidebarStore;

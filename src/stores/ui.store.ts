import { create } from 'zustand';

interface UiStore {
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  adminSidebarOpen: boolean;
  setAdminSidebarOpen: (open: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  adminSidebarOpen: false,
  setAdminSidebarOpen: (adminSidebarOpen) => set({ adminSidebarOpen }),
}));

import { create } from 'zustand';

export interface DataStateFunc extends DataState {
  setWebsiteId: (id: number) => void;
  setTheme: (key: keyof DataState, value: string | null) => void;
  reset: () => void;
}
export interface DataState {
  facilityLogo?: string | null;
  landingLogo?: string | null;
  fontFamily: string;
  borderRadius: number;
  borderWidth: number;
  shadow: string;
  borderColor: string;
  primaryColor: string;
  secondaryColor: string;
  tertinaryColor: string;
  websiteId?: number;
}

export const useDataStore = create<DataStateFunc>((set) => ({
  websiteId: 0,
  facilityLogo: null,
  landingLogo: null,
  fontFamily: 'font-sans',
  borderRadius: 0,
  borderWidth: 0,
  shadow: '',
  borderColor: '',
  primaryColor: '',
  secondaryColor: '',
  tertinaryColor: '',
  setWebsiteId: (id) => set({ websiteId: id }),
  setTheme: (key, value) => set((state) => ({ ...state, [key]: value })),
  reset: () =>
    set({
      websiteId: 0,
      facilityLogo: null,
      landingLogo: null,
      fontFamily: '',
      borderRadius: 0,
      borderWidth: 0,
      shadow: '',
      borderColor: '',
      primaryColor: '',
      secondaryColor: '',
      tertinaryColor: '',
    }),
}));

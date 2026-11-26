import { create } from 'zustand';
import { User, Project, LocationProfile } from '@/types';

interface AppState {
  // Hydration status
  hydrated: boolean;
  hydrateFromStorage: () => void;

  // Authentication & User
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;

  // Selected Location
  selectedLocation: {
    latitude: number;
    longitude: number;
    display_name: string;
    country?: string;
  } | null;
  locationProfile: LocationProfile | null;
  setSelectedLocation: (loc: { latitude: number; longitude: number; display_name: string; country?: string } | null) => void;
  setLocationProfile: (profile: LocationProfile | null) => void;

  // Active Project
  currentProject: Project | null;
  setCurrentProject: (proj: Project | null) => void;

  // Preferences & Appearance
  language: string;
  theme: string;
  setLanguage: (lang: string) => void;
  setTheme: (theme: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Always initialize deterministically so SSR and initial client render match 100%
  hydrated: false,
  hydrateFromStorage: () => {
    if (typeof window === 'undefined') return;
    try {
      const savedLang = localStorage.getItem('terra_lang') || 'en';
      const savedTheme = localStorage.getItem('terra_theme') || 'dark';
      const savedToken = localStorage.getItem('terra_token');
      document.documentElement.setAttribute('lang', savedLang);
      document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
      set({
        language: savedLang,
        theme: savedTheme,
        token: savedToken,
        hydrated: true,
      });
    } catch {
      set({ hydrated: true });
    }
  },

  user: null,
  token: null,
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      try {
        if (token) localStorage.setItem('terra_token', token);
        else localStorage.removeItem('terra_token');
      } catch {}
    }
    set({ token });
  },

  selectedLocation: {
    latitude: 30.0444,
    longitude: 31.2357,
    display_name: 'Cairo, Egypt (Default Demo Site)',
    country: 'Egypt',
  },
  locationProfile: null,
  setSelectedLocation: (selectedLocation) => set({ selectedLocation }),
  setLocationProfile: (locationProfile) => set({ locationProfile }),

  currentProject: null,
  setCurrentProject: (currentProject) => set({ currentProject }),

  language: 'en',
  theme: 'dark',
  setLanguage: (language) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('terra_lang', language);
      } catch {}
      document.documentElement.setAttribute('lang', language);
      document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    }
    set({ language });
  },
  setTheme: (theme) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('terra_theme', theme);
      } catch {}
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (theme === 'light') {
        document.documentElement.classList.remove('dark');
      }
    }
    set({ theme });
  },
}));

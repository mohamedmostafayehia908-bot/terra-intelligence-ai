import { create } from 'zustand';
import { User, Project, LocationProfile } from '@/types';

interface AppState {
  // Hydration status
  hydrated: boolean;
  hydrateFromStorage: () => void;

  // Authentication & User
  user: User | null;
  token: string | null;
  isGuest: boolean;
  userRole: 'investor' | 'farmer' | 'planner' | 'judge' | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setGuestMode: (isGuest: boolean) => void;
  setUserRole: (role: 'investor' | 'farmer' | 'planner' | 'judge' | null) => void;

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

  // Competition Judge Demo Mode
  judgeDemoActive: boolean;
  judgeDemoStep: 1 | 2 | 3;
  startJudgeDemo: () => void;
  setJudgeDemoStep: (step: 1 | 2 | 3) => void;
  stopJudgeDemo: () => void;

  // Live Virtual TerraNode Sensor Telemetry
  sensorTelemetry: {
    soilMoisturePct: number;
    salinityEcDsM: number;
    ambientTempC: number;
    soilTempC: number;
    cropThresholdPct: number;
    preset: 'normal' | 'heatwave' | 'salinity' | 'custom';
    autoIrrigationOn: boolean;
  };
  setSensorTelemetry: (partial: Partial<AppState['sensorTelemetry']>) => void;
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
      const savedGuest = localStorage.getItem('terra_guest') === 'true';
      const savedRole = localStorage.getItem('terra_user_role') as AppState['userRole'];
      const savedDemo = sessionStorage.getItem('terra_judge_demo') === 'true';
      const savedDemoStep = Number(sessionStorage.getItem('terra_judge_step')) || 1;
      document.documentElement.setAttribute('lang', savedLang);
      document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
      set({
        language: savedLang,
        theme: savedTheme,
        token: savedToken,
        isGuest: savedGuest,
        userRole: savedRole || null,
        judgeDemoActive: savedDemo,
        judgeDemoStep: (savedDemoStep === 2 || savedDemoStep === 3 ? savedDemoStep : 1),
        ...(savedDemo
          ? {
              selectedLocation: {
                latitude: 22.6167,
                longitude: 31.65,
                display_name: 'Toshka / New Valley Desert Reclamation, Egypt',
                country: 'Egypt',
              },
            }
          : {}),
        hydrated: true,
      });
    } catch {
      set({ hydrated: true });
    }
  },

  user: null,
  token: null,
  isGuest: false,
  userRole: null,
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      try {
        if (token) {
          localStorage.setItem('terra_token', token);
          localStorage.removeItem('terra_guest');
        } else {
          localStorage.removeItem('terra_token');
        }
      } catch {}
    }
    set({ token, ...(token ? { isGuest: false } : {}) });
  },
  setGuestMode: (isGuest) => {
    if (typeof window !== 'undefined') {
      try {
        if (isGuest) localStorage.setItem('terra_guest', 'true');
        else localStorage.removeItem('terra_guest');
      } catch {}
    }
    set({ isGuest });
  },
  setUserRole: (role) => {
    if (typeof window !== 'undefined') {
      try {
        if (role) localStorage.setItem('terra_user_role', role);
        else localStorage.removeItem('terra_user_role');
      } catch {}
    }
    set({ userRole: role });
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

  judgeDemoActive: false,
  judgeDemoStep: 1,
  startJudgeDemo: () => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('terra_judge_demo', 'true');
        sessionStorage.setItem('terra_judge_step', '1');
      } catch {}
    }
    set({
      judgeDemoActive: true,
      judgeDemoStep: 1,
      selectedLocation: {
        latitude: 22.6167,
        longitude: 31.65,
        display_name: 'Toshka / New Valley Desert Reclamation, Egypt',
        country: 'Egypt',
      },
    });
  },
  setJudgeDemoStep: (step) => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('terra_judge_step', String(step));
      } catch {}
    }
    set({ judgeDemoStep: step });
  },
  stopJudgeDemo: () => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('terra_judge_demo');
        sessionStorage.removeItem('terra_judge_step');
      } catch {}
    }
    set({ judgeDemoActive: false, judgeDemoStep: 1 });
  },

  sensorTelemetry: {
    soilMoisturePct: 36,
    salinityEcDsM: 1.4,
    ambientTempC: 29,
    soilTempC: 24,
    cropThresholdPct: 28,
    preset: 'normal',
    autoIrrigationOn: false,
  },
  setSensorTelemetry: (partial) =>
    set((state) => {
      const next = { ...state.sensorTelemetry, ...partial };
      next.autoIrrigationOn = next.soilMoisturePct < next.cropThresholdPct;
      return { sensorTelemetry: next };
    }),
}));

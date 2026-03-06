import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Location {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
}

export interface UserSettings {
  location: Location | null;
  calculationMethod: string;
  madhab: string;
  notifications: boolean;
  theme: "dark" | "light";
  language: string;
}

interface UserStore extends UserSettings {
  setLocation: (location: Location) => void;
  setCalculationMethod: (method: string) => void;
  setMadhab: (madhab: string) => void;
  setNotifications: (enabled: boolean) => void;
  setLanguage: (lang: string) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      location: null,
      calculationMethod: "MuslimWorldLeague",
      madhab: "Shafi",
      notifications: true,
      theme: "dark",
      language: "en",
      setLocation: (location) => set({ location }),
      setCalculationMethod: (calculationMethod) => set({ calculationMethod }),
      setMadhab: (madhab) => set({ madhab }),
      setNotifications: (notifications) => set({ notifications }),
      setLanguage: (language) => set({ language }),
    }),
    { name: "ramadan-user-settings" }
  )
);

export interface FastingDay {
  date: string;
  status: "FASTING" | "BROKEN" | "EXEMPT" | "MISSED" | "UPCOMING";
}

interface FastingStore {
  logs: FastingDay[];
  streak: number;
  setLog: (date: string, status: FastingDay["status"]) => void;
  getStreak: () => number;
}

export const useFastingStore = create<FastingStore>()(
  persist(
    (set, get) => ({
      logs: [],
      streak: 0,
      setLog: (date, status) => {
        set((state) => {
          const existing = state.logs.findIndex((l) => l.date === date);
          const logs = [...state.logs];
          if (existing >= 0) {
            logs[existing] = { date, status };
          } else {
            logs.push({ date, status });
          }
          return { logs };
        });
      },
      getStreak: () => {
        const { logs } = get();
        const sorted = logs
          .filter((l) => l.status === "FASTING")
          .sort((a, b) => b.date.localeCompare(a.date));
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < sorted.length; i++) {
          const d = new Date(sorted[i].date);
          const diff = Math.round((today.getTime() - d.getTime()) / 86400000);
          if (diff === i) streak++;
          else break;
        }
        return streak;
      },
    }),
    { name: "ramadan-fasting" }
  )
);

export interface QuranBookmark {
  surah: number;
  ayah: number;
  surahName: string;
  savedAt: string;
}

interface QuranStore {
  lastRead: { surah: number; ayah: number } | null;
  bookmarks: QuranBookmark[];
  setLastRead: (surah: number, ayah: number) => void;
  addBookmark: (bm: QuranBookmark) => void;
  removeBookmark: (surah: number, ayah: number) => void;
}

export const useQuranStore = create<QuranStore>()(
  persist(
    (set) => ({
      lastRead: null,
      bookmarks: [],
      setLastRead: (surah, ayah) => set({ lastRead: { surah, ayah } }),
      addBookmark: (bm) =>
        set((state) => ({ bookmarks: [...state.bookmarks.filter((b) => !(b.surah === bm.surah && b.ayah === bm.ayah)), bm] })),
      removeBookmark: (surah, ayah) =>
        set((state) => ({ bookmarks: state.bookmarks.filter((b) => !(b.surah === surah && b.ayah === ayah)) })),
    }),
    { name: "ramadan-quran" }
  )
);

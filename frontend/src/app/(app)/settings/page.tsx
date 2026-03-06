"use client";
import { useUserStore } from "@/lib/stores";

const CALCULATION_METHODS = [
  { value: "MuslimWorldLeague", label: "Muslim World League" },
  { value: "ISNA", label: "ISNA (North America)" },
  { value: "Egypt", label: "Egyptian General Authority" },
  { value: "Makkah", label: "Umm Al-Qura (Makkah)" },
  { value: "Karachi", label: "University of Islamic Sciences, Karachi" },
  { value: "Tehran", label: "Institute of Geophysics, Tehran" },
];

const MADHABS = [
  { value: "Shafi", label: "Shafi'i" },
  { value: "Hanafi", label: "Hanafi" },
  { value: "Maliki", label: "Maliki" },
  { value: "Hanbali", label: "Hanbali" },
];

export default function SettingsPage() {
  const { calculationMethod, madhab, notifications, language, setCalculationMethod, setMadhab, setNotifications, setLanguage } = useUserStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Settings</h1>

      <div className="space-y-4">
        <div className="glass-card p-4 space-y-3">
          <h2 className="font-semibold text-amber-400">Prayer Calculation</h2>
          <div>
            <label className="text-xs text-white/50 uppercase tracking-wide">Calculation Method</label>
            <select
              value={calculationMethod}
              onChange={(e) => setCalculationMethod(e.target.value)}
              className="w-full mt-2 bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-amber-500/50"
            >
              {CALCULATION_METHODS.map((m) => (
                <option key={m.value} value={m.value} className="bg-gray-900">{m.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-white/50 uppercase tracking-wide">Madhab (Asr Time)</label>
            <select
              value={madhab}
              onChange={(e) => setMadhab(e.target.value)}
              className="w-full mt-2 bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-amber-500/50"
            >
              {MADHABS.map((m) => (
                <option key={m.value} value={m.value} className="bg-gray-900">{m.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="glass-card p-4 space-y-3">
          <h2 className="font-semibold text-amber-400">Notifications</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Prayer Reminders</p>
              <p className="text-xs text-white/40">Get notified before each prayer</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-all ${notifications ? "bg-amber-500" : "bg-white/20"}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform m-0.5 ${notifications ? "translate-x-6" : ""}`} />
            </button>
          </div>
        </div>

        <div className="glass-card p-4 space-y-3">
          <h2 className="font-semibold text-amber-400">Language</h2>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-amber-500/50"
          >
            <option value="en" className="bg-gray-900">English</option>
            <option value="ar" className="bg-gray-900">العربية</option>
            <option value="id" className="bg-gray-900">Bahasa Indonesia</option>
            <option value="tr" className="bg-gray-900">Türkçe</option>
            <option value="ur" className="bg-gray-900">اردو</option>
          </select>
        </div>

        <div className="glass-card p-4">
          <h2 className="font-semibold text-amber-400 mb-3">About</h2>
          <div className="space-y-1 text-sm text-white/50">
            <p>Ramadan App v1.0.0</p>
            <p>Prayer times calculated locally using astronomical algorithms</p>
            <p className="arabic-text text-base text-amber-400/60">رمضان مبارك</p>
          </div>
        </div>
      </div>
    </div>
  );
}

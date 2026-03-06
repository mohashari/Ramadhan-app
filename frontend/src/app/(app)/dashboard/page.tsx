"use client";
import { useEffect } from "react";
import { usePrayerTimes } from "@/lib/hooks/usePrayerTimes";
import { useUserStore } from "@/lib/stores";
import AdhanCountdown from "@/components/prayer/AdhanCountdown";
import PrayerTimeCard from "@/components/prayer/PrayerTimeCard";
import { toHijri } from "@/lib/utils";

export default function DashboardPage() {
  const { location } = useUserStore();
  const { prayers, currentPrayer, nextPrayer, countdown, loading, error, getLocation } = usePrayerTimes();

  const today = new Date();
  const hijri = toHijri(today);

  useEffect(() => {
    if (!location) getLocation();
  }, [location, getLocation]);

  const iftarPrayer = prayers.find((p) => p.name === "Maghrib");
  const fajrPrayer = prayers.find((p) => p.name === "Fajr");
  const now = new Date();
  const isRamadanTime = iftarPrayer && fajrPrayer;
  let nextType: "iftar" | "suhoor" | "prayer" = "prayer";
  if (isRamadanTime) {
    if (now < fajrPrayer!.time || now > iftarPrayer!.time) {
      nextType = nextPrayer?.name === "Fajr" ? "suhoor" : "iftar";
    } else {
      nextType = nextPrayer?.name === "Maghrib" ? "iftar" : "prayer";
    }
  }

  return (
    <div className="space-y-6">
      {/* Hijri Date Banner */}
      <div className="text-center py-2">
        <p className="text-white/40 text-xs uppercase tracking-widest">
          {today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <p className="gold-text font-semibold">
          {hijri.day} {hijri.monthName} {hijri.year} AH
        </p>
      </div>

      {/* Countdown */}
      {loading ? (
        <div className="glass-card p-8 text-center">
          <div className="text-4xl mb-4 animate-pulse">🌙</div>
          <p className="text-white/50">Detecting your location...</p>
          <button
            onClick={getLocation}
            className="mt-4 px-6 py-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30 hover:bg-amber-500/30 transition-colors"
          >
            Allow Location Access
          </button>
        </div>
      ) : error ? (
        <div className="glass-card p-6 text-center text-red-400">
          <p>{error}</p>
          <button onClick={getLocation} className="mt-3 px-4 py-2 bg-white/10 rounded-lg text-sm">
            Retry
          </button>
        </div>
      ) : (
        <AdhanCountdown nextPrayer={nextPrayer} countdown={countdown} nextPrayerType={nextType} />
      )}

      {/* Location Badge */}
      {location && (
        <div className="flex items-center justify-center gap-2 text-white/40 text-xs">
          <span>📍</span>
          <span>{location.city || `${location.lat.toFixed(2)}, ${location.lng.toFixed(2)}`}</span>
          <button onClick={getLocation} className="text-amber-400/60 hover:text-amber-400 underline">
            Change
          </button>
        </div>
      )}

      {/* Prayer Times List */}
      {prayers.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10">
            <h2 className="font-semibold text-white/80">Prayer Times</h2>
          </div>
          <div className="divide-y divide-white/5">
            {prayers.map((prayer) => (
              <PrayerTimeCard
                key={prayer.name}
                prayer={prayer}
                isActive={prayer.name === currentPrayer}
                isNext={prayer.name === nextPrayer?.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { href: "/quran", icon: "📖", label: "Continue Reading", sub: "Al-Quran" },
          { href: "/fasting", icon: "🌙", label: "Log Today", sub: "Fasting Tracker" },
          { href: "/dua", icon: "🤲", label: "Morning Dua", sub: "Dua Library" },
          { href: "/qibla", icon: "🧭", label: "Find Qibla", sub: "Compass" },
        ].map(({ href, icon, label, sub }) => (
          <a
            key={href}
            href={href}
            className="glass-card p-4 hover:bg-white/10 transition-all active:scale-95"
          >
            <div className="text-2xl mb-2">{icon}</div>
            <p className="font-semibold text-sm text-white">{label}</p>
            <p className="text-xs text-white/40">{sub}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

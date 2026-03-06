"use client";
import { formatCountdown, formatTime } from "@/lib/utils";
import { PrayerTime } from "@/lib/hooks/usePrayerTimes";

interface Props {
  nextPrayer: PrayerTime | null;
  countdown: number;
  nextPrayerType: "iftar" | "suhoor" | "prayer";
}

export default function AdhanCountdown({ nextPrayer, countdown, nextPrayerType }: Props) {
  if (!nextPrayer) return null;

  const isIftar = nextPrayerType === "iftar";
  const isSuhoor = nextPrayerType === "suhoor";

  return (
    <div className="glass-card p-6 text-center space-y-3">
      {/* Crescent Moon */}
      <div className="text-6xl animate-[moonGlow_3s_ease-in-out_infinite]">
        {isIftar ? "🌅" : isSuhoor ? "🌙" : "🕌"}
      </div>

      <div>
        <p className="text-white/60 text-sm uppercase tracking-widest">
          {isIftar ? "Iftar in" : isSuhoor ? "Suhoor ends in" : `${nextPrayer.name} in`}
        </p>
        <p className="text-4xl font-mono font-bold gold-gradient mt-1">
          {formatCountdown(countdown)}
        </p>
      </div>

      <div className="flex items-center justify-center gap-4 text-sm text-white/50">
        <span>
          {nextPrayer.name}: <span className="text-white/80">{formatTime(nextPrayer.time)}</span>
        </span>
        <span className="text-white/20">|</span>
        <span className="arabic-text text-base leading-none">{nextPrayer.arabic}</span>
      </div>
    </div>
  );
}

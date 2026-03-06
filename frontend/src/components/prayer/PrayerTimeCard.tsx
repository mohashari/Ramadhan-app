"use client";
import { PrayerTime } from "@/lib/hooks/usePrayerTimes";
import { cn, formatTime, getPrayerIcon } from "@/lib/utils";

interface Props {
  prayer: PrayerTime;
  isActive: boolean;
  isNext: boolean;
}

export default function PrayerTimeCard({ prayer, isActive, isNext }: Props) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-3 rounded-xl transition-all",
        isActive && "prayer-active",
        isNext && "bg-amber-500/10 border border-amber-500/30",
        !isActive && !isNext && "hover:bg-white/5"
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{getPrayerIcon(prayer.name)}</span>
        <div>
          <p className={cn("font-semibold", isActive ? "text-amber-400" : "text-white")}>{prayer.name}</p>
          <p className="text-xs text-white/50 arabic-text text-sm leading-none">{prayer.arabic}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("font-mono font-semibold", isActive ? "text-amber-400" : "text-white/90")}>
          {formatTime(prayer.time)}
        </p>
        {isNext && (
          <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Next</span>
        )}
        {isActive && (
          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Now</span>
        )}
      </div>
    </div>
  );
}

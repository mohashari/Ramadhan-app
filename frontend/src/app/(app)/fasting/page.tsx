"use client";
import { useState } from "react";
import { useFastingStore, FastingDay } from "@/lib/stores";
import { cn } from "@/lib/utils";

const DAYS_IN_RAMADAN = 30;
const STATUS_CONFIG: Record<FastingDay["status"], { label: string; color: string; emoji: string }> = {
  FASTING: { label: "Fasted", color: "bg-green-500/20 text-green-400 border-green-500/30", emoji: "✅" },
  BROKEN: { label: "Broken", color: "bg-red-500/20 text-red-400 border-red-500/30", emoji: "❌" },
  EXEMPT: { label: "Exempt", color: "bg-blue-500/20 text-blue-400 border-blue-500/30", emoji: "🩺" },
  MISSED: { label: "Missed", color: "bg-orange-500/20 text-orange-400 border-orange-500/30", emoji: "⚠️" },
  UPCOMING: { label: "Upcoming", color: "bg-white/5 text-white/30 border-white/10", emoji: "⏳" },
};

export default function FastingPage() {
  const { logs, setLog, getStreak } = useFastingStore();
  const today = new Date().toISOString().split("T")[0];
  const streak = getStreak();
  const fasted = logs.filter((l) => l.status === "FASTING").length;
  const [selectedDate, setSelectedDate] = useState<string>(today);

  const getStatus = (date: string): FastingDay["status"] => {
    const log = logs.find((l) => l.date === date);
    if (log) return log.status;
    if (date > today) return "UPCOMING";
    return "MISSED";
  };

  // Generate current Ramadan days (approximation based on today)
  const ramadanDays = Array.from({ length: DAYS_IN_RAMADAN }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDate() + 1 + i - 15); // relative 30 days window
    return d.toISOString().split("T")[0];
  });

  const selectedStatus = getStatus(selectedDate);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Fasting Tracker</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold text-amber-400">{streak}</p>
          <p className="text-xs text-white/50 mt-1">Day Streak</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold text-green-400">{fasted}</p>
          <p className="text-xs text-white/50 mt-1">Days Fasted</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-3xl font-bold text-white/60">{DAYS_IN_RAMADAN - fasted}</p>
          <p className="text-xs text-white/50 mt-1">Remaining</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="glass-card p-4">
        <div className="flex justify-between text-xs text-white/50 mb-2">
          <span>Ramadan Progress</span>
          <span>{fasted}/{DAYS_IN_RAMADAN} days</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-green-500 rounded-full transition-all"
            style={{ width: `${(fasted / DAYS_IN_RAMADAN) * 100}%` }}
          />
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-card p-4">
        <h2 className="font-semibold text-white/80 mb-3">Ramadan Calendar</h2>
        <div className="grid grid-cols-6 gap-2">
          {ramadanDays.map((date, i) => {
            const status = getStatus(date);
            const cfg = STATUS_CONFIG[status];
            const isToday = date === today;
            return (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={cn(
                  "aspect-square rounded-lg flex flex-col items-center justify-center text-xs border transition-all",
                  cfg.color,
                  isToday && "ring-2 ring-amber-400",
                  selectedDate === date && "scale-110 shadow-lg"
                )}
              >
                <span>{i + 1}</span>
                <span>{cfg.emoji}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Log Today */}
      <div className="glass-card p-4">
        <h2 className="font-semibold text-white/80 mb-3">
          Log: {new Date(selectedDate).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {(["FASTING", "BROKEN", "EXEMPT", "MISSED"] as FastingDay["status"][]).map((status) => {
            const cfg = STATUS_CONFIG[status];
            return (
              <button
                key={status}
                onClick={() => setLog(selectedDate, status)}
                className={cn(
                  "flex items-center gap-2 p-3 rounded-xl border transition-all",
                  selectedStatus === status
                    ? cfg.color + " scale-105"
                    : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
                )}
              >
                <span className="text-xl">{cfg.emoji}</span>
                <span className="font-medium text-sm">{cfg.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect, useCallback } from "react";
import { useUserStore } from "@/lib/stores";

export interface PrayerTime {
  name: string;
  time: Date;
  arabic: string;
}

const PRAYER_NAMES: Record<string, string> = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

function calcPrayerTimes(lat: number, lng: number, date: Date, method: string): PrayerTime[] {
  // Simplified astronomical calculation
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const jd = Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month > 2 ? month + 1 : month + 13)) + day - 1524.5;
  const D = jd - 2451545.0;

  const g = (357.529 + 0.98560028 * D) % 360;
  const q = (280.459 + 0.98564736 * D) % 360;
  const L = (q + 1.915 * Math.sin(toRad(g)) + 0.02 * Math.sin(toRad(2 * g))) % 360;

  const e = 23.439 - 0.00000036 * D;
  const RA = toDeg(Math.atan2(Math.cos(toRad(e)) * Math.sin(toRad(L)), Math.cos(toRad(L)))) / 15;
  const decl = toDeg(Math.asin(Math.sin(toRad(e)) * Math.sin(toRad(L))));
  const EqT = q / 15 - RA;

  const noon = 12 - lng / 15 - EqT;

  function hourAngle(angle: number): number {
    const cos = (Math.cos(toRad(angle)) - Math.sin(toRad(lat)) * Math.sin(toRad(decl))) /
      (Math.cos(toRad(lat)) * Math.cos(toRad(decl)));
    if (Math.abs(cos) > 1) return -1;
    return toDeg(Math.acos(cos)) / 15;
  }

  const fajrAngle = method === "ISNA" ? 15 : 18;
  const ishaAngle = method === "ISNA" ? 15 : 17;
  const asrFactor = method === "Hanafi" ? 2 : 1;

  const fajrH = hourAngle(fajrAngle);
  const sunriseH = hourAngle(0.833);
  const asrH = toDeg(Math.atan(1 / (asrFactor + Math.tan(toRad(Math.abs(lat - decl)))))) / 15;
  const maghribH = sunriseH;
  const ishaH = hourAngle(ishaAngle);

  function toDate(hours: number): Date {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    // hours is in UTC; add local timezone offset to get correct local time
    const tzOffsetHours = -d.getTimezoneOffset() / 60;
    d.setTime(d.getTime() + (hours + tzOffsetHours) * 3600000);
    return d;
  }

  const prayers: PrayerTime[] = [
    { name: "Fajr", time: toDate(noon - fajrH), arabic: PRAYER_NAMES.Fajr },
    { name: "Sunrise", time: toDate(noon - sunriseH), arabic: PRAYER_NAMES.Sunrise },
    { name: "Dhuhr", time: toDate(noon), arabic: PRAYER_NAMES.Dhuhr },
    { name: "Asr", time: toDate(noon + asrH), arabic: PRAYER_NAMES.Asr },
    { name: "Maghrib", time: toDate(noon + maghribH), arabic: PRAYER_NAMES.Maghrib },
    { name: "Isha", time: toDate(noon + ishaH), arabic: PRAYER_NAMES.Isha },
  ];

  return prayers;
}

export function usePrayerTimes() {
  const { location, calculationMethod, madhab } = useUserStore();
  const [prayers, setPrayers] = useState<PrayerTime[]>([]);
  const [currentPrayer, setCurrentPrayer] = useState<string>("");
  const [nextPrayer, setNextPrayer] = useState<PrayerTime | null>(null);
  const [countdown, setCountdown] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const calculate = useCallback(() => {
    if (!location) return;
    try {
      const method = madhab === "Hanafi" ? "Hanafi" : calculationMethod;
      const times = calcPrayerTimes(location.lat, location.lng, new Date(), method);
      setPrayers(times);
      setLoading(false);

      const now = new Date();
      const mainPrayers = times.filter((p) => p.name !== "Sunrise");
      let current = mainPrayers[mainPrayers.length - 1];
      let next: PrayerTime | null = null;

      for (let i = 0; i < mainPrayers.length; i++) {
        if (now < mainPrayers[i].time) {
          next = mainPrayers[i];
          current = i > 0 ? mainPrayers[i - 1] : mainPrayers[mainPrayers.length - 1];
          break;
        }
      }

      setCurrentPrayer(current.name);
      setNextPrayer(next);

      if (next) {
        setCountdown(Math.floor((next.time.getTime() - now.getTime()) / 1000));
      }
    } catch {
      setError("Failed to calculate prayer times");
      setLoading(false);
    }
  }, [location, calculationMethod, madhab]);

  useEffect(() => {
    calculate();
  }, [calculate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          calculate();
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [calculate]);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const city = tz.split("/").pop()?.replace(/_/g, " ") || "Your Location";
        useUserStore.getState().setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          city,
        });
      },
      () => {
        // Default to Mecca if location denied
        useUserStore.getState().setLocation({ lat: 21.3891, lng: 39.8579, city: "Mecca" });
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  }, []);

  return { prayers, currentPrayer, nextPrayer, countdown, loading, error, getLocation };
}

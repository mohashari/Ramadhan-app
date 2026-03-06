"use client";
import Link from "next/link";
import { toHijri } from "@/lib/utils";

export default function Header() {
  const today = new Date();
  const hijri = toHijri(today);

  return (
    <header className="sticky top-0 z-40 glass-card border-b border-white/10 px-4 py-3">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        <div>
          <h1 className="text-lg font-bold gold-gradient">رمضان مبارك</h1>
          <p className="text-xs text-white/50">
            {hijri.day} {hijri.monthName} {hijri.year} AH
          </p>
        </div>
        <Link href="/settings">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
            ⚙️
          </div>
        </Link>
      </div>
    </header>
  );
}

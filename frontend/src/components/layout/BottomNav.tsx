"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: "🕌", label: "Home" },
  { href: "/quran", icon: "📖", label: "Quran" },
  { href: "/fasting", icon: "🌙", label: "Fasting" },
  { href: "/dua", icon: "🤲", label: "Dua" },
  { href: "/qibla", icon: "🧭", label: "Qibla" },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/10 px-2 py-2">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map(({ href, icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all",
                active
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-white/50 hover:text-white/80"
              )}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

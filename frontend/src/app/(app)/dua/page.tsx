"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

const DUAS = [
  {
    id: 1,
    category: "Iftar",
    title: "Dua for Breaking Fast",
    arabic: "اللَّهُمَّ اِنِّی لَکَ صُمْتُ وَبِکَ آمَنْتُ وَعَلَيْکَ تَوَکَّلْتُ وَعَلٰی رِزْقِکَ اَفْطَرْتُ",
    transliteration: "Allahumma inni laka sumtu wa bika amantu wa alaika tawakkaltu wa ala rizqika aftartu",
    translation: "O Allah! I fasted for You and I believe in You and I put my trust in You and I break my fast with Your sustenance.",
    source: "Abu Dawud",
  },
  {
    id: 2,
    category: "Suhoor",
    title: "Intention for Fasting",
    arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ",
    transliteration: "Wa bisawmi ghadin nawaiytu min shahri Ramadan",
    translation: "I intend to fast tomorrow in the month of Ramadan.",
    source: "Niyyah",
  },
  {
    id: 3,
    category: "Morning",
    title: "Morning Remembrance",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ",
    transliteration: "Asbahna wa asbahal mulku lillah, walhamdu lillah",
    translation: "We have entered the morning and the kingdom belongs to Allah, and all praise is due to Allah.",
    source: "Muslim",
  },
  {
    id: 4,
    category: "Evening",
    title: "Evening Remembrance",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
    transliteration: "Amsayna wa amsal mulku lillah, walhamdu lillah",
    translation: "We have entered the evening and the kingdom belongs to Allah, and all praise is due to Allah.",
    source: "Muslim",
  },
  {
    id: 5,
    category: "General",
    title: "Dua for Laylatul Qadr",
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    transliteration: "Allahumma innaka afuwwun tuhibbul afwa fa'fu anni",
    translation: "O Allah, You are forgiving and love forgiveness, so forgive me.",
    source: "Tirmidhi",
  },
  {
    id: 6,
    category: "Tarawih",
    title: "After Tarawih Prayer",
    arabic: "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ",
    transliteration: "Subhaanal malikil qudoos",
    translation: "Glory be to the Sovereign, the Holy One.",
    source: "Nasai",
  },
];

const CATEGORIES = ["All", "Iftar", "Suhoor", "Morning", "Evening", "Tarawih", "General"];

export default function DuaPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? DUAS : DUAS.filter((d) => d.category === activeCategory);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-white">Dua Library</h1>
      <p className="text-white/50 text-sm">اَلدُّعَاءُ مُخُّ الْعِبَادَةِ — Dua is the essence of worship</p>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "flex-shrink-0 px-4 py-1.5 rounded-full text-sm border transition-all",
              activeCategory === cat
                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Duas */}
      <div className="space-y-3">
        {filtered.map((dua) => (
          <div key={dua.id} className="glass-card overflow-hidden">
            <button
              className="w-full p-4 text-left"
              onClick={() => setExpanded(expanded === dua.id ? null : dua.id)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">
                    {dua.category}
                  </span>
                  <h3 className="font-semibold text-white mt-1">{dua.title}</h3>
                </div>
                <span className="text-white/40 text-xl">{expanded === dua.id ? "▲" : "▼"}</span>
              </div>
              {/* Arabic preview */}
              <p className="arabic-text text-amber-300/80 text-lg mt-2 line-clamp-1">{dua.arabic}</p>
            </button>

            {expanded === dua.id && (
              <div className="px-4 pb-4 space-y-3 border-t border-white/10 pt-3">
                <div className="bg-black/20 rounded-xl p-4">
                  <p className="arabic-text text-amber-300 text-xl leading-loose">{dua.arabic}</p>
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wide mb-1">Transliteration</p>
                  <p className="text-white/70 italic text-sm">{dua.transliteration}</p>
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wide mb-1">Translation</p>
                  <p className="text-white/90 text-sm">{dua.translation}</p>
                </div>
                <p className="text-xs text-white/30">Source: {dua.source}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

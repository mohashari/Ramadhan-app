"use client";
import { useState } from "react";
import { useQuranStore } from "@/lib/stores";
import { cn } from "@/lib/utils";

type FontSize = "sm" | "md" | "lg";

const SURAHS = [
  { number: 1, name: "Al-Fatihah", arabic: "الفاتحة", ayahs: 7, type: "Meccan" },
  { number: 2, name: "Al-Baqarah", arabic: "البقرة", ayahs: 286, type: "Medinan" },
  { number: 3, name: "Ali 'Imran", arabic: "آل عمران", ayahs: 200, type: "Medinan" },
  { number: 4, name: "An-Nisa", arabic: "النساء", ayahs: 176, type: "Medinan" },
  { number: 5, name: "Al-Ma'idah", arabic: "المائدة", ayahs: 120, type: "Medinan" },
  { number: 36, name: "Ya-Sin", arabic: "يس", ayahs: 83, type: "Meccan" },
  { number: 55, name: "Ar-Rahman", arabic: "الرحمن", ayahs: 78, type: "Medinan" },
  { number: 67, name: "Al-Mulk", arabic: "الملك", ayahs: 30, type: "Meccan" },
  { number: 112, name: "Al-Ikhlas", arabic: "الإخلاص", ayahs: 4, type: "Meccan" },
  { number: 113, name: "Al-Falaq", arabic: "الفلق", ayahs: 5, type: "Meccan" },
  { number: 114, name: "An-Nas", arabic: "الناس", ayahs: 6, type: "Meccan" },
];

const SAMPLE_AYAHS: Record<number, { arabic: string; translation: string; number: number }[]> = {
  1: [
    { number: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful." },
    { number: 2, arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "All praise is due to Allah, Lord of the worlds." },
    { number: 3, arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "The Entirely Merciful, the Especially Merciful." },
    { number: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "Sovereign of the Day of Recompense." },
    { number: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "It is You we worship and You we ask for help." },
    { number: 6, arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "Guide us to the straight path." },
    { number: 7, arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray." },
  ],
  112: [
    { number: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", translation: "Say, He is Allah, the One," },
    { number: 2, arabic: "اللَّهُ الصَّمَدُ", translation: "Allah, the Eternal Refuge." },
    { number: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "He neither begets nor is born," },
    { number: 4, arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", translation: "Nor is there to Him any equivalent." },
  ],
};

export default function QuranPage() {
  const { lastRead, bookmarks, setLastRead, addBookmark, removeBookmark } = useQuranStore();
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [showTranslation, setShowTranslation] = useState(true);

  const arabicSizeClass: Record<FontSize, string> = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const filtered = SURAHS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.arabic.includes(search) ||
      String(s.number).includes(search)
  );

  const surahData = selectedSurah ? SAMPLE_AYAHS[selectedSurah] : null;
  const currentSurah = SURAHS.find((s) => s.number === selectedSurah);

  if (selectedSurah && currentSurah) {
    const ayahs = surahData || [{ number: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "In the name of Allah..." }];
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedSurah(null)} className="text-amber-400 text-2xl">←</button>
          <div>
            <h1 className="text-xl font-bold text-white">{currentSurah.name}</h1>
            <p className="text-white/50 text-xs">{currentSurah.ayahs} verses · {currentSurah.type}</p>
          </div>
          <span className="ml-auto text-2xl arabic-text leading-none text-amber-300">{currentSurah.arabic}</span>
        </div>

        {/* Reading Settings */}
        <div className="glass-card px-4 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            <span className="text-xs text-white/40 mr-1">Font</span>
            {(["sm", "md", "lg"] as FontSize[]).map((s) => (
              <button
                key={s}
                onClick={() => setFontSize(s)}
                className={cn(
                  "px-2 py-0.5 rounded text-xs font-medium transition-all",
                  fontSize === s
                    ? "bg-amber-500/30 text-amber-400 border border-amber-500/40"
                    : "text-white/40 hover:text-white/70"
                )}
              >
                {s === "sm" ? "A-" : s === "md" ? "A" : "A+"}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowTranslation((v) => !v)}
            className={cn(
              "text-xs px-3 py-1 rounded-full border transition-all",
              showTranslation
                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                : "text-white/40 border-white/10 hover:text-white/70"
            )}
          >
            Translation {showTranslation ? "On" : "Off"}
          </button>
        </div>

        {/* Bismillah */}
        {currentSurah.number !== 9 && (
          <div className="glass-card p-4 text-center">
            <p className="arabic-text text-amber-300 text-2xl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          </div>
        )}

        <div className="space-y-3">
          {ayahs.map((ayah) => {
            const isBookmarked = bookmarks.some((b) => b.surah === selectedSurah && b.ayah === ayah.number);
            return (
              <div key={ayah.number} className="glass-card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center flex-shrink-0 mt-1">
                    {ayah.number}
                  </div>
                  <button
                    onClick={() => {
                      isBookmarked
                        ? removeBookmark(selectedSurah, ayah.number)
                        : addBookmark({ surah: selectedSurah, ayah: ayah.number, surahName: currentSurah.name, savedAt: new Date().toISOString() });
                      setLastRead(selectedSurah, ayah.number);
                    }}
                    className={cn("text-xl flex-shrink-0", isBookmarked ? "text-amber-400" : "text-white/20 hover:text-white/40")}
                  >
                    🔖
                  </button>
                </div>
                <p className={cn("arabic-text text-amber-100 text-right leading-loose", arabicSizeClass[fontSize])}>{ayah.arabic}</p>
                {showTranslation && (
                  <p className="text-white/70 text-sm leading-relaxed border-t border-white/10 pt-3">{ayah.translation}</p>
                )}
              </div>
            );
          })}
        </div>

        {!surahData && (
          <div className="glass-card p-6 text-center text-white/40 text-sm">
            Full surah content requires internet connection. Connect to load complete verses.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">Al-Quran</h1>
        {lastRead && (
          <button
            onClick={() => setSelectedSurah(lastRead.surah)}
            className="mt-2 text-sm text-amber-400 flex items-center gap-2"
          >
            <span>📖</span>
            <span>Continue: Surah {SURAHS.find((s) => s.number === lastRead.surah)?.name} : {lastRead.ayah}</span>
          </button>
        )}
      </div>

      <input
        type="search"
        placeholder="Search surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-amber-500/50"
      />

      {bookmarks.length > 0 && (
        <div className="glass-card p-4">
          <h2 className="text-sm font-semibold text-white/60 mb-3">Bookmarks</h2>
          <div className="flex flex-wrap gap-2">
            {bookmarks.map((bm) => (
              <button
                key={`${bm.surah}-${bm.ayah}`}
                onClick={() => setSelectedSurah(bm.surah)}
                className="px-3 py-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs hover:bg-amber-500/20"
              >
                {bm.surahName} :{bm.ayah}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        {filtered.map((surah) => (
          <button
            key={surah.number}
            onClick={() => setSelectedSurah(surah.number)}
            className="w-full glass-card p-4 flex items-center gap-4 hover:bg-white/10 transition-all active:scale-98 text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 text-sm font-bold flex items-center justify-center flex-shrink-0">
              {surah.number}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-white">{surah.name}</p>
              <p className="text-xs text-white/40">{surah.ayahs} verses · {surah.type}</p>
            </div>
            <p className="arabic-text text-amber-300 text-xl leading-none">{surah.arabic}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

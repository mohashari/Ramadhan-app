"use client";
import { useState } from "react";

const NISAB_GOLD_GRAMS = 85;
const GOLD_PRICE_USD = 95; // per gram approximate
const NISAB_USD = NISAB_GOLD_GRAMS * GOLD_PRICE_USD;
const ZAKAT_RATE = 0.025;

export default function ZakatPage() {
  const [values, setValues] = useState({
    cashSavings: "",
    goldSilver: "",
    businessAssets: "",
    investments: "",
    liabilities: "",
  });

  const total =
    (parseFloat(values.cashSavings) || 0) +
    (parseFloat(values.goldSilver) || 0) +
    (parseFloat(values.businessAssets) || 0) +
    (parseFloat(values.investments) || 0) -
    (parseFloat(values.liabilities) || 0);

  const zakatable = Math.max(0, total);
  const zakat = zakatable >= NISAB_USD ? zakatable * ZAKAT_RATE : 0;
  const aboveNisab = zakatable >= NISAB_USD;

  const fields = [
    { key: "cashSavings", label: "Cash & Bank Savings", icon: "💵" },
    { key: "goldSilver", label: "Gold & Silver (USD value)", icon: "🥇" },
    { key: "businessAssets", label: "Business Assets", icon: "🏪" },
    { key: "investments", label: "Stocks & Investments", icon: "📈" },
    { key: "liabilities", label: "Debts & Liabilities", icon: "📉" },
  ] as const;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Zakat Calculator</h1>
        <p className="text-white/50 text-sm mt-1">Calculate your annual Zakat obligation</p>
      </div>

      {/* Nisab Reference */}
      <div className="glass-card p-4 border border-amber-500/20">
        <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Current Nisab Threshold</p>
        <p className="text-xl font-bold text-amber-400">${NISAB_USD.toLocaleString()}</p>
        <p className="text-xs text-white/40 mt-1">
          Based on {NISAB_GOLD_GRAMS}g gold × ${GOLD_PRICE_USD}/g · Zakat rate: 2.5%
        </p>
      </div>

      {/* Inputs */}
      <div className="space-y-3">
        {fields.map(({ key, label, icon }) => (
          <div key={key} className="glass-card p-4">
            <label className="text-xs text-white/50 uppercase tracking-wide flex items-center gap-2 mb-2">
              <span>{icon}</span>{label}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">$</span>
              <input
                type="number"
                min="0"
                placeholder="0.00"
                value={values[key]}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                className="w-full bg-black/30 border border-white/10 rounded-xl pl-8 pr-4 py-3 text-white placeholder-white/20 outline-none focus:border-amber-500/50 text-right font-mono"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Result */}
      <div className={`glass-card p-6 text-center space-y-3 border ${aboveNisab ? "border-green-500/30" : "border-white/10"}`}>
        <p className="text-white/60 text-sm">Net Zakatable Assets</p>
        <p className="text-3xl font-mono font-bold text-white">${zakatable.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>

        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm ${aboveNisab ? "bg-green-500/20 text-green-400" : "bg-white/10 text-white/40"}`}>
          {aboveNisab ? "✅ Above Nisab" : "Below Nisab — No Zakat Due"}
        </div>

        {aboveNisab && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mt-2">
            <p className="text-white/60 text-sm">Zakat Due (2.5%)</p>
            <p className="text-4xl font-mono font-bold gold-gradient">
              ${zakat.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-white/30 text-center px-4">
        This is an estimate. Consult a qualified scholar for your specific situation. Nisab and gold price are approximate.
      </p>
    </div>
  );
}

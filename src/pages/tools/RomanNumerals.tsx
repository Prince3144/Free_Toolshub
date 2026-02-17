import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const toRoman = (num: number): string => {
  if (num <= 0 || num > 3999) return "Out of range (1-3999)";
  const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const syms = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
  let result = "";
  for (let i = 0; i < vals.length; i++) { while (num >= vals[i]) { result += syms[i]; num -= vals[i]; } }
  return result;
};

const fromRoman = (s: string): number | string => {
  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const c = map[s[i].toUpperCase()];
    if (!c) return "Invalid Roman numeral";
    const n = map[s[i + 1]?.toUpperCase()];
    if (n && n > c) { total += n - c; i++; } else total += c;
  }
  return total;
};

const RomanNumerals = () => {
  const [decimal, setDecimal] = useState("");
  const [roman, setRoman] = useState("");

  return (
    <ToolLayout title="Roman Numeral Converter" description="Convert between decimal numbers and Roman numerals.">
      <div className="space-y-6">
        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
          <label className="text-sm font-medium">Decimal → Roman</label>
          <div className="flex gap-2">
            <input type="number" value={decimal} onChange={e => setDecimal(e.target.value)} placeholder="Enter number (1-3999)" className="flex-1 rounded-lg border border-input bg-background p-3 text-sm" />
          </div>
          {decimal && <p className="text-2xl font-bold text-primary text-center">{toRoman(Number(decimal))}</p>}
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
          <label className="text-sm font-medium">Roman → Decimal</label>
          <div className="flex gap-2">
            <input value={roman} onChange={e => setRoman(e.target.value.toUpperCase())} placeholder="Enter Roman numerals (e.g. XLII)" className="flex-1 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
          </div>
          {roman && <p className="text-2xl font-bold text-primary text-center">{fromRoman(roman)}</p>}
        </div>
      </div>
    </ToolLayout>
  );
};

export default RomanNumerals;

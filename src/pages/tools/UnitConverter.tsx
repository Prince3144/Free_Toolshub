import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

type Category = "length" | "weight" | "temperature";

const units: Record<Category, { name: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  length: [
    { name: "Meters", toBase: v => v, fromBase: v => v },
    { name: "Kilometers", toBase: v => v * 1000, fromBase: v => v / 1000 },
    { name: "Miles", toBase: v => v * 1609.34, fromBase: v => v / 1609.34 },
    { name: "Feet", toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
    { name: "Inches", toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
    { name: "Centimeters", toBase: v => v * 0.01, fromBase: v => v / 0.01 },
  ],
  weight: [
    { name: "Kilograms", toBase: v => v, fromBase: v => v },
    { name: "Grams", toBase: v => v / 1000, fromBase: v => v * 1000 },
    { name: "Pounds", toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
    { name: "Ounces", toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
  ],
  temperature: [
    { name: "Celsius", toBase: v => v, fromBase: v => v },
    { name: "Fahrenheit", toBase: v => (v - 32) * 5 / 9, fromBase: v => v * 9 / 5 + 32 },
    { name: "Kelvin", toBase: v => v - 273.15, fromBase: v => v + 273.15 },
  ],
};

const UnitConverter = () => {
  const [cat, setCat] = useState<Category>("length");
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(0);
  const [val, setVal] = useState("1");

  const result = (() => {
    const v = Number(val);
    if (isNaN(v)) return "";
    const base = units[cat][from].toBase(v);
    return units[cat][to].fromBase(base).toPrecision(8);
  })();

  return (
    <ToolLayout title="Unit Converter" description="Convert between length, weight, and temperature units.">
      <div className="space-y-4">
        <div className="flex gap-2">
          {(["length", "weight", "temperature"] as Category[]).map(c => (
            <button key={c} onClick={() => { setCat(c); setFrom(0); setTo(1); }} className={`px-3 py-1.5 rounded-lg text-sm capitalize ${cat === c ? "bg-primary text-primary-foreground" : "border border-border"}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <select value={from} onChange={e => setFrom(Number(e.target.value))} className="w-full rounded-lg border border-input bg-background p-3 text-sm">{units[cat].map((u, i) => <option key={u.name} value={i}>{u.name}</option>)}</select>
            <input value={val} onChange={e => setVal(e.target.value)} className="w-full mt-2 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
          </div>
          <div>
            <select value={to} onChange={e => setTo(Number(e.target.value))} className="w-full rounded-lg border border-input bg-background p-3 text-sm">{units[cat].map((u, i) => <option key={u.name} value={i}>{u.name}</option>)}</select>
            <div className="mt-2 rounded-lg border border-border bg-card p-3 text-lg font-mono font-bold text-primary">{result || "—"}</div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default UnitConverter;

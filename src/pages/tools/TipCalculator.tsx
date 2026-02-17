import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const TipCalculator = () => {
  const [bill, setBill] = useState(50);
  const [tipPct, setTipPct] = useState(18);
  const [people, setPeople] = useState(1);

  const tip = bill * (tipPct / 100);
  const total = bill + tip;
  const perPerson = total / Math.max(people, 1);

  const fmt = (n: number) => "$" + n.toFixed(2);

  return (
    <ToolLayout title="Tip Calculator" description="Quickly calculate tips and split bills.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="text-sm text-muted-foreground">Bill Amount ($)</label><input type="number" value={bill} onChange={e => setBill(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div>
            <label className="text-sm text-muted-foreground">Tip: {tipPct}%</label>
            <input type="range" min={0} max={50} value={tipPct} onChange={e => setTipPct(Number(e.target.value))} className="w-full mt-2" />
            <div className="flex gap-2 mt-1">{[15, 18, 20, 25].map(p => <button key={p} onClick={() => setTipPct(p)} className={`text-xs px-2 py-1 rounded border ${tipPct === p ? "bg-primary text-primary-foreground" : "border-border"}`}>{p}%</button>)}</div>
          </div>
          <div><label className="text-sm text-muted-foreground">Split Between</label><input type="number" min={1} value={people} onChange={e => setPeople(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Tip Amount", value: fmt(tip) },
            { label: "Total", value: fmt(total) },
            { label: "Per Person", value: fmt(perPerson) },
            { label: "Tip Per Person", value: fmt(tip / Math.max(people, 1)) },
          ].map(s => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-4 text-center">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default TipCalculator;

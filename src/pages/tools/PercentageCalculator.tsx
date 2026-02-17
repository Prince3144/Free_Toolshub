import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const PercentageCalculator = () => {
  const [a1, setA1] = useState(""); const [b1, setB1] = useState("");
  const [a2, setA2] = useState(""); const [b2, setB2] = useState("");
  const [a3, setA3] = useState(""); const [b3, setB3] = useState("");

  const r1 = a1 && b1 ? ((Number(a1) / 100) * Number(b1)).toFixed(2) : "";
  const r2 = a2 && b2 ? (((Number(a2) - Number(b2)) / Number(b2)) * 100).toFixed(2) + "%" : "";
  const r3 = a3 && b3 ? ((Number(a3) / Number(b3)) * 100).toFixed(2) + "%" : "";

  return (
    <ToolLayout title="Percentage Calculator" description="Calculate percentages, increases, and ratios.">
      <div className="space-y-6">
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">What is <input type="number" value={a1} onChange={e => setA1(e.target.value)} className="w-16 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" />% of <input type="number" value={b1} onChange={e => setB1(e.target.value)} className="w-20 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" />?</p>
          {r1 && <p className="text-lg font-bold text-primary">= {r1}</p>}
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium">Change from <input type="number" value={b2} onChange={e => setB2(e.target.value)} className="w-20 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" /> to <input type="number" value={a2} onChange={e => setA2(e.target.value)} className="w-20 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" /></p>
          {r2 && <p className="text-lg font-bold text-primary">= {r2}</p>}
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-2">
          <p className="text-sm font-medium"><input type="number" value={a3} onChange={e => setA3(e.target.value)} className="w-20 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" /> is what % of <input type="number" value={b3} onChange={e => setB3(e.target.value)} className="w-20 mx-1 rounded border border-input bg-background px-2 py-1 text-sm text-center" />?</p>
          {r3 && <p className="text-lg font-bold text-primary">= {r3}</p>}
        </div>
      </div>
    </ToolLayout>
  );
};

export default PercentageCalculator;

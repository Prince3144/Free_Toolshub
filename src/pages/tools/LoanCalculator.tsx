import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const LoanCalculator = () => {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(30);
  const [result, setResult] = useState<{ monthly: number; totalPayment: number; totalInterest: number } | null>(null);

  const calc = () => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const monthly = r === 0 ? principal / n : principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = monthly * n;
    setResult({ monthly, totalPayment, totalInterest: totalPayment - principal });
  };

  const fmt = (n: number) => "$" + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <ToolLayout title="Loan / EMI Calculator" description="Calculate monthly payments, total interest, and total cost.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="text-sm text-muted-foreground">Loan Amount ($)</label><input type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">Interest Rate (%)</label><input type="number" step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">Term (Years)</label><input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
        </div>
        <Button onClick={calc} className="w-full">Calculate</Button>
        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Monthly Payment", value: fmt(result.monthly) },
              { label: "Total Payment", value: fmt(result.totalPayment) },
              { label: "Total Interest", value: fmt(result.totalInterest) },
            ].map(s => (
              <div key={s.label} className="rounded-lg border border-border bg-card p-4 text-center">
                <p className="text-xl font-bold text-primary">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default LoanCalculator;

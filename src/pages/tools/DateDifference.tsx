import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const DateDifference = () => {
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [result, setResult] = useState<{ days: number; weeks: number; months: number; years: number } | null>(null);

  const calc = () => {
    const a = new Date(d1), b = new Date(d2);
    if (isNaN(a.getTime()) || isNaN(b.getTime())) return;
    const diffMs = Math.abs(b.getTime() - a.getTime());
    const days = Math.floor(diffMs / 86400000);
    setResult({ days, weeks: Math.floor(days / 7), months: Math.floor(days / 30.44), years: Math.floor(days / 365.25) });
  };

  return (
    <ToolLayout title="Date Difference Calculator" description="Calculate the exact difference between two dates.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="text-sm text-muted-foreground">Start Date</label><input type="date" value={d1} onChange={e => setD1(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">End Date</label><input type="date" value={d2} onChange={e => setD2(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
        </div>
        <Button onClick={calc} className="w-full">Calculate Difference</Button>
        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Days", value: result.days },
              { label: "Weeks", value: result.weeks },
              { label: "Months", value: result.months },
              { label: "Years", value: result.years },
            ].map(s => (
              <div key={s.label} className="rounded-lg border border-border bg-card p-4 text-center">
                <p className="text-2xl font-bold text-primary">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default DateDifference;

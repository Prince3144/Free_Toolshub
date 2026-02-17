import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const AgeCalculator = () => {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<{ years: number; months: number; days: number; totalDays: number; nextBirthday: number } | null>(null);

  const calc = () => {
    const birth = new Date(dob);
    if (isNaN(birth.getTime())) return;
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (months < 0) { years--; months += 12; }
    const totalDays = Math.floor((now.getTime() - birth.getTime()) / 86400000);
    const next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (next <= now) next.setFullYear(next.getFullYear() + 1);
    const nextBirthday = Math.ceil((next.getTime() - now.getTime()) / 86400000);
    setResult({ years, months, days, totalDays, nextBirthday });
  };

  return (
    <ToolLayout title="Age Calculator" description="Calculate your exact age in years, months, and days.">
      <div className="space-y-4">
        <div><label className="text-sm text-muted-foreground">Date of Birth</label><input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
        <Button onClick={calc} className="w-full">Calculate Age</Button>
        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: "Years", value: result.years },
              { label: "Months", value: result.months },
              { label: "Days", value: result.days },
              { label: "Total Days", value: result.totalDays.toLocaleString() },
              { label: "Next Birthday In", value: `${result.nextBirthday} days` },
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

export default AgeCalculator;

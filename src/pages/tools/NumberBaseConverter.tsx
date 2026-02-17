import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const NumberBaseConverter = () => {
  const [input, setInput] = useState("255");
  const [base, setBase] = useState(10);
  const [copied, setCopied] = useState("");

  let decimal: number;
  try { decimal = parseInt(input, base); } catch { decimal = NaN; }

  const results = isNaN(decimal) ? [] : [
    { label: "Binary (2)", value: decimal.toString(2) },
    { label: "Octal (8)", value: decimal.toString(8) },
    { label: "Decimal (10)", value: decimal.toString(10) },
    { label: "Hexadecimal (16)", value: decimal.toString(16).toUpperCase() },
  ];

  const copy = (val: string) => { navigator.clipboard.writeText(val); setCopied(val); setTimeout(() => setCopied(""), 1500); };

  return (
    <ToolLayout title="Number Base Converter" description="Convert between binary, octal, decimal, and hexadecimal.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="text-sm text-muted-foreground">Input Number</label><input value={input} onChange={e => setInput(e.target.value)} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm font-mono" /></div>
          <div><label className="text-sm text-muted-foreground">Input Base</label>
            <select value={base} onChange={e => setBase(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm">
              <option value={2}>Binary (2)</option><option value={8}>Octal (8)</option><option value={10}>Decimal (10)</option><option value={16}>Hexadecimal (16)</option>
            </select></div>
        </div>
        {results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {results.map(r => (
              <div key={r.label} className="rounded-lg border border-border bg-card p-4 flex items-center justify-between">
                <div><p className="text-xs text-muted-foreground">{r.label}</p><p className="font-mono font-bold text-primary">{r.value}</p></div>
                <Button size="sm" variant="ghost" onClick={() => copy(r.value)}>{copied === r.value ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}</Button>
              </div>
            ))}
          </div>
        )}
        {isNaN(decimal) && input && <p className="text-sm text-destructive">Invalid number for base {base}</p>}
      </div>
    </ToolLayout>
  );
};

export default NumberBaseConverter;

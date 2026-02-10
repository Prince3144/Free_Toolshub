import { useState, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCw } from "lucide-react";

const CHARS = { upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", lower: "abcdefghijklmnopqrstuvwxyz", numbers: "0123456789", symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?" };

const getStrength = (pw: string) => {
  let score = 0;
  if (pw.length >= 8) score++; if (pw.length >= 12) score++; if (pw.length >= 16) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  if (score <= 2) return { label: "Weak", color: "bg-destructive", pct: 25 };
  if (score <= 4) return { label: "Medium", color: "bg-yellow-500", pct: 55 };
  return { label: "Strong", color: "bg-primary", pct: 90 };
};

const PasswordGenerator = () => {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let pool = "";
    if (upper) pool += CHARS.upper; if (lower) pool += CHARS.lower;
    if (numbers) pool += CHARS.numbers; if (symbols) pool += CHARS.symbols;
    if (!pool) pool = CHARS.lower;
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    setPassword(Array.from(arr, v => pool[v % pool.length]).join(""));
  }, [length, upper, lower, numbers, symbols]);

  const copy = () => { navigator.clipboard.writeText(password); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const strength = password ? getStrength(password) : null;

  return (
    <ToolLayout title="Password Generator & Strength Checker" description="Generate cryptographically secure passwords and check their strength.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4 items-center text-sm">
          <label className="flex items-center gap-2">
            Length:
            <input type="range" min={4} max={64} value={length} onChange={e => setLength(Number(e.target.value))} className="w-28" />
            <span className="w-6 text-muted-foreground">{length}</span>
          </label>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          {[
            { label: "Uppercase", checked: upper, set: setUpper },
            { label: "Lowercase", checked: lower, set: setLower },
            { label: "Numbers", checked: numbers, set: setNumbers },
            { label: "Symbols", checked: symbols, set: setSymbols },
          ].map(o => (
            <label key={o.label} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={o.checked} onChange={e => o.set(e.target.checked)} className="rounded" />
              {o.label}
            </label>
          ))}
        </div>

        <Button onClick={generate} className="w-full gap-2"><RefreshCw className="h-4 w-4" /> Generate Password</Button>

        {password && (
          <div className="space-y-3">
            <div className="relative">
              <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
              </Button>
              <pre className="rounded-lg border border-border bg-card p-4 text-lg font-mono break-all">{password}</pre>
            </div>
            {strength && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Strength</span>
                  <span className="font-semibold">{strength.label}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${strength.color}`} style={{ width: `${strength.pct}%` }} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PasswordGenerator;

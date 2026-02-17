import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const UnixTimestamp = () => {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [input, setInput] = useState("");
  const [converted, setConverted] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [tsFromDate, setTsFromDate] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => { const i = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000); return () => clearInterval(i); }, []);

  const toDate = () => {
    const ts = parseInt(input);
    if (isNaN(ts)) { setConverted("Invalid timestamp"); return; }
    const d = new Date(ts * (input.length > 10 ? 1 : 1000));
    setConverted(d.toLocaleString() + " (UTC: " + d.toUTCString() + ")");
  };

  const toTs = () => {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) { setTsFromDate("Invalid date"); return; }
    setTsFromDate(String(Math.floor(d.getTime() / 1000)));
  };

  const copy = (val: string, key: string) => { navigator.clipboard.writeText(val); setCopied(key); setTimeout(() => setCopied(""), 1500); };

  return (
    <ToolLayout title="Unix Timestamp Converter" description="Convert between Unix timestamps and human-readable dates.">
      <div className="space-y-6">
        <div className="rounded-lg border border-border bg-card p-4 text-center">
          <p className="text-sm text-muted-foreground">Current Unix Timestamp</p>
          <p className="text-3xl font-mono font-bold text-primary cursor-pointer" onClick={() => copy(String(now), "now")}>{now}</p>
          {copied === "now" && <p className="text-xs text-primary mt-1">Copied!</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Timestamp → Date</label>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Enter Unix timestamp…" className="flex-1 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
            <Button onClick={toDate}>Convert</Button>
          </div>
          {converted && <p className="text-sm bg-card rounded-lg border border-border p-3">{converted}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Date → Timestamp</label>
          <div className="flex gap-2">
            <input type="datetime-local" value={dateInput} onChange={e => setDateInput(e.target.value)} className="flex-1 rounded-lg border border-input bg-background p-3 text-sm" />
            <Button onClick={toTs}>Convert</Button>
          </div>
          {tsFromDate && (
            <div className="flex items-center gap-2 bg-card rounded-lg border border-border p-3">
              <span className="font-mono text-sm flex-1">{tsFromDate}</span>
              <Button size="sm" variant="ghost" onClick={() => copy(tsFromDate, "ts")}>{copied === "ts" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}</Button>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
};

export default UnixTimestamp;

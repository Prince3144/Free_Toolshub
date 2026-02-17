import { useState, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCw } from "lucide-react";

const firstNames = ["James", "Emma", "Liam", "Olivia", "Noah", "Ava", "Elijah", "Sophia", "Lucas", "Isabella", "Mason", "Mia", "Ethan", "Charlotte", "Alexander", "Amelia", "Henry", "Harper", "Sebastian", "Evelyn"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee"];
const domains = ["example.com", "test.io", "demo.org", "sample.net"];

const PlaceholderGenerator = () => {
  const [count, setCount] = useState(5);
  const [names, setNames] = useState<{ name: string; email: string; phone: string }[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    const results = Array.from({ length: count }, () => {
      const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
      const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
      const domain = domains[Math.floor(Math.random() * domains.length)];
      return { name: `${fn} ${ln}`, email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${domain}`, phone: `+1-${Math.floor(200 + Math.random() * 800)}-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}` };
    });
    setNames(results);
  }, [count]);

  const copy = () => { navigator.clipboard.writeText(JSON.stringify(names, null, 2)); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Placeholder Data Generator" description="Generate fake names, emails, and phone numbers for testing.">
      <div className="space-y-4">
        <div className="flex gap-3 items-center">
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))} className="w-20 rounded border border-input bg-background px-3 py-2 text-sm" />
          <Button onClick={generate} className="gap-2"><RefreshCw className="h-4 w-4" /> Generate</Button>
          {names.length > 0 && <Button variant="outline" onClick={copy} className="gap-1">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy JSON"}</Button>}
        </div>
        {names.length > 0 && (
          <div className="rounded-lg border border-border bg-card overflow-auto max-h-[400px]">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-muted/50"><th className="p-3 text-left">Name</th><th className="p-3 text-left">Email</th><th className="p-3 text-left">Phone</th></tr></thead>
              <tbody>{names.map((n, i) => <tr key={i} className="border-b border-border/50"><td className="p-3">{n.name}</td><td className="p-3 text-muted-foreground">{n.email}</td><td className="p-3 font-mono text-xs">{n.phone}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PlaceholderGenerator;

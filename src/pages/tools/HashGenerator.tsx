import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const algorithms = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;

const computeHash = async (text: string, algo: string) => {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, "0")).join("");
};

const HashGenerator = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState("");

  const generate = async () => {
    const r: Record<string, string> = {};
    for (const a of algorithms) r[a] = await computeHash(input, a);
    setResults(r);
  };

  const copy = (key: string, val: string) => {
    navigator.clipboard.writeText(val); setCopied(key); setTimeout(() => setCopied(""), 1500);
  };

  return (
    <ToolLayout title="Hash Generator (SHA)" description="Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text.">
      <div className="space-y-4">
        <Textarea placeholder="Enter text to hash…" value={input} onChange={e => setInput(e.target.value)} className="min-h-[120px]" />
        <Button onClick={generate} disabled={!input.trim()}>Generate Hashes</Button>
        {Object.entries(results).map(([algo, hash]) => (
          <div key={algo} className="rounded-lg border border-border bg-card p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-muted-foreground">{algo}</span>
              <Button size="sm" variant="ghost" onClick={() => copy(algo, hash)} className="h-6 gap-1 text-xs">
                {copied === algo ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied === algo ? "Copied" : "Copy"}
              </Button>
            </div>
            <p className="font-mono text-xs break-all text-foreground">{hash}</p>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
};

export default HashGenerator;

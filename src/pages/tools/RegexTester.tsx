import { useState, useMemo } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const RegexTester = () => {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("gi");
  const [testStr, setTestStr] = useState("");

  const result = useMemo(() => {
    if (!pattern) return { matches: [], error: "" };
    try {
      const re = new RegExp(pattern, flags);
      const matches: { text: string; index: number }[] = [];
      let m;
      if (flags.includes("g")) {
        while ((m = re.exec(testStr)) !== null) { matches.push({ text: m[0], index: m.index }); if (!m[0]) break; }
      } else {
        m = re.exec(testStr);
        if (m) matches.push({ text: m[0], index: m.index });
      }
      return { matches, error: "" };
    } catch (e: any) {
      return { matches: [], error: e.message };
    }
  }, [pattern, flags, testStr]);

  return (
    <ToolLayout title="Regex Tester" description="Test and debug regular expressions with live matching and highlighting.">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input placeholder="Regular expression…" value={pattern} onChange={e => setPattern(e.target.value)} className="font-mono flex-1" />
          <Input placeholder="Flags" value={flags} onChange={e => setFlags(e.target.value)} className="font-mono w-20" />
        </div>
        {result.error && <p className="text-sm text-destructive">❌ {result.error}</p>}
        <Textarea placeholder="Test string…" value={testStr} onChange={e => setTestStr(e.target.value)} className="min-h-[150px] font-mono text-sm" />
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm font-semibold text-muted-foreground mb-2">{result.matches.length} match{result.matches.length !== 1 ? "es" : ""} found</p>
          {result.matches.map((m, i) => (
            <div key={i} className="flex gap-3 text-sm py-1 border-b border-border last:border-0">
              <span className="text-muted-foreground w-8">#{i + 1}</span>
              <span className="font-mono text-primary font-semibold">{m.text || "(empty)"}</span>
              <span className="text-muted-foreground ml-auto">index {m.index}</span>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default RegexTester;

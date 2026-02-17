import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const CharFrequency = () => {
  const [text, setText] = useState("");
  const [freq, setFreq] = useState<[string, number][]>([]);

  const analyze = () => {
    const map: Record<string, number> = {};
    for (const ch of text) {
      const key = ch === " " ? "⎵ (space)" : ch === "\n" ? "↵ (newline)" : ch;
      map[key] = (map[key] || 0) + 1;
    }
    setFreq(Object.entries(map).sort((a, b) => b[1] - a[1]));
  };

  const max = freq.length > 0 ? freq[0][1] : 1;

  return (
    <ToolLayout title="Character Frequency Analyzer" description="Analyze the frequency of each character in text.">
      <div className="space-y-4">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Type or paste text…" className="w-full h-32 rounded-lg border border-input bg-background p-3 text-sm" />
        <Button onClick={analyze} className="w-full">Analyze Characters</Button>
        {freq.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-4 max-h-[400px] overflow-auto">
            <div className="grid grid-cols-1 gap-1">
              {freq.slice(0, 60).map(([ch, count]) => (
                <div key={ch} className="flex items-center gap-3 text-sm">
                  <span className="w-20 font-mono text-center">{ch}</span>
                  <div className="flex-1 h-4 rounded bg-muted overflow-hidden">
                    <div className="h-full rounded bg-primary/50" style={{ width: `${(count / max) * 100}%` }} />
                  </div>
                  <span className="w-12 text-right text-muted-foreground text-xs">{count} ({((count / text.length) * 100).toFixed(1)}%)</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CharFrequency;

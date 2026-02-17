import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const WordFrequency = () => {
  const [text, setText] = useState("");
  const [freq, setFreq] = useState<[string, number][]>([]);

  const analyze = () => {
    const words = text.toLowerCase().split(/\W+/).filter(w => w.length > 0);
    const map: Record<string, number> = {};
    words.forEach(w => { map[w] = (map[w] || 0) + 1; });
    setFreq(Object.entries(map).sort((a, b) => b[1] - a[1]));
  };

  const max = freq.length > 0 ? freq[0][1] : 1;

  return (
    <ToolLayout title="Word Frequency Counter" description="Count how often each word appears in your text.">
      <div className="space-y-4">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste text to analyze…" className="w-full h-32 rounded-lg border border-input bg-background p-3 text-sm" />
        <Button onClick={analyze} className="w-full">Analyze</Button>
        {freq.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-4 space-y-2 max-h-[400px] overflow-auto">
            <p className="text-xs text-muted-foreground mb-2">{freq.length} unique words</p>
            {freq.slice(0, 50).map(([word, count]) => (
              <div key={word} className="flex items-center gap-3 text-sm">
                <span className="w-24 truncate font-mono">{word}</span>
                <div className="flex-1 h-5 rounded bg-muted overflow-hidden">
                  <div className="h-full rounded bg-primary/60 transition-all" style={{ width: `${(count / max) * 100}%` }} />
                </div>
                <span className="w-10 text-right text-muted-foreground">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default WordFrequency;

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const summarize = (text: string, sentenceCount: number) => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  if (sentences.length <= sentenceCount) return text;
  // Simple extractive: score by word frequency
  const words = text.toLowerCase().split(/\W+/).filter(Boolean);
  const freq: Record<string, number> = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
  const scored = sentences.map(s => ({
    s: s.trim(),
    score: s.toLowerCase().split(/\W+/).reduce((sum, w) => sum + (freq[w] || 0), 0)
  }));
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, sentenceCount).map(x => x.s);
  // Preserve original order
  return sentences.filter(s => top.includes(s.trim())).join(" ");
};

const TextSummarizer = () => {
  const [text, setText] = useState("");
  const [count, setCount] = useState(3);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Text Summarizer" description="Extract the most important sentences from any text.">
      <div className="space-y-4">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste text to summarize…" className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm" />
        <div className="flex gap-3 items-center">
          <label className="text-sm">Sentences: <input type="number" min={1} max={20} value={count} onChange={e => setCount(Number(e.target.value))} className="w-16 rounded border border-input bg-background px-2 py-1 text-sm ml-1" /></label>
          <Button onClick={() => setResult(summarize(text, count))}>Summarize</Button>
        </div>
        {result && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}</Button>
            <div className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextSummarizer;

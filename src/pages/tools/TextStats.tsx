import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const TextStats = () => {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim()).length;
  const lines = text.split("\n").length;
  const avgWordLen = words > 0 ? (charsNoSpace / words).toFixed(1) : "0";
  const avgSentLen = sentences > 0 ? (words / sentences).toFixed(1) : "0";
  const uniqueWords = new Set(text.toLowerCase().split(/\W+/).filter(Boolean)).size;

  const stats = [
    { label: "Characters", value: chars },
    { label: "Characters (no spaces)", value: charsNoSpace },
    { label: "Words", value: words },
    { label: "Unique Words", value: uniqueWords },
    { label: "Sentences", value: sentences },
    { label: "Paragraphs", value: paragraphs },
    { label: "Lines", value: lines },
    { label: "Avg Word Length", value: avgWordLen },
    { label: "Avg Sentence Length", value: avgSentLen + " words" },
  ];

  return (
    <ToolLayout title="Text Statistics" description="Get detailed statistics about your text content.">
      <div className="space-y-4">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste or type text…" className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {stats.map(s => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-3 text-center">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default TextStats;

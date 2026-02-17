import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const ReadingTime = () => {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
  const readMin = Math.ceil(words / 200);
  const speakMin = Math.ceil(words / 150);

  return (
    <ToolLayout title="Reading Time Estimator" description="Estimate how long it takes to read or speak your text.">
      <div className="space-y-4">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste or type text…" className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Words", value: words },
            { label: "Characters", value: chars },
            { label: "Reading time", value: `${readMin} min` },
            { label: "Speaking time", value: `${speakMin} min` },
          ].map(s => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-4 text-center">
              <p className="text-2xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default ReadingTime;

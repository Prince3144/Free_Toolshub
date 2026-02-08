import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";

const WordCounter = () => {
  const [text, setText] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpace = text.replace(/\s/g, "").length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0;
  const paragraphs = text.trim() ? text.split(/\n\n+/).filter((p) => p.trim()).length : 0;
  const readingTime = Math.ceil(words / 200);

  const stats = [
    { label: "Words", value: words },
    { label: "Characters", value: characters },
    { label: "No Spaces", value: charactersNoSpace },
    { label: "Sentences", value: sentences },
    { label: "Paragraphs", value: paragraphs },
    { label: "Reading Time", value: `${readingTime} min` },
  ];

  return (
    <ToolLayout title="Word & Character Counter" description="Count words, characters, sentences and paragraphs in your text.">
      <Textarea
        placeholder="Paste or type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="min-h-[200px] text-base"
      />
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-card p-3 text-center card-shadow">
            <p className="font-display text-xl font-bold text-primary">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
};

export default WordCounter;

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const TextDiff = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [diff, setDiff] = useState<{ type: string; line: string }[]>([]);

  const compare = () => {
    const lines1 = text1.split("\n");
    const lines2 = text2.split("\n");
    const maxLen = Math.max(lines1.length, lines2.length);
    const result: { type: string; line: string }[] = [];
    for (let i = 0; i < maxLen; i++) {
      const l1 = lines1[i], l2 = lines2[i];
      if (l1 === l2) result.push({ type: "same", line: l1 || "" });
      else {
        if (l1 !== undefined) result.push({ type: "removed", line: l1 });
        if (l2 !== undefined) result.push({ type: "added", line: l2 });
      }
    }
    setDiff(result);
  };

  return (
    <ToolLayout title="Text Diff Checker" description="Compare two texts and see the differences highlighted.">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea value={text1} onChange={e => setText1(e.target.value)} placeholder="Original text…" className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
          <textarea value={text2} onChange={e => setText2(e.target.value)} placeholder="Modified text…" className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
        </div>
        <Button onClick={compare} className="w-full">Compare</Button>
        {diff.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-4 font-mono text-sm overflow-auto max-h-[400px] space-y-0.5">
            {diff.map((d, i) => (
              <div key={i} className={`px-2 py-0.5 rounded ${d.type === "added" ? "bg-primary/10 text-primary" : d.type === "removed" ? "bg-destructive/10 text-destructive line-through" : "text-muted-foreground"}`}>
                <span className="mr-2 opacity-50">{d.type === "added" ? "+" : d.type === "removed" ? "−" : " "}</span>{d.line || " "}
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default TextDiff;

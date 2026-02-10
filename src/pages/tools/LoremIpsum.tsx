import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

const SENTENCES = LOREM.split(". ").map(s => s.endsWith(".") ? s : s + ".");

const generate = (count: number, unit: "paragraphs" | "sentences" | "words") => {
  if (unit === "words") return LOREM.split(" ").slice(0, count).join(" ") + ".";
  if (unit === "sentences") {
    const out: string[] = [];
    for (let i = 0; i < count; i++) out.push(SENTENCES[i % SENTENCES.length]);
    return out.join(" ");
  }
  return Array.from({ length: count }, () => LOREM).join("\n\n");
};

const LoremIpsum = () => {
  const [count, setCount] = useState(3);
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Lorem Ipsum Generator" description="Generate placeholder text for your designs and mockups.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-3 items-center">
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))}
            className="w-20 rounded border border-input bg-background px-3 py-2 text-sm" />
          <select value={unit} onChange={e => setUnit(e.target.value as any)}
            className="rounded border border-input bg-background px-3 py-2 text-sm">
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
          <Button onClick={() => setOutput(generate(count, unit))}>Generate</Button>
        </div>
        {output && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
            </Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm overflow-auto max-h-[400px] whitespace-pre-wrap">{output}</pre>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default LoremIpsum;

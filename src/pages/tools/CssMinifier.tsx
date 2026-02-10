import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const minifyCss = (css: string) =>
  css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,>~+])\s*/g, "$1").replace(/;}/g, "}").trim();

const CssMinifier = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="CSS Minifier" description="Minify CSS code by removing whitespace, comments, and unnecessary characters.">
      <div className="space-y-4">
        <Textarea placeholder="Paste your CSS here…" value={input} onChange={e => setInput(e.target.value)} className="min-h-[180px] font-mono text-sm" />
        <Button onClick={() => setOutput(minifyCss(input))} disabled={!input.trim()}>Minify CSS</Button>
        {output && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
            </Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm font-mono overflow-auto max-h-[300px] whitespace-pre-wrap break-all">{output}</pre>
            <p className="text-xs text-muted-foreground mt-2">
              Original: {input.length} chars → Minified: {output.length} chars ({Math.round((1 - output.length / input.length) * 100)}% smaller)
            </p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CssMinifier;

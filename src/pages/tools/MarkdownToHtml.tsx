import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const mdToHtml = (md: string) =>
  md
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/^\- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^(?!<[hulo])(.*\S.*)$/gm, "<p>$1</p>")
    .replace(/\n{2,}/g, "\n");

const MarkdownToHtml = () => {
  const [input, setInput] = useState("# Hello World\n\nThis is **bold** and *italic*.\n\n- Item 1\n- Item 2\n\n[Link](https://example.com)");
  const [copied, setCopied] = useState(false);

  const output = mdToHtml(input);
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Markdown to HTML Converter" description="Convert Markdown text to HTML code in real-time.">
      <div className="space-y-4">
        <Textarea placeholder="Enter Markdown…" value={input} onChange={e => setInput(e.target.value)} className="min-h-[180px] font-mono text-sm" />
        
        <div className="relative">
          <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
          </Button>
          <pre className="rounded-lg border border-border bg-card p-4 text-sm font-mono overflow-auto max-h-[300px] whitespace-pre-wrap">{output}</pre>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">Preview:</p>
          <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: output }} />
        </div>
      </div>
    </ToolLayout>
  );
};

export default MarkdownToHtml;

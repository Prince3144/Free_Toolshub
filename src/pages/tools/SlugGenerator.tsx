import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const slugify = (text: string) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const SlugGenerator = () => {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const slug = slugify(input);
  const copy = () => { navigator.clipboard.writeText(slug); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Slug Generator" description="Generate URL-friendly slugs from any text.">
      <div className="space-y-4">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Enter text to slugify…" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        {slug && (
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-4">
            <code className="flex-1 text-sm font-mono text-primary">{slug}</code>
            <Button size="sm" variant="ghost" onClick={copy} className="gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default SlugGenerator;

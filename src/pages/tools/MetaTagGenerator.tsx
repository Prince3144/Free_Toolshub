import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const MetaTagGenerator = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [keywords, setKeywords] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const [copied, setCopied] = useState(false);

  const code = `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
${keywords ? `<meta name="keywords" content="${keywords}">` : ""}
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
${url ? `<meta property="og:url" content="${url}">` : ""}
${image ? `<meta property="og:image" content="${image}">` : ""}
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
${image ? `<meta name="twitter:image" content="${image}">` : ""}`.replace(/\n{2,}/g, "\n");

  const copy = () => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Meta Tag Generator" description="Generate HTML meta tags for SEO and social sharing.">
      <div className="space-y-4">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Page Title" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Page Description (max 160 chars)" maxLength={160} className="w-full h-20 rounded-lg border border-input bg-background p-3 text-sm" />
        <input value={keywords} onChange={e => setKeywords(e.target.value)} placeholder="Keywords (comma separated)" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Page URL" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <input value={image} onChange={e => setImage(e.target.value)} placeholder="OG Image URL" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        {title && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}</Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-xs overflow-auto max-h-[400px]">{code}</pre>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default MetaTagGenerator;

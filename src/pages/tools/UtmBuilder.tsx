import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const UtmBuilder = () => {
  const [url, setUrl] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);

  const params = new URLSearchParams();
  if (source) params.set("utm_source", source);
  if (medium) params.set("utm_medium", medium);
  if (campaign) params.set("utm_campaign", campaign);
  if (term) params.set("utm_term", term);
  if (content) params.set("utm_content", content);

  const result = url ? `${url}${url.includes("?") ? "&" : "?"}${params.toString()}` : "";
  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="UTM Link Builder" description="Build campaign URLs with UTM parameters for tracking.">
      <div className="space-y-3">
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Website URL *" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={source} onChange={e => setSource(e.target.value)} placeholder="Campaign Source * (e.g. google)" className="rounded-lg border border-input bg-background p-3 text-sm" />
          <input value={medium} onChange={e => setMedium(e.target.value)} placeholder="Campaign Medium * (e.g. cpc)" className="rounded-lg border border-input bg-background p-3 text-sm" />
          <input value={campaign} onChange={e => setCampaign(e.target.value)} placeholder="Campaign Name * (e.g. spring_sale)" className="rounded-lg border border-input bg-background p-3 text-sm" />
          <input value={term} onChange={e => setTerm(e.target.value)} placeholder="Campaign Term (optional)" className="rounded-lg border border-input bg-background p-3 text-sm" />
          <input value={content} onChange={e => setContent(e.target.value)} placeholder="Campaign Content (optional)" className="rounded-lg border border-input bg-background p-3 text-sm" />
        </div>
        {result && (
          <div className="flex items-start gap-2 rounded-lg border border-border bg-card p-4">
            <code className="flex-1 text-sm font-mono break-all text-primary">{result}</code>
            <Button size="sm" variant="ghost" onClick={copy}>{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}</Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UtmBuilder;

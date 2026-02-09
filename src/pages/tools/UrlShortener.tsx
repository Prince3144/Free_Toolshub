import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check, Link2, Unlink } from "lucide-react";

const UrlShortener = () => {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const isValid = (() => {
    try { new URL(url); return true; } catch { return false; }
  })();

  const parsed = (() => {
    try { return new URL(url); } catch { return null; }
  })();

  const encoded = encodeURIComponent(url);
  const decoded = (() => { try { return decodeURIComponent(url); } catch { return url; } })();
  const cleaned = parsed ? `${parsed.origin}${parsed.pathname}` : "";

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const CopyButton = ({ text, id }: { text: string; id: string }) => (
    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => copyToClipboard(text, id)}>
      {copied === id ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
    </Button>
  );

  return (
    <ToolLayout title="URL Tools" description="Encode, decode, parse, and clean URLs instantly.">
      <div className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 card-shadow">
          <label className="text-sm font-medium text-foreground mb-2 block">Enter a URL</label>
          <div className="flex gap-2">
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/page?ref=123&utm_source=twitter"
              className="font-mono text-sm"
            />
            {url && (
              <Button variant="ghost" size="icon" onClick={() => setUrl("")}>
                <Unlink className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {url && (
          <div className="space-y-3">
            {parsed && (
              <div className="rounded-lg border border-border bg-card p-4 card-shadow">
                <p className="text-sm font-medium text-foreground mb-3 flex items-center gap-2"><Link2 className="h-4 w-4 text-primary" /> Parsed URL</p>
                <div className="grid gap-2 text-sm">
                  {[
                    ["Protocol", parsed.protocol],
                    ["Host", parsed.host],
                    ["Pathname", parsed.pathname],
                    ["Search", parsed.search || "(none)"],
                    ["Hash", parsed.hash || "(none)"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-1 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground">{label}</span>
                      <code className="text-foreground text-xs bg-muted/40 px-2 py-0.5 rounded">{value}</code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg border border-border bg-card p-4 card-shadow space-y-3">
              <p className="text-sm font-medium text-foreground">Transformations</p>
              {[
                { label: "URL Encoded", value: encoded, id: "enc" },
                { label: "URL Decoded", value: decoded, id: "dec" },
                ...(cleaned ? [{ label: "Clean URL (no params)", value: cleaned, id: "clean" }] : []),
              ].map(({ label, value, id }) => (
                <div key={id} className="flex items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground mb-1">{label}</p>
                    <code className="text-xs text-foreground bg-muted/40 p-2 rounded block break-all">{value}</code>
                  </div>
                  <CopyButton text={value} id={id} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UrlShortener;

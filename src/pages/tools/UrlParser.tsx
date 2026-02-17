import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const UrlParser = () => {
  const [url, setUrl] = useState("https://example.com:8080/path/page?q=search&lang=en#section");
  const [parsed, setParsed] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState("");

  const parse = (val: string) => {
    setUrl(val);
    try {
      const u = new URL(val);
      setParsed({
        Protocol: u.protocol,
        Host: u.host,
        Hostname: u.hostname,
        Port: u.port || "(default)",
        Pathname: u.pathname,
        Search: u.search || "(none)",
        Hash: u.hash || "(none)",
        Origin: u.origin,
      });
      setError("");
    } catch { setParsed(null); setError(val ? "Invalid URL" : ""); }
  };

  return (
    <ToolLayout title="URL Parser" description="Break down URLs into their component parts.">
      <div className="space-y-4">
        <input value={url} onChange={e => parse(e.target.value)} placeholder="Enter a URL…" className="w-full rounded-lg border border-input bg-background p-3 text-sm font-mono" />
        {error && <p className="text-sm text-destructive">{error}</p>}
        {parsed && (
          <div className="rounded-lg border border-border bg-card divide-y divide-border">
            {Object.entries(parsed).map(([k, v]) => (
              <div key={k} className="flex p-3 text-sm">
                <span className="w-28 font-medium text-muted-foreground">{k}</span>
                <span className="font-mono text-primary break-all">{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default UrlParser;

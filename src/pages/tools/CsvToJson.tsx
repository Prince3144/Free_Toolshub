import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

const CsvToJson = () => {
  const [csv, setCsv] = useState("");
  const [json, setJson] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = () => {
    try {
      const lines = csv.trim().split("\n");
      const headers = lines[0].split(",").map(h => h.trim().replace(/^"|"$/g, ""));
      const result = lines.slice(1).map(line => {
        const vals = line.split(",").map(v => v.trim().replace(/^"|"$/g, ""));
        return headers.reduce((obj, h, i) => ({ ...obj, [h]: vals[i] || "" }), {});
      });
      setJson(JSON.stringify(result, null, 2));
    } catch { setJson("Error: Invalid CSV format"); }
  };

  const copy = () => { navigator.clipboard.writeText(json); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="CSV to JSON Converter" description="Convert CSV data to JSON format instantly.">
      <div className="space-y-4">
        <textarea value={csv} onChange={e => setCsv(e.target.value)} placeholder="Paste CSV here (first row = headers)..." className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
        <Button onClick={convert} className="w-full">Convert to JSON</Button>
        {json && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
            </Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm overflow-auto max-h-[400px]">{json}</pre>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CsvToJson;

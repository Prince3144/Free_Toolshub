import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check, Download } from "lucide-react";

const JsonToCsv = () => {
  const [input, setInput] = useState("");
  const [csv, setCsv] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = () => {
    try {
      const data = JSON.parse(input);
      if (!Array.isArray(data) || data.length === 0) { setCsv("Error: JSON must be an array of objects"); return; }
      const headers = Object.keys(data[0]);
      const rows = data.map((row: any) => headers.map(h => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(","));
      setCsv([headers.join(","), ...rows].join("\n"));
    } catch { setCsv("Error: Invalid JSON"); }
  };

  const copy = () => { navigator.clipboard.writeText(csv); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "data.csv"; a.click();
  };

  return (
    <ToolLayout title="JSON to CSV Converter" description="Convert JSON arrays to CSV format.">
      <div className="space-y-4">
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder='Paste JSON array here: [{"name":"John","age":30}]' className="w-full h-40 rounded-lg border border-input bg-background p-3 text-sm font-mono" />
        <Button onClick={convert} className="w-full">Convert to CSV</Button>
        {csv && !csv.startsWith("Error") && (
          <div className="relative">
            <div className="absolute top-2 right-2 flex gap-1">
              <Button size="sm" variant="ghost" onClick={copy} className="gap-1">
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" variant="ghost" onClick={download} className="gap-1"><Download className="h-3 w-3" /> Download</Button>
            </div>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm overflow-auto max-h-[400px]">{csv}</pre>
          </div>
        )}
        {csv && csv.startsWith("Error") && <p className="text-sm text-destructive">{csv}</p>}
      </div>
    </ToolLayout>
  );
};

export default JsonToCsv;

import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const HtmlToPdf = () => {
  const [html, setHtml] = useState(`<h1>Hello World</h1>\n<p>This is a sample HTML document.</p>\n<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</ul>`);

  const convertToPdf = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`<!DOCTYPE html><html><head><title>Print</title><style>body{font-family:sans-serif;padding:20px;}</style></head><body>${html}</body></html>`);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <ToolLayout title="HTML to PDF Converter" description="Convert HTML content to PDF using your browser's print function.">
      <div className="space-y-4">
        <Textarea placeholder="Enter HTML code…" value={html} onChange={e => setHtml(e.target.value)} className="min-h-[200px] font-mono text-sm" />
        
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground mb-2 font-semibold">Preview:</p>
          <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
        </div>

        <Button onClick={convertToPdf} className="w-full gap-2"><Download className="h-4 w-4" /> Convert to PDF (Print)</Button>
      </div>
    </ToolLayout>
  );
};

export default HtmlToPdf;

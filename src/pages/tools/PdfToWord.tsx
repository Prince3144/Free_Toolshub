import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2, Copy, Check } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

const PdfToWord = () => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (file.type !== "application/pdf") return;
    setLoading(true);
    setFileName(file.name);
    setText("");

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map((item: any) => item.str).join(" ");
        fullText += `--- Page ${i} ---\n${pageText}\n\n`;
      }

      setText(fullText.trim());
    } catch (err) {
      console.error("PDF processing error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const downloadAsTxt = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${fileName.replace(".pdf", "")}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout title="PDF to Word Converter" description="Extract text from PDF documents. Download as a text file or copy directly.">
      <div className="space-y-6">
        <div
          className="rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center cursor-pointer hover:border-primary/40 transition-colors"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
        >
          <input ref={fileInputRef} type="file" accept=".pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="font-display font-semibold text-foreground">Drop a PDF here or click to browse</p>
          <p className="text-sm text-muted-foreground mt-1">Text will be extracted from all pages</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-2 py-8">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-muted-foreground">Extracting text…</span>
          </div>
        )}

        {text && (
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="font-display font-semibold text-foreground">Extracted Text</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={copyText} className="gap-1">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
                <Button size="sm" onClick={downloadAsTxt} className="gap-1">
                  <Download className="h-4 w-4" /> Download .txt
                </Button>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 max-h-96 overflow-y-auto">
              <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">{text}</pre>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PdfToWord;

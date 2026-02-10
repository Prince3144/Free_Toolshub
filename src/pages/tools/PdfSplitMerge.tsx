import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PDFDocument } from "pdf-lib";
import { Download, Upload, Merge, Scissors } from "lucide-react";

const PdfSplitMerge = () => {
  const [mode, setMode] = useState<"split" | "merge">("split");
  const [files, setFiles] = useState<File[]>([]);
  const [splitPages, setSplitPages] = useState("1");
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const split = async () => {
    if (!files[0]) return;
    setStatus("Splitting…");
    const data = await files[0].arrayBuffer();
    const pdf = await PDFDocument.load(data);
    const pages = splitPages.split(",").map(s => parseInt(s.trim()) - 1).filter(n => n >= 0 && n < pdf.getPageCount());
    
    for (const pageIdx of pages) {
      const newPdf = await PDFDocument.create();
      const [copied] = await newPdf.copyPages(pdf, [pageIdx]);
      newPdf.addPage(copied);
      const bytes = await newPdf.save();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" }));
      a.download = `page-${pageIdx + 1}.pdf`;
      a.click();
    }
    setStatus(`Extracted ${pages.length} page(s).`);
  };

  const merge = async () => {
    if (files.length < 2) return;
    setStatus("Merging…");
    const merged = await PDFDocument.create();
    for (const file of files) {
      const data = await file.arrayBuffer();
      const pdf = await PDFDocument.load(data);
      const pages = await merged.copyPages(pdf, pdf.getPageIndices());
      pages.forEach(p => merged.addPage(p));
    }
    const bytes = await merged.save();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" }));
    a.download = "merged.pdf";
    a.click();
    setStatus("PDFs merged successfully!");
  };

  return (
    <ToolLayout title="PDF Split & Merge" description="Split PDF pages or merge multiple PDFs into one file.">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Button variant={mode === "split" ? "default" : "outline"} onClick={() => { setMode("split"); setFiles([]); setStatus(""); }} className="gap-2">
            <Scissors className="h-4 w-4" /> Split
          </Button>
          <Button variant={mode === "merge" ? "default" : "outline"} onClick={() => { setMode("merge"); setFiles([]); setStatus(""); }} className="gap-2">
            <Merge className="h-4 w-4" /> Merge
          </Button>
        </div>

        <div className="rounded-lg border-2 border-dashed border-border p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => inputRef.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">{mode === "split" ? "Upload a PDF to split" : "Upload multiple PDFs to merge"}</p>
          <input ref={inputRef} type="file" accept=".pdf" multiple={mode === "merge"} onChange={handleFiles} className="hidden" />
        </div>

        {files.length > 0 && (
          <div className="text-sm text-muted-foreground">
            {files.map((f, i) => <p key={i}>📄 {f.name}</p>)}
          </div>
        )}

        {mode === "split" && files.length > 0 && (
          <div className="flex gap-2 items-center">
            <Input placeholder="Page numbers (e.g. 1,3,5)" value={splitPages} onChange={e => setSplitPages(e.target.value)} className="flex-1" />
            <Button onClick={split} className="gap-2"><Download className="h-4 w-4" /> Split</Button>
          </div>
        )}

        {mode === "merge" && files.length >= 2 && (
          <Button onClick={merge} className="gap-2 w-full"><Download className="h-4 w-4" /> Merge PDFs</Button>
        )}

        {status && <p className="text-sm text-primary font-medium">{status}</p>}
      </div>
    </ToolLayout>
  );
};

export default PdfSplitMerge;

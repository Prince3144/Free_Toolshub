import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2, Image } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

const PdfToJpg = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (file.type !== "application/pdf") return;
    setLoading(true);
    setFileName(file.name);
    setImages([]);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const rendered: string[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({ canvasContext: ctx, viewport }).promise;
        rendered.push(canvas.toDataURL("image/jpeg", 0.92));
      }

      setImages(rendered);
    } catch (err) {
      console.error("PDF processing error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const downloadImage = (dataUrl: string, index: number) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${fileName.replace(".pdf", "")}-page-${index + 1}.jpg`;
    a.click();
  };

  const downloadAll = () => images.forEach((img, i) => downloadImage(img, i));

  return (
    <ToolLayout title="PDF to JPG Converter" description="Convert PDF pages to high-quality JPG images instantly in your browser.">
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
          <p className="text-sm text-muted-foreground mt-1">PDF files up to 50MB</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-2 py-8">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-muted-foreground">Converting pages…</span>
          </div>
        )}

        {images.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-foreground">{images.length} page{images.length > 1 ? "s" : ""} converted</p>
              <Button onClick={downloadAll} className="gap-2"><Download className="h-4 w-4" /> Download All</Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {images.map((img, i) => (
                <div key={i} className="group relative rounded-lg border border-border overflow-hidden bg-card card-shadow">
                  <img src={img} alt={`Page ${i + 1}`} className="w-full" />
                  <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="sm" variant="secondary" onClick={() => downloadImage(img, i)} className="gap-1">
                      <Image className="h-3 w-3" /> Page {i + 1}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default PdfToJpg;

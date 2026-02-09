import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const RemoveBackground = () => {
  const [originalSrc, setOriginalSrc] = useState("");
  const [resultSrc, setResultSrc] = useState("");
  const [loading, setLoading] = useState(false);
  const [threshold, setThreshold] = useState([30]);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const processImage = useCallback((img: HTMLImageElement, thresh: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Sample corners to detect background color
    const corners = [
      0, // top-left
      (canvas.width - 1) * 4, // top-right
      (canvas.height - 1) * canvas.width * 4, // bottom-left
      ((canvas.height - 1) * canvas.width + canvas.width - 1) * 4, // bottom-right
    ];

    let bgR = 0, bgG = 0, bgB = 0;
    corners.forEach((i) => { bgR += data[i]; bgG += data[i + 1]; bgB += data[i + 2]; });
    bgR /= 4; bgG /= 4; bgB /= 4;

    for (let i = 0; i < data.length; i += 4) {
      const dist = Math.sqrt((data[i] - bgR) ** 2 + (data[i + 1] - bgG) ** 2 + (data[i + 2] - bgB) ** 2);
      if (dist < thresh * 4.4) {
        data[i + 3] = 0; // Set alpha to 0
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas.toDataURL("image/png");
  }, []);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setFileName(file.name);
    setLoading(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      setOriginalSrc(src);
      const img = new window.Image();
      img.onload = () => {
        imgRef.current = img;
        setResultSrc(processImage(img, threshold[0]));
        setLoading(false);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  }, [processImage, threshold]);

  const reprocess = (val: number[]) => {
    setThreshold(val);
    if (imgRef.current) {
      setResultSrc(processImage(imgRef.current, val[0]));
    }
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = resultSrc;
    a.download = `${fileName.replace(/\.\w+$/, "")}-no-bg.png`;
    a.click();
  };

  return (
    <ToolLayout title="Remove Background" description="Remove backgrounds from images using color detection. Works best with solid-color backgrounds.">
      <div className="space-y-6">
        <div
          className="rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center cursor-pointer hover:border-primary/40 transition-colors"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
        >
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="font-display font-semibold text-foreground">Drop an image here or click to browse</p>
          <p className="text-sm text-muted-foreground mt-1">Best results with solid-color backgrounds</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-2 py-8">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-muted-foreground">Processing…</span>
          </div>
        )}

        {resultSrc && (
          <div className="space-y-4">
            <div className="rounded-lg border border-border bg-card p-4">
              <label className="text-sm font-medium text-foreground mb-2 block">Sensitivity: {threshold[0]}</label>
              <Slider value={threshold} onValueChange={reprocess} min={5} max={80} step={1} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border overflow-hidden">
                <p className="text-xs text-muted-foreground p-2 text-center bg-muted/30">Original</p>
                <img src={originalSrc} alt="Original" className="w-full" />
              </div>
              <div className="rounded-lg border border-border overflow-hidden" style={{ background: "repeating-conic-gradient(hsl(var(--muted)) 0% 25%, transparent 0% 50%) 0 0 / 16px 16px" }}>
                <p className="text-xs text-muted-foreground p-2 text-center bg-muted/30">Result</p>
                <img src={resultSrc} alt="Result" className="w-full" />
              </div>
            </div>

            <Button onClick={download} className="gap-2 w-full"><Download className="h-4 w-4" /> Download PNG</Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default RemoveBackground;

import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

const ImageCompressor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [quality, setQuality] = useState([80]);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOriginalSize(file.size);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
      compress(ev.target?.result as string, quality[0]);
    };
    reader.readAsDataURL(file);
  };

  const compress = (src: string, q: number) => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const img = new window.Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const dataUrl = canvas.toDataURL("image/jpeg", q / 100);
      setCompressedUrl(dataUrl);
      setCompressedSize(Math.round((dataUrl.length * 3) / 4));
    };
    img.src = src;
  };

  const handleQualityChange = (val: number[]) => {
    setQuality(val);
    if (image) compress(image, val[0]);
  };

  const download = () => {
    if (!compressedUrl) return;
    const a = document.createElement("a");
    a.href = compressedUrl;
    a.download = "compressed-image.jpg";
    a.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  return (
    <ToolLayout title="Image Compressor" description="Compress images to reduce file size while maintaining quality.">
      {!image ? (
        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/50 p-12 cursor-pointer hover:border-primary/50 transition-colors">
          <p className="font-display text-lg font-semibold text-foreground mb-1">Drop an image or click to upload</p>
          <p className="text-sm text-muted-foreground">PNG, JPG, WEBP supported</p>
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </label>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="rounded-lg border border-border bg-card p-4 card-shadow">
              <p className="text-xs text-muted-foreground">Original</p>
              <p className="font-display text-lg font-bold text-foreground">{formatSize(originalSize)}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4 card-shadow">
              <p className="text-xs text-muted-foreground">Compressed</p>
              <p className="font-display text-lg font-bold text-primary">{formatSize(compressedSize)}</p>
            </div>
          </div>
          <div>
            <Label>Quality: {quality[0]}%</Label>
            <Slider value={quality} onValueChange={handleQualityChange} min={10} max={100} step={5} className="mt-2" />
          </div>
          {compressedUrl && <img src={compressedUrl} alt="Compressed preview" className="max-h-64 rounded-lg border border-border mx-auto" />}
          <div className="flex justify-center gap-3">
            <Button onClick={download}>Download Compressed</Button>
            <Button variant="outline" onClick={() => { setImage(null); setCompressedUrl(null); }}>New Image</Button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </ToolLayout>
  );
};

export default ImageCompressor;

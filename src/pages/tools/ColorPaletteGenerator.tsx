import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Copy, Check } from "lucide-react";

const rgbToHex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");

const extractColors = (canvas: HTMLCanvasElement, count: number) => {
  const ctx = canvas.getContext("2d")!;
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const buckets: Record<string, { r: number; g: number; b: number; count: number }> = {};
  
  for (let i = 0; i < data.length; i += 16) {
    const r = Math.round(data[i] / 32) * 32;
    const g = Math.round(data[i + 1] / 32) * 32;
    const b = Math.round(data[i + 2] / 32) * 32;
    const key = `${r},${g},${b}`;
    if (!buckets[key]) buckets[key] = { r, g, b, count: 0 };
    buckets[key].count++;
  }

  return Object.values(buckets)
    .sort((a, b) => b.count - a.count)
    .slice(0, count)
    .map(c => rgbToHex(c.r, c.g, c.b));
};

const ColorPaletteGenerator = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [colors, setColors] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(img.width, 200);
      canvas.height = Math.min(img.height, 200);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      setColors(extractColors(canvas, 8));
    };
    img.src = url;
  };

  const copy = (hex: string) => { navigator.clipboard.writeText(hex); setCopied(hex); setTimeout(() => setCopied(""), 1500); };

  return (
    <ToolLayout title="Color Palette Generator" description="Extract dominant colors from any image.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-border p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => inputRef.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Upload an image to extract colors</p>
          <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </div>

        {imageUrl && <img src={imageUrl} alt="Uploaded" className="w-full max-h-[250px] object-contain rounded-lg border border-border" />}

        {colors.length > 0 && (
          <div className="grid grid-cols-4 gap-3">
            {colors.map(hex => (
              <button key={hex} onClick={() => copy(hex)}
                className="rounded-lg border border-border overflow-hidden hover:scale-105 transition-transform">
                <div className="h-16" style={{ backgroundColor: hex }} />
                <div className="p-2 text-xs font-mono text-center bg-card flex items-center justify-center gap-1">
                  {copied === hex ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3 text-muted-foreground" />}
                  {hex}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default ColorPaletteGenerator;

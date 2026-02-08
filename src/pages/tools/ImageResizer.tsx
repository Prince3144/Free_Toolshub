import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ImageResizer = () => {
  const [image, setImage] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [keepRatio, setKeepRatio] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.onload = () => {
        setOriginalSize({ w: img.width, h: img.height });
        setWidth(img.width);
        setHeight(img.height);
        setImage(ev.target?.result as string);
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleWidthChange = (w: number) => {
    setWidth(w);
    if (keepRatio && originalSize.w) setHeight(Math.round((w / originalSize.w) * originalSize.h));
  };

  const handleHeightChange = (h: number) => {
    setHeight(h);
    if (keepRatio && originalSize.h) setWidth(Math.round((h / originalSize.h) * originalSize.w));
  };

  const download = () => {
    if (!image || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    canvas.width = width;
    canvas.height = height;
    const img = new window.Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "resized-image.png";
      a.click();
    };
    img.src = image;
  };

  return (
    <ToolLayout title="Image Resizer" description="Resize images to any dimension instantly in your browser.">
      {!image ? (
        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/50 p-12 cursor-pointer hover:border-primary/50 transition-colors">
          <p className="font-display text-lg font-semibold text-foreground mb-1">Drop an image or click to upload</p>
          <p className="text-sm text-muted-foreground">PNG, JPG, WEBP supported</p>
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
        </label>
      ) : (
        <div className="space-y-4">
          <img src={image} alt="Preview" className="max-h-64 rounded-lg border border-border mx-auto" />
          <p className="text-sm text-muted-foreground text-center">Original: {originalSize.w} × {originalSize.h}px</p>
          <div className="flex items-end gap-4 justify-center">
            <div>
              <Label>Width (px)</Label>
              <Input type="number" value={width} onChange={(e) => handleWidthChange(Number(e.target.value))} className="w-28" />
            </div>
            <span className="pb-2 text-muted-foreground">×</span>
            <div>
              <Label>Height (px)</Label>
              <Input type="number" value={height} onChange={(e) => handleHeightChange(Number(e.target.value))} className="w-28" />
            </div>
          </div>
          <label className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
            <input type="checkbox" checked={keepRatio} onChange={(e) => setKeepRatio(e.target.checked)} />
            Keep aspect ratio
          </label>
          <div className="flex justify-center gap-3">
            <Button onClick={download}>Download Resized Image</Button>
            <Button variant="outline" onClick={() => setImage(null)}>New Image</Button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </ToolLayout>
  );
};

export default ImageResizer;

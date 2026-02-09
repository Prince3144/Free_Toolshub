import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

const QrCodeGenerator = () => {
  const [text, setText] = useState("https://example.com");
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const canvasRef = useRef<HTMLDivElement>(null);

  const download = () => {
    const canvas = canvasRef.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    a.click();
  };

  return (
    <ToolLayout title="QR Code Generator" description="Generate QR codes from any text or URL. Download as PNG.">
      <div className="space-y-5">
        <Input
          placeholder="Enter text or URL…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="text-base"
        />

        <div className="flex flex-wrap gap-4 items-center text-sm">
          <label className="flex items-center gap-2">
            Size:
            <select
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="rounded border border-input bg-background px-2 py-1"
            >
              <option value={128}>128px</option>
              <option value={256}>256px</option>
              <option value={512}>512px</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            Color: <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-8 w-8 rounded border cursor-pointer" />
          </label>
          <label className="flex items-center gap-2">
            Background: <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-8 w-8 rounded border cursor-pointer" />
          </label>
        </div>

        {text && (
          <div className="flex flex-col items-center gap-4">
            <div ref={canvasRef} className="rounded-xl border border-border bg-card p-6 card-shadow inline-block">
              <QRCodeCanvas value={text} size={size} fgColor={fgColor} bgColor={bgColor} level="H" />
            </div>
            <Button onClick={download} className="gap-2">
              <Download className="h-4 w-4" /> Download PNG
            </Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default QrCodeGenerator;

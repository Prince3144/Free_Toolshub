import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Copy, Check, RefreshCw } from "lucide-react";

const genColor = () => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

const hexToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b, str: `rgb(${r}, ${g}, ${b})` };
};

const hexToHsl = (hex: string) => {
  let { r, g, b } = hexToRgb(hex);
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
};

const RandomColor = () => {
  const [colors, setColors] = useState<string[]>([genColor()]);
  const [copied, setCopied] = useState("");

  const generate = () => setColors([genColor(), ...colors.slice(0, 11)]);
  const generatePalette = () => setColors(Array.from({ length: 6 }, genColor));
  const copy = (val: string) => { navigator.clipboard.writeText(val); setCopied(val); setTimeout(() => setCopied(""), 1500); };

  return (
    <ToolLayout title="Random Color Generator" description="Generate random colors with HEX, RGB, and HSL values.">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={generate} className="gap-2 flex-1"><RefreshCw className="h-4 w-4" /> Random Color</Button>
          <Button onClick={generatePalette} variant="outline" className="flex-1">Random Palette (6)</Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {colors.map((c, i) => (
            <div key={i} className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="h-24" style={{ backgroundColor: c }} />
              <div className="p-3 space-y-1">
                {[c, hexToRgb(c).str, hexToHsl(c)].map(val => (
                  <button key={val} onClick={() => copy(val)} className="flex items-center gap-1 text-xs font-mono w-full hover:text-primary transition-colors">
                    {copied === val ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {val}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default RandomColor;

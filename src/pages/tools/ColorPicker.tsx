import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const ColorPicker = () => {
  const [color, setColor] = useState("#2F855A");

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const rgb = hexToRgb(color);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const formats = [
    { label: "HEX", value: color.toUpperCase() },
    { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
  ];

  return (
    <ToolLayout title="Color Picker & Converter" description="Pick a color and convert between HEX, RGB, and HSL formats.">
      <div className="flex flex-col items-center gap-6">
        <div className="w-full max-w-sm">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full h-48 rounded-xl cursor-pointer border border-border"
          />
        </div>
        <Input
          value={color}
          onChange={(e) => { if (/^#[0-9A-Fa-f]{0,6}$/.test(e.target.value)) setColor(e.target.value); }}
          className="max-w-sm text-center font-mono text-lg"
          placeholder="#000000"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
          {formats.map((f) => (
            <div key={f.label} className="rounded-lg border border-border bg-card p-4 text-center card-shadow">
              <p className="text-xs text-muted-foreground mb-1">{f.label}</p>
              <p className="font-mono text-sm font-semibold text-foreground">{f.value}</p>
              <Button variant="outline" size="sm" className="mt-2 text-xs" onClick={() => navigator.clipboard.writeText(f.value)}>
                Copy
              </Button>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default ColorPicker;

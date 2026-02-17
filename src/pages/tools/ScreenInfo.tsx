import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

const ScreenInfo = () => {
  const [info, setInfo] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      setInfo({
        "Screen Width": screen.width + "px",
        "Screen Height": screen.height + "px",
        "Available Width": screen.availWidth + "px",
        "Available Height": screen.availHeight + "px",
        "Window Inner Width": window.innerWidth + "px",
        "Window Inner Height": window.innerHeight + "px",
        "Device Pixel Ratio": window.devicePixelRatio.toString(),
        "Color Depth": screen.colorDepth + " bit",
        "Orientation": screen.orientation?.type || "Unknown",
        "Touch Support": "ontouchstart" in window ? "Yes" : "No",
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <ToolLayout title="Screen Resolution Info" description="View your screen and window dimensions in real-time.">
      <div className="rounded-lg border border-border bg-card divide-y divide-border">
        {Object.entries(info).map(([k, v]) => (
          <div key={k} className="flex p-3 text-sm">
            <span className="w-44 font-medium text-muted-foreground">{k}</span>
            <span className="font-mono font-bold text-primary">{v}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-3">Resize your browser window to see values update in real-time.</p>
    </ToolLayout>
  );
};

export default ScreenInfo;

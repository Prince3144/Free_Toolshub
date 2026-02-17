import ToolLayout from "@/components/ToolLayout";

const features = [
  { name: "Service Worker", check: () => "serviceWorker" in navigator },
  { name: "Web Workers", check: () => typeof Worker !== "undefined" },
  { name: "WebSocket", check: () => "WebSocket" in window },
  { name: "LocalStorage", check: () => { try { localStorage.setItem("t", "t"); localStorage.removeItem("t"); return true; } catch { return false; } } },
  { name: "SessionStorage", check: () => { try { sessionStorage.setItem("t", "t"); sessionStorage.removeItem("t"); return true; } catch { return false; } } },
  { name: "IndexedDB", check: () => "indexedDB" in window },
  { name: "Geolocation", check: () => "geolocation" in navigator },
  { name: "Notifications", check: () => "Notification" in window },
  { name: "Clipboard API", check: () => "clipboard" in navigator },
  { name: "WebGL", check: () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } } },
  { name: "WebRTC", check: () => "RTCPeerConnection" in window },
  { name: "Fetch API", check: () => "fetch" in window },
  { name: "IntersectionObserver", check: () => "IntersectionObserver" in window },
  { name: "ResizeObserver", check: () => "ResizeObserver" in window },
  { name: "Web Animations", check: () => "animate" in document.createElement("div") },
  { name: "Touch Events", check: () => "ontouchstart" in window },
  { name: "Vibration API", check: () => "vibrate" in navigator },
  { name: "Share API", check: () => "share" in navigator },
  { name: "Bluetooth API", check: () => "bluetooth" in navigator },
  { name: "USB API", check: () => "usb" in navigator },
];

const BrowserFeatures = () => {
  const results = features.map(f => ({ ...f, supported: f.check() }));
  const supported = results.filter(r => r.supported).length;

  return (
    <ToolLayout title="Browser Feature Detector" description="Check which web APIs and features your browser supports.">
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-4 text-center">
          <p className="text-3xl font-bold text-primary">{supported}/{features.length}</p>
          <p className="text-sm text-muted-foreground">features supported</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {results.map(r => (
            <div key={r.name} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-sm">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${r.supported ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                {r.supported ? "✓" : "✗"}
              </span>
              <span>{r.name}</span>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
};

export default BrowserFeatures;

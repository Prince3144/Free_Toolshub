import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Camera, StopCircle, Upload, Copy, Check } from "lucide-react";

const QrScanner = () => {
  const [result, setResult] = useState("");
  const [scanning, setScanning] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intervalRef = useRef<number>(0);

  const startScan = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setScanning(true);
      setResult("");

      // Poll frames for QR detection using BarcodeDetector if available
      intervalRef.current = window.setInterval(async () => {
        if (!videoRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d")!;
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        
        if ("BarcodeDetector" in window) {
          try {
            // @ts-ignore
            const detector = new BarcodeDetector({ formats: ["qr_code"] });
            const barcodes = await detector.detect(canvas);
            if (barcodes.length > 0) {
              setResult(barcodes[0].rawValue);
              stopScan();
            }
          } catch {}
        }
      }, 500);
    } catch (err) {
      setResult("Camera access denied. Please allow camera permissions.");
    }
  };

  const stopScan = useCallback(() => {
    clearInterval(intervalRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    setScanning(false);
  }, []);

  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")!.drawImage(img, 0, 0);
      if ("BarcodeDetector" in window) {
        try {
          // @ts-ignore
          const detector = new BarcodeDetector({ formats: ["qr_code"] });
          const barcodes = await detector.detect(canvas);
          setResult(barcodes.length > 0 ? barcodes[0].rawValue : "No QR code found in image.");
        } catch {
          setResult("QR detection not supported in this browser.");
        }
      } else {
        setResult("BarcodeDetector API not supported. Try Chrome or Edge.");
      }
    };
  };

  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="QR Code Scanner" description="Scan QR codes using your webcam or by uploading an image.">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={scanning ? stopScan : startScan} className="gap-2">
            {scanning ? <><StopCircle className="h-4 w-4" /> Stop</> : <><Camera className="h-4 w-4" /> Start Webcam</>}
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => document.getElementById("qr-upload")?.click()}>
            <Upload className="h-4 w-4" /> Upload Image
          </Button>
          <input id="qr-upload" type="file" accept="image/*" onChange={handleImage} className="hidden" />
        </div>

        <div className="relative rounded-lg overflow-hidden border border-border bg-card aspect-video">
          <video ref={videoRef} className="w-full h-full object-cover" playsInline />
          <canvas ref={canvasRef} className="hidden" />
          {!scanning && !result && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
              Start webcam or upload an image
            </div>
          )}
        </div>

        {result && (
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-semibold text-muted-foreground">Result:</span>
              <Button size="sm" variant="ghost" onClick={copy} className="gap-1">
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <p className="text-sm font-mono break-all">{result}</p>
            {result.startsWith("http") && (
              <a href={result} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline mt-1 block">
                Open link →
              </a>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default QrScanner;

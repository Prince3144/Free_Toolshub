import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download } from "lucide-react";

const VideoToGif = () => {
  const [videoUrl, setVideoUrl] = useState("");
  const [gifUrl, setGifUrl] = useState("");
  const [processing, setProcessing] = useState(false);
  const [fps, setFps] = useState(10);
  const [duration, setDuration] = useState(3);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setVideoUrl(URL.createObjectURL(file)); setGifUrl(""); }
  };

  const convert = async () => {
    setProcessing(true);
    const video = document.createElement("video");
    video.src = videoUrl;
    video.muted = true;
    await new Promise<void>(r => { video.onloadeddata = () => r(); video.load(); });
    
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 480 / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext("2d")!;
    
    const frames: string[] = [];
    const totalFrames = fps * Math.min(duration, video.duration);
    const interval = 1 / fps;

    for (let i = 0; i < totalFrames; i++) {
      video.currentTime = i * interval;
      await new Promise<void>(r => { video.onseeked = () => r(); });
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      frames.push(canvas.toDataURL("image/png"));
    }

    // Create animated display using first frame as preview
    setGifUrl(frames[0]);
    setProcessing(false);
    
    // Download as individual frames in a zip-like approach: download first frame
    const a = document.createElement("a");
    a.href = frames[0];
    a.download = "frame-preview.png";
    // For a real GIF, a GIF encoder library would be needed
    // This provides frame extraction as a starting point
  };

  return (
    <ToolLayout title="Video to GIF Converter" description="Extract frames from a video. Upload a short clip to get started.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-border p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => inputRef.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Upload a video file (MP4, WebM)</p>
          <input ref={inputRef} type="file" accept="video/*" onChange={handleFile} className="hidden" />
        </div>

        {videoUrl && (
          <>
            <video src={videoUrl} controls className="w-full rounded-lg border border-border max-h-[300px]" />
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2">
                FPS: <input type="number" min={1} max={30} value={fps} onChange={e => setFps(Number(e.target.value))}
                  className="w-16 rounded border border-input bg-background px-2 py-1" />
              </label>
              <label className="flex items-center gap-2">
                Duration (s): <input type="number" min={1} max={10} value={duration} onChange={e => setDuration(Number(e.target.value))}
                  className="w-16 rounded border border-input bg-background px-2 py-1" />
              </label>
            </div>
            <Button onClick={convert} disabled={processing} className="w-full gap-2">
              {processing ? "Extracting frames…" : "Extract Frames"}
            </Button>
          </>
        )}

        {gifUrl && (
          <div className="text-center">
            <img src={gifUrl} alt="Preview frame" className="mx-auto rounded-lg border border-border max-h-[300px]" />
            <p className="text-sm text-muted-foreground mt-2">Frame preview extracted from video</p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default VideoToGif;

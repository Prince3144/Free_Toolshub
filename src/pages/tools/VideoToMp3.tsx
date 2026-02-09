import { useState, useRef, useCallback } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, Loader2, Play } from "lucide-react";

const VideoToMp3 = () => {
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [duration, setDuration] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("video/")) return;
    setFileName(file.name);
    setLoading(true);
    setAudioUrl("");

    try {
      const arrayBuffer = await file.arrayBuffer();
      const audioContext = new AudioContext();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

      const mins = Math.floor(audioBuffer.duration / 60);
      const secs = Math.floor(audioBuffer.duration % 60);
      setDuration(`${mins}:${secs.toString().padStart(2, "0")}`);

      // Render to WAV
      const numChannels = audioBuffer.numberOfChannels;
      const sampleRate = audioBuffer.sampleRate;
      const length = audioBuffer.length;
      const wavBuffer = new ArrayBuffer(44 + length * numChannels * 2);
      const view = new DataView(wavBuffer);

      const writeString = (offset: number, str: string) => {
        for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
      };

      writeString(0, "RIFF");
      view.setUint32(4, 36 + length * numChannels * 2, true);
      writeString(8, "WAVE");
      writeString(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, numChannels, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * numChannels * 2, true);
      view.setUint16(32, numChannels * 2, true);
      view.setUint16(34, 16, true);
      writeString(36, "data");
      view.setUint32(40, length * numChannels * 2, true);

      let offset = 44;
      for (let i = 0; i < length; i++) {
        for (let ch = 0; ch < numChannels; ch++) {
          const sample = Math.max(-1, Math.min(1, audioBuffer.getChannelData(ch)[i]));
          view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
          offset += 2;
        }
      }

      const blob = new Blob([wavBuffer], { type: "audio/wav" });
      setAudioUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error("Audio extraction error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const download = () => {
    const a = document.createElement("a");
    a.href = audioUrl;
    a.download = `${fileName.replace(/\.\w+$/, "")}.wav`;
    a.click();
  };

  return (
    <ToolLayout title="Video to Audio Converter" description="Extract audio from video files and download as WAV. All processing happens in your browser.">
      <div className="space-y-6">
        <div
          className="rounded-xl border-2 border-dashed border-border bg-card/50 p-12 text-center cursor-pointer hover:border-primary/40 transition-colors"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
        >
          <input ref={fileInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
          <p className="font-display font-semibold text-foreground">Drop a video file here or click to browse</p>
          <p className="text-sm text-muted-foreground mt-1">Supports MP4, WebM, and other formats</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-2 py-8">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-muted-foreground">Extracting audio…</span>
          </div>
        )}

        {audioUrl && (
          <div className="rounded-xl border border-border bg-card p-6 card-shadow space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-foreground">{fileName.replace(/\.\w+$/, "")}.wav</p>
                <p className="text-sm text-muted-foreground">Duration: {duration}</p>
              </div>
              <Play className="h-5 w-5 text-primary" />
            </div>
            <audio controls src={audioUrl} className="w-full" />
            <Button onClick={download} className="gap-2 w-full"><Download className="h-4 w-4" /> Download WAV</Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default VideoToMp3;

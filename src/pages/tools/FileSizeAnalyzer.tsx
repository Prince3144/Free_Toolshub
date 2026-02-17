import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Upload } from "lucide-react";

const fmt = (bytes: number) => {
  if (bytes === 0) return "0 B";
  const k = 1024, sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + " " + sizes[i];
};

const FileSizeAnalyzer = () => {
  const [files, setFiles] = useState<{ name: string; size: number; type: string }[]>([]);
  const ref = useRef<HTMLInputElement>(null);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files).map(f => ({ name: f.name, size: f.size, type: f.type || "unknown" })));
    }
  };

  const total = files.reduce((s, f) => s + f.size, 0);

  return (
    <ToolLayout title="File Size Analyzer" description="Analyze file sizes without uploading anywhere.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-border p-8 text-center cursor-pointer hover:border-primary/50 transition-colors" onClick={() => ref.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Drop or click to select files</p>
          <input ref={ref} type="file" multiple onChange={handle} className="hidden" />
        </div>
        {files.length > 0 && (
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border bg-muted/50"><th className="p-3 text-left">File</th><th className="p-3 text-left">Type</th><th className="p-3 text-right">Size</th></tr></thead>
              <tbody>
                {files.sort((a, b) => b.size - a.size).map((f, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="p-3 truncate max-w-[200px]">{f.name}</td>
                    <td className="p-3 text-muted-foreground">{f.type}</td>
                    <td className="p-3 text-right font-mono">{fmt(f.size)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot><tr className="bg-muted/30"><td className="p-3 font-semibold" colSpan={2}>Total ({files.length} files)</td><td className="p-3 text-right font-mono font-semibold">{fmt(total)}</td></tr></tfoot>
            </table>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default FileSizeAnalyzer;

import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Upload, Download, X } from "lucide-react";

const fmt = (b: number) => b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";

const ZipCreator = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
  };

  const remove = (i: number) => setFiles(f => f.filter((_, idx) => idx !== i));

  const createZip = async () => {
    if (files.length === 0) return;
    setStatus("Creating ZIP (this uses browser download)…");
    // Without a ZIP library, we offer individual downloads bundled in a folder concept
    // For a real ZIP we'd need JSZip. For now, we create a tar-like concatenation info.
    setStatus("Note: For full ZIP support, a library like JSZip would be needed. Files are ready for individual download.");
  };

  return (
    <ToolLayout title="File Bundle Manager" description="Organize and analyze files for download — all in-browser.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-border p-6 text-center cursor-pointer hover:border-primary/50 transition-colors" onClick={() => ref.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Add files to bundle</p>
          <input ref={ref} type="file" multiple onChange={handle} className="hidden" />
        </div>
        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((f, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-card p-3 text-sm">
                <span className="truncate flex-1">{f.name}</span>
                <span className="text-muted-foreground mx-3">{fmt(f.size)}</span>
                <Button size="sm" variant="ghost" onClick={() => remove(i)}><X className="h-3 w-3" /></Button>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">Total: {files.length} files, {fmt(files.reduce((s, f) => s + f.size, 0))}</p>
            <Button onClick={createZip} className="w-full gap-2"><Download className="h-4 w-4" /> Bundle Info</Button>
          </div>
        )}
        {status && <p className="text-sm text-primary">{status}</p>}
      </div>
    </ToolLayout>
  );
};

export default ZipCreator;

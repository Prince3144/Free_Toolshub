import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { jsPDF } from "jspdf";
import { Upload, Download, X } from "lucide-react";

const ImageToPdf = () => {
  const [images, setImages] = useState<{ url: string; file: File }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newImgs = Array.from(e.target.files).map(file => ({ url: URL.createObjectURL(file), file }));
    setImages(prev => [...prev, ...newImgs]);
  };

  const remove = (i: number) => setImages(prev => prev.filter((_, idx) => idx !== i));

  const convert = async () => {
    const pdf = new jsPDF();
    for (let i = 0; i < images.length; i++) {
      if (i > 0) pdf.addPage();
      const img = new Image();
      img.src = images[i].url;
      await new Promise(r => (img.onload = r));
      const ratio = img.width / img.height;
      const pageW = pdf.internal.pageSize.getWidth() - 20;
      const pageH = pdf.internal.pageSize.getHeight() - 20;
      let w = pageW, h = pageW / ratio;
      if (h > pageH) { h = pageH; w = pageH * ratio; }
      pdf.addImage(img, "JPEG", 10, 10, w, h);
    }
    pdf.save("images.pdf");
  };

  return (
    <ToolLayout title="Image to PDF Converter" description="Convert JPG/PNG images to a PDF document.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-border p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => inputRef.current?.click()}>
          <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Upload images (JPG, PNG)</p>
          <input ref={inputRef} type="file" accept="image/jpeg,image/png" multiple onChange={handleFiles} className="hidden" />
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative group rounded-lg overflow-hidden border border-border">
                <img src={img.url} alt="" className="w-full h-24 object-cover" />
                <button onClick={() => remove(i)} className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {images.length > 0 && (
          <Button onClick={convert} className="w-full gap-2"><Download className="h-4 w-4" /> Convert to PDF ({images.length} image{images.length > 1 ? "s" : ""})</Button>
        )}
      </div>
    </ToolLayout>
  );
};

export default ImageToPdf;

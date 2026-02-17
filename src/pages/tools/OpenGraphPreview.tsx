import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const OpenGraphPreview = () => {
  const [title, setTitle] = useState("My Website Title");
  const [desc, setDesc] = useState("A description of the page content.");
  const [image, setImage] = useState("https://via.placeholder.com/1200x630");
  const [url, setUrl] = useState("https://example.com");

  return (
    <ToolLayout title="Open Graph Preview" description="Preview how your page will look when shared on social media.">
      <div className="space-y-4">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="OG Title" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="OG Description" className="w-full h-16 rounded-lg border border-input bg-background p-3 text-sm" />
        <input value={image} onChange={e => setImage(e.target.value)} placeholder="OG Image URL" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Page URL" className="w-full rounded-lg border border-input bg-background p-3 text-sm" />

        <div className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">Facebook / LinkedIn Preview</p>
          <div className="rounded-lg border border-border bg-card overflow-hidden max-w-lg">
            {image && <img src={image} alt="OG Preview" className="w-full h-48 object-cover" onError={e => (e.currentTarget.style.display = "none")} />}
            <div className="p-4">
              <p className="text-xs text-muted-foreground uppercase">{new URL(url || "https://example.com").hostname}</p>
              <p className="font-semibold text-foreground mt-1">{title}</p>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{desc}</p>
            </div>
          </div>

          <p className="text-sm font-medium text-muted-foreground">Twitter Preview</p>
          <div className="rounded-xl border border-border bg-card overflow-hidden max-w-lg">
            {image && <img src={image} alt="Twitter Preview" className="w-full h-48 object-cover" onError={e => (e.currentTarget.style.display = "none")} />}
            <div className="p-3">
              <p className="font-semibold text-foreground text-sm">{title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{desc}</p>
              <p className="text-xs text-muted-foreground mt-1">🔗 {new URL(url || "https://example.com").hostname}</p>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default OpenGraphPreview;

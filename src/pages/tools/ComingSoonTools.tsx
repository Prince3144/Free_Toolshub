import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

const ComingSoonTool = ({ title, description }: { title: string; description: string }) => (
  <ToolLayout title={title} description={description}>
    <div className="rounded-xl border border-border bg-card p-12 text-center card-shadow">
      <p className="font-display text-2xl font-bold text-foreground mb-2">🚧 Coming Soon</p>
      <p className="text-muted-foreground mb-6">
        This tool is currently under development. Check back soon!
      </p>
      <Button variant="outline" onClick={() => window.history.back()}>Go Back</Button>
    </div>
  </ToolLayout>
);

export const PdfToWord = () => <ComingSoonTool title="PDF to Word Converter" description="Convert PDF documents to editable Word files. Coming soon." />;
export const PdfToJpg = () => <ComingSoonTool title="PDF to JPG Converter" description="Convert PDF pages to JPG images. Coming soon." />;
export const RemoveBackground = () => <ComingSoonTool title="Remove Background" description="Automatically remove backgrounds from images. Coming soon." />;
export const VideoToMp3 = () => <ComingSoonTool title="Video to MP3 Converter" description="Extract audio from video files. Coming soon." />;
export const UrlShortener = () => <ComingSoonTool title="URL Shortener" description="Shorten long URLs into clean links. Coming soon." />;

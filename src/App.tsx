import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TextCaseConverter from "./pages/tools/TextCaseConverter";
import WordCounter from "./pages/tools/WordCounter";
import ColorPicker from "./pages/tools/ColorPicker";
import ImageResizer from "./pages/tools/ImageResizer";
import ImageCompressor from "./pages/tools/ImageCompressor";
import PdfToWord from "./pages/tools/PdfToWord";
import PdfToJpg from "./pages/tools/PdfToJpg";
import RemoveBackground from "./pages/tools/RemoveBackground";
import VideoToMp3 from "./pages/tools/VideoToMp3";
import UrlShortener from "./pages/tools/UrlShortener";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/tools/text-case-converter" element={<TextCaseConverter />} />
          <Route path="/tools/word-counter" element={<WordCounter />} />
          <Route path="/tools/color-picker" element={<ColorPicker />} />
          <Route path="/tools/image-resizer" element={<ImageResizer />} />
          <Route path="/tools/image-compressor" element={<ImageCompressor />} />
          <Route path="/tools/pdf-to-word" element={<PdfToWord />} />
          <Route path="/tools/pdf-to-jpg" element={<PdfToJpg />} />
          <Route path="/tools/remove-background" element={<RemoveBackground />} />
          <Route path="/tools/video-to-mp3" element={<VideoToMp3 />} />
          <Route path="/tools/url-shortener" element={<UrlShortener />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

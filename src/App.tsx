import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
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
import JsonFormatter from "./pages/tools/JsonFormatter";
import Base64Tool from "./pages/tools/Base64Tool";
import QrCodeGenerator from "./pages/tools/QrCodeGenerator";
import MarkdownPreview from "./pages/tools/MarkdownPreview";
import LoremIpsum from "./pages/tools/LoremIpsum";
import HashGenerator from "./pages/tools/HashGenerator";
import CssMinifier from "./pages/tools/CssMinifier";
import RegexTester from "./pages/tools/RegexTester";
import PdfSplitMerge from "./pages/tools/PdfSplitMerge";
import ImageToPdf from "./pages/tools/ImageToPdf";
import VideoToGif from "./pages/tools/VideoToGif";
import ColorPaletteGenerator from "./pages/tools/ColorPaletteGenerator";
import HtmlToPdf from "./pages/tools/HtmlToPdf";
import TextToSpeech from "./pages/tools/TextToSpeech";
import QrScanner from "./pages/tools/QrScanner";
import EncoderDecoder from "./pages/tools/EncoderDecoder";
import MarkdownToHtml from "./pages/tools/MarkdownToHtml";
import PasswordGenerator from "./pages/tools/PasswordGenerator";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/tools/text-case-converter" element={<TextCaseConverter />} />
            <Route path="/tools/word-counter" element={<WordCounter />} />
            <Route path="/tools/color-picker" element={<ColorPicker />} />
            <Route path="/tools/image-resizer" element={<ImageResizer />} />
            <Route path="/tools/image-compressor" element={<ImageCompressor />} />
            <Route path="/tools/pdf-to-word" element={<PdfToWord />} />
            <Route path="/tools/pdf-to-jpg" element={<PdfToJpg />} />
            <Route path="/tools/pdf-split-merge" element={<PdfSplitMerge />} />
            <Route path="/tools/remove-background" element={<RemoveBackground />} />
            <Route path="/tools/video-to-mp3" element={<VideoToMp3 />} />
            <Route path="/tools/video-to-gif" element={<VideoToGif />} />
            <Route path="/tools/url-shortener" element={<UrlShortener />} />
            <Route path="/tools/json-formatter" element={<JsonFormatter />} />
            <Route path="/tools/base64" element={<Base64Tool />} />
            <Route path="/tools/qr-code-generator" element={<QrCodeGenerator />} />
            <Route path="/tools/qr-scanner" element={<QrScanner />} />
            <Route path="/tools/markdown-preview" element={<MarkdownPreview />} />
            <Route path="/tools/lorem-ipsum" element={<LoremIpsum />} />
            <Route path="/tools/hash-generator" element={<HashGenerator />} />
            <Route path="/tools/css-minifier" element={<CssMinifier />} />
            <Route path="/tools/regex-tester" element={<RegexTester />} />
            <Route path="/tools/image-to-pdf" element={<ImageToPdf />} />
            <Route path="/tools/color-palette" element={<ColorPaletteGenerator />} />
            <Route path="/tools/html-to-pdf" element={<HtmlToPdf />} />
            <Route path="/tools/text-to-speech" element={<TextToSpeech />} />
            <Route path="/tools/encoder-decoder" element={<EncoderDecoder />} />
            <Route path="/tools/markdown-to-html" element={<MarkdownToHtml />} />
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

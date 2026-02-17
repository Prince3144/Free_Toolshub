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
import CsvToJson from "./pages/tools/CsvToJson";
import JsonToCsv from "./pages/tools/JsonToCsv";
import FileSizeAnalyzer from "./pages/tools/FileSizeAnalyzer";
import ZipCreator from "./pages/tools/ZipCreator";
import TextDiff from "./pages/tools/TextDiff";
import SlugGenerator from "./pages/tools/SlugGenerator";
import PlaceholderGenerator from "./pages/tools/PlaceholderGenerator";
import TextSummarizer from "./pages/tools/TextSummarizer";
import WordFrequency from "./pages/tools/WordFrequency";
import ReadingTime from "./pages/tools/ReadingTime";
import CharFrequency from "./pages/tools/CharFrequency";
import TextStats from "./pages/tools/TextStats";
import DateDifference from "./pages/tools/DateDifference";
import CountdownTimer from "./pages/tools/CountdownTimer";
import AgeCalculator from "./pages/tools/AgeCalculator";
import UnixTimestamp from "./pages/tools/UnixTimestamp";
import LoanCalculator from "./pages/tools/LoanCalculator";
import TipCalculator from "./pages/tools/TipCalculator";
import PercentageCalculator from "./pages/tools/PercentageCalculator";
import CurrencyFormatter from "./pages/tools/CurrencyFormatter";
import NumberBaseConverter from "./pages/tools/NumberBaseConverter";
import RomanNumerals from "./pages/tools/RomanNumerals";
import UnitConverter from "./pages/tools/UnitConverter";
import PomodoroTimer from "./pages/tools/PomodoroTimer";
import RandomNumber from "./pages/tools/RandomNumber";
import DiceRoller from "./pages/tools/DiceRoller";
import CoinFlip from "./pages/tools/CoinFlip";
import RandomColor from "./pages/tools/RandomColor";
import UrlParser from "./pages/tools/UrlParser";
import MetaTagGenerator from "./pages/tools/MetaTagGenerator";
import OpenGraphPreview from "./pages/tools/OpenGraphPreview";
import UtmBuilder from "./pages/tools/UtmBuilder";
import UserAgentParser from "./pages/tools/UserAgentParser";
import ScreenInfo from "./pages/tools/ScreenInfo";
import KeyboardTester from "./pages/tools/KeyboardTester";
import BrowserFeatures from "./pages/tools/BrowserFeatures";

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
            <Route path="/tools/csv-to-json" element={<CsvToJson />} />
            <Route path="/tools/json-to-csv" element={<JsonToCsv />} />
            <Route path="/tools/file-size-analyzer" element={<FileSizeAnalyzer />} />
            <Route path="/tools/zip-creator" element={<ZipCreator />} />
            <Route path="/tools/text-diff" element={<TextDiff />} />
            <Route path="/tools/slug-generator" element={<SlugGenerator />} />
            <Route path="/tools/placeholder-generator" element={<PlaceholderGenerator />} />
            <Route path="/tools/text-summarizer" element={<TextSummarizer />} />
            <Route path="/tools/word-frequency" element={<WordFrequency />} />
            <Route path="/tools/reading-time" element={<ReadingTime />} />
            <Route path="/tools/char-frequency" element={<CharFrequency />} />
            <Route path="/tools/text-stats" element={<TextStats />} />
            <Route path="/tools/date-difference" element={<DateDifference />} />
            <Route path="/tools/countdown-timer" element={<CountdownTimer />} />
            <Route path="/tools/age-calculator" element={<AgeCalculator />} />
            <Route path="/tools/unix-timestamp" element={<UnixTimestamp />} />
            <Route path="/tools/loan-calculator" element={<LoanCalculator />} />
            <Route path="/tools/tip-calculator" element={<TipCalculator />} />
            <Route path="/tools/percentage-calculator" element={<PercentageCalculator />} />
            <Route path="/tools/currency-formatter" element={<CurrencyFormatter />} />
            <Route path="/tools/number-base-converter" element={<NumberBaseConverter />} />
            <Route path="/tools/roman-numerals" element={<RomanNumerals />} />
            <Route path="/tools/unit-converter" element={<UnitConverter />} />
            <Route path="/tools/pomodoro-timer" element={<PomodoroTimer />} />
            <Route path="/tools/random-number" element={<RandomNumber />} />
            <Route path="/tools/dice-roller" element={<DiceRoller />} />
            <Route path="/tools/coin-flip" element={<CoinFlip />} />
            <Route path="/tools/random-color" element={<RandomColor />} />
            <Route path="/tools/url-parser" element={<UrlParser />} />
            <Route path="/tools/meta-tag-generator" element={<MetaTagGenerator />} />
            <Route path="/tools/og-preview" element={<OpenGraphPreview />} />
            <Route path="/tools/utm-builder" element={<UtmBuilder />} />
            <Route path="/tools/user-agent-parser" element={<UserAgentParser />} />
            <Route path="/tools/screen-info" element={<ScreenInfo />} />
            <Route path="/tools/keyboard-tester" element={<KeyboardTester />} />
            <Route path="/tools/browser-features" element={<BrowserFeatures />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

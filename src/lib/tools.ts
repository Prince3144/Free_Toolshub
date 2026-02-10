import {
  FileText, Image, ImageMinus, Scissors, Video, Type,
  AlignLeft, Link2, Palette, FileImage, Braces, Binary,
  QrCode, BookOpen, TextIcon, Hash, Paintbrush, Regex,
  FilePlus, Images, Film, Droplets, Globe, Volume2,
  ScanLine, Code2, KeyRound
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export const tools: Tool[] = [
  { id: "pdf-to-word", title: "PDF to Word", description: "Convert PDF documents to editable Word files instantly.", icon: FileText, href: "/tools/pdf-to-word" },
  { id: "pdf-to-jpg", title: "PDF to JPG", description: "Extract images from PDFs or convert pages to JPG format.", icon: FileImage, href: "/tools/pdf-to-jpg" },
  { id: "pdf-split-merge", title: "PDF Split & Merge", description: "Split PDF pages or merge multiple PDFs into one.", icon: FilePlus, href: "/tools/pdf-split-merge" },
  { id: "image-resizer", title: "Image Resizer", description: "Resize images to any dimensions. Fast and free.", icon: Image, href: "/tools/image-resizer" },
  { id: "image-compressor", title: "Image Compressor", description: "Compress images to reduce file size without losing quality.", icon: ImageMinus, href: "/tools/image-compressor" },
  { id: "image-to-pdf", title: "Image to PDF", description: "Convert JPG/PNG images to a PDF document.", icon: Images, href: "/tools/image-to-pdf" },
  { id: "remove-background", title: "Remove Background", description: "Remove image backgrounds automatically with one click.", icon: Scissors, href: "/tools/remove-background" },
  { id: "color-palette", title: "Color Palette Generator", description: "Extract dominant colors from any image.", icon: Droplets, href: "/tools/color-palette" },
  { id: "video-to-mp3", title: "Video to MP3", description: "Extract audio from video files and save as MP3.", icon: Video, href: "/tools/video-to-mp3" },
  { id: "video-to-gif", title: "Video to GIF", description: "Extract frames from short video clips.", icon: Film, href: "/tools/video-to-gif" },
  { id: "text-case-converter", title: "Text Case Converter", description: "Convert text to uppercase, lowercase, title case and more.", icon: Type, href: "/tools/text-case-converter" },
  { id: "word-counter", title: "Word & Character Counter", description: "Count words, characters, sentences and paragraphs instantly.", icon: AlignLeft, href: "/tools/word-counter" },
  { id: "lorem-ipsum", title: "Lorem Ipsum Generator", description: "Generate placeholder text for designs and mockups.", icon: TextIcon, href: "/tools/lorem-ipsum" },
  { id: "text-to-speech", title: "Text to Speech", description: "Convert text to speech using browser synthesis.", icon: Volume2, href: "/tools/text-to-speech" },
  { id: "url-shortener", title: "URL Shortener", description: "Shorten long URLs into clean, shareable links.", icon: Link2, href: "/tools/url-shortener" },
  { id: "color-picker", title: "Color Picker", description: "Pick colors and convert between HEX, RGB, and HSL formats.", icon: Palette, href: "/tools/color-picker" },
  { id: "json-formatter", title: "JSON Formatter", description: "Format, validate, and minify JSON data instantly.", icon: Braces, href: "/tools/json-formatter" },
  { id: "base64-tool", title: "Base64 Encoder/Decoder", description: "Encode text to Base64 or decode Base64 strings.", icon: Binary, href: "/tools/base64" },
  { id: "encoder-decoder", title: "Base32/Hex/URL Encoder", description: "Encode and decode in Base32, Hex, and URL formats.", icon: Code2, href: "/tools/encoder-decoder" },
  { id: "hash-generator", title: "Hash Generator (SHA)", description: "Generate SHA-1, SHA-256, SHA-384, SHA-512 hashes.", icon: Hash, href: "/tools/hash-generator" },
  { id: "css-minifier", title: "CSS Minifier", description: "Minify CSS by removing whitespace and comments.", icon: Paintbrush, href: "/tools/css-minifier" },
  { id: "regex-tester", title: "Regex Tester", description: "Test and debug regular expressions with live matching.", icon: Regex, href: "/tools/regex-tester" },
  { id: "qr-code-generator", title: "QR Code Generator", description: "Generate QR codes from any text or URL. Download as PNG.", icon: QrCode, href: "/tools/qr-code-generator" },
  { id: "qr-scanner", title: "QR Code Scanner", description: "Scan QR codes using webcam or image upload.", icon: ScanLine, href: "/tools/qr-scanner" },
  { id: "markdown-preview", title: "Markdown Preview", description: "Write and preview Markdown with live rendering.", icon: BookOpen, href: "/tools/markdown-preview" },
  { id: "markdown-to-html", title: "Markdown to HTML", description: "Convert Markdown text to HTML code live.", icon: Globe, href: "/tools/markdown-to-html" },
  { id: "html-to-pdf", title: "HTML to PDF", description: "Convert HTML content to PDF via browser print.", icon: FileText, href: "/tools/html-to-pdf" },
  { id: "password-generator", title: "Password Generator", description: "Generate strong passwords and check their strength.", icon: KeyRound, href: "/tools/password-generator" },
];

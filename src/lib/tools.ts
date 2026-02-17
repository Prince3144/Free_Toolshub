import {
  FileText, Image, ImageMinus, Scissors, Video, Type,
  AlignLeft, Link2, Palette, FileImage, Braces, Binary,
  QrCode, BookOpen, TextIcon, Hash, Paintbrush, Regex,
  FilePlus, Images, Film, Droplets, Globe, Volume2,
  ScanLine, Code2, KeyRound, FileSpreadsheet, FileDown,
  HardDrive, FolderArchive, GitCompare, LinkIcon, Users,
  FileSearch, BarChart3, Clock, Timer, Calendar, Hourglass,
  DollarSign, Receipt, Percent, Coins, Binary as BinaryIcon,
  Columns, Scale, Coffee, Dices, CircleDot, PaintBucket,
  Tag, Eye, ExternalLink, Monitor, Smartphone, Keyboard,
  Cpu
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface Tool {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  category?: string;
}

export const tools: Tool[] = [
  // PDF & Document
  { id: "pdf-to-word", title: "PDF to Word", description: "Convert PDF documents to editable Word files instantly.", icon: FileText, href: "/tools/pdf-to-word", category: "document" },
  { id: "pdf-to-jpg", title: "PDF to JPG", description: "Extract images from PDFs or convert pages to JPG format.", icon: FileImage, href: "/tools/pdf-to-jpg", category: "document" },
  { id: "pdf-split-merge", title: "PDF Split & Merge", description: "Split PDF pages or merge multiple PDFs into one.", icon: FilePlus, href: "/tools/pdf-split-merge", category: "document" },
  { id: "html-to-pdf", title: "HTML to PDF", description: "Convert HTML content to PDF via browser print.", icon: FileText, href: "/tools/html-to-pdf", category: "document" },

  // Image
  { id: "image-resizer", title: "Image Resizer", description: "Resize images to any dimensions. Fast and free.", icon: Image, href: "/tools/image-resizer", category: "image" },
  { id: "image-compressor", title: "Image Compressor", description: "Compress images to reduce file size without losing quality.", icon: ImageMinus, href: "/tools/image-compressor", category: "image" },
  { id: "image-to-pdf", title: "Image to PDF", description: "Convert JPG/PNG images to a PDF document.", icon: Images, href: "/tools/image-to-pdf", category: "image" },
  { id: "remove-background", title: "Remove Background", description: "Remove image backgrounds automatically with one click.", icon: Scissors, href: "/tools/remove-background", category: "image" },
  { id: "color-palette", title: "Color Palette Generator", description: "Extract dominant colors from any image.", icon: Droplets, href: "/tools/color-palette", category: "image" },

  // Video & Media
  { id: "video-to-mp3", title: "Video to MP3", description: "Extract audio from video files and save as MP3.", icon: Video, href: "/tools/video-to-mp3", category: "media" },
  { id: "video-to-gif", title: "Video to GIF", description: "Extract frames from short video clips.", icon: Film, href: "/tools/video-to-gif", category: "media" },
  { id: "text-to-speech", title: "Text to Speech", description: "Convert text to speech using browser synthesis.", icon: Volume2, href: "/tools/text-to-speech", category: "media" },

  // Text Tools
  { id: "text-case-converter", title: "Text Case Converter", description: "Convert text to uppercase, lowercase, title case and more.", icon: Type, href: "/tools/text-case-converter", category: "text" },
  { id: "word-counter", title: "Word & Character Counter", description: "Count words, characters, sentences and paragraphs instantly.", icon: AlignLeft, href: "/tools/word-counter", category: "text" },
  { id: "lorem-ipsum", title: "Lorem Ipsum Generator", description: "Generate placeholder text for designs and mockups.", icon: TextIcon, href: "/tools/lorem-ipsum", category: "text" },
  { id: "text-diff", title: "Text Diff Checker", description: "Compare two texts and see differences highlighted.", icon: GitCompare, href: "/tools/text-diff", category: "text" },
  { id: "text-summarizer", title: "Text Summarizer", description: "Extract the most important sentences from any text.", icon: FileSearch, href: "/tools/text-summarizer", category: "text" },
  { id: "slug-generator", title: "Slug Generator", description: "Generate URL-friendly slugs from any text.", icon: LinkIcon, href: "/tools/slug-generator", category: "text" },
  { id: "placeholder-generator", title: "Placeholder Data Generator", description: "Generate fake names, emails, and phone numbers for testing.", icon: Users, href: "/tools/placeholder-generator", category: "text" },

  // Analytics & Stats
  { id: "word-frequency", title: "Word Frequency Counter", description: "Count how often each word appears in your text.", icon: BarChart3, href: "/tools/word-frequency", category: "analytics" },
  { id: "reading-time", title: "Reading Time Estimator", description: "Estimate how long it takes to read or speak your text.", icon: Clock, href: "/tools/reading-time", category: "analytics" },
  { id: "char-frequency", title: "Character Frequency Analyzer", description: "Analyze the frequency of each character in text.", icon: BarChart3, href: "/tools/char-frequency", category: "analytics" },
  { id: "text-stats", title: "Text Statistics", description: "Get detailed statistics about your text content.", icon: FileSearch, href: "/tools/text-stats", category: "analytics" },

  // Calendar & Date
  { id: "date-difference", title: "Date Difference Calculator", description: "Calculate the exact difference between two dates.", icon: Calendar, href: "/tools/date-difference", category: "calendar" },
  { id: "countdown-timer", title: "Countdown Timer", description: "Set a countdown timer with minutes and seconds.", icon: Timer, href: "/tools/countdown-timer", category: "calendar" },
  { id: "age-calculator", title: "Age Calculator", description: "Calculate your exact age in years, months, and days.", icon: Hourglass, href: "/tools/age-calculator", category: "calendar" },
  { id: "unix-timestamp", title: "Unix Timestamp Converter", description: "Convert between Unix timestamps and human-readable dates.", icon: Clock, href: "/tools/unix-timestamp", category: "calendar" },

  // Finance
  { id: "loan-calculator", title: "Loan / EMI Calculator", description: "Calculate monthly payments, total interest, and total cost.", icon: DollarSign, href: "/tools/loan-calculator", category: "finance" },
  { id: "tip-calculator", title: "Tip Calculator", description: "Quickly calculate tips and split bills.", icon: Receipt, href: "/tools/tip-calculator", category: "finance" },
  { id: "percentage-calculator", title: "Percentage Calculator", description: "Calculate percentages, increases, and ratios.", icon: Percent, href: "/tools/percentage-calculator", category: "finance" },
  { id: "currency-formatter", title: "Currency Formatter", description: "Format numbers as currency in different locales.", icon: Coins, href: "/tools/currency-formatter", category: "finance" },

  // Educational
  { id: "number-base-converter", title: "Number Base Converter", description: "Convert between binary, octal, decimal, and hexadecimal.", icon: BinaryIcon, href: "/tools/number-base-converter", category: "educational" },
  { id: "roman-numerals", title: "Roman Numeral Converter", description: "Convert between decimal numbers and Roman numerals.", icon: Columns, href: "/tools/roman-numerals", category: "educational" },
  { id: "unit-converter", title: "Unit Converter", description: "Convert between length, weight, and temperature units.", icon: Scale, href: "/tools/unit-converter", category: "educational" },
  { id: "pomodoro-timer", title: "Pomodoro Timer", description: "Stay focused with timed work and break sessions.", icon: Coffee, href: "/tools/pomodoro-timer", category: "educational" },

  // Entertainment
  { id: "random-number", title: "Random Number Generator", description: "Generate random numbers within a range.", icon: Dices, href: "/tools/random-number", category: "entertainment" },
  { id: "dice-roller", title: "Dice Roller", description: "Roll virtual dice with customizable sides and count.", icon: Dices, href: "/tools/dice-roller", category: "entertainment" },
  { id: "coin-flip", title: "Coin Flip", description: "Flip a virtual coin — heads or tails?", icon: CircleDot, href: "/tools/coin-flip", category: "entertainment" },
  { id: "random-color", title: "Random Color Generator", description: "Generate random colors with HEX, RGB, and HSL values.", icon: PaintBucket, href: "/tools/random-color", category: "entertainment" },

  // Developer
  { id: "url-shortener", title: "URL Shortener", description: "Shorten long URLs into clean, shareable links.", icon: Link2, href: "/tools/url-shortener", category: "developer" },
  { id: "color-picker", title: "Color Picker", description: "Pick colors and convert between HEX, RGB, and HSL formats.", icon: Palette, href: "/tools/color-picker", category: "developer" },
  { id: "json-formatter", title: "JSON Formatter", description: "Format, validate, and minify JSON data instantly.", icon: Braces, href: "/tools/json-formatter", category: "developer" },
  { id: "base64-tool", title: "Base64 Encoder/Decoder", description: "Encode text to Base64 or decode Base64 strings.", icon: Binary, href: "/tools/base64", category: "developer" },
  { id: "encoder-decoder", title: "Base32/Hex/URL Encoder", description: "Encode and decode in Base32, Hex, and URL formats.", icon: Code2, href: "/tools/encoder-decoder", category: "developer" },
  { id: "hash-generator", title: "Hash Generator (SHA)", description: "Generate SHA-1, SHA-256, SHA-384, SHA-512 hashes.", icon: Hash, href: "/tools/hash-generator", category: "developer" },
  { id: "css-minifier", title: "CSS Minifier", description: "Minify CSS by removing whitespace and comments.", icon: Paintbrush, href: "/tools/css-minifier", category: "developer" },
  { id: "regex-tester", title: "Regex Tester", description: "Test and debug regular expressions with live matching.", icon: Regex, href: "/tools/regex-tester", category: "developer" },
  { id: "qr-code-generator", title: "QR Code Generator", description: "Generate QR codes from any text or URL. Download as PNG.", icon: QrCode, href: "/tools/qr-code-generator", category: "developer" },
  { id: "qr-scanner", title: "QR Code Scanner", description: "Scan QR codes using webcam or image upload.", icon: ScanLine, href: "/tools/qr-scanner", category: "developer" },
  { id: "markdown-preview", title: "Markdown Preview", description: "Write and preview Markdown with live rendering.", icon: BookOpen, href: "/tools/markdown-preview", category: "developer" },
  { id: "markdown-to-html", title: "Markdown to HTML", description: "Convert Markdown text to HTML code live.", icon: Globe, href: "/tools/markdown-to-html", category: "developer" },
  { id: "password-generator", title: "Password Generator", description: "Generate strong passwords and check their strength.", icon: KeyRound, href: "/tools/password-generator", category: "developer" },

  // File & Archive
  { id: "csv-to-json", title: "CSV to JSON Converter", description: "Convert CSV data to JSON format instantly.", icon: FileSpreadsheet, href: "/tools/csv-to-json", category: "file" },
  { id: "json-to-csv", title: "JSON to CSV Converter", description: "Convert JSON arrays to CSV format.", icon: FileDown, href: "/tools/json-to-csv", category: "file" },
  { id: "file-size-analyzer", title: "File Size Analyzer", description: "Analyze file sizes without uploading anywhere.", icon: HardDrive, href: "/tools/file-size-analyzer", category: "file" },
  { id: "zip-creator", title: "File Bundle Manager", description: "Organize and analyze files for download — all in-browser.", icon: FolderArchive, href: "/tools/zip-creator", category: "file" },

  // URL & SEO
  { id: "url-parser", title: "URL Parser", description: "Break down URLs into their component parts.", icon: LinkIcon, href: "/tools/url-parser", category: "url" },
  { id: "meta-tag-generator", title: "Meta Tag Generator", description: "Generate HTML meta tags for SEO and social sharing.", icon: Tag, href: "/tools/meta-tag-generator", category: "url" },
  { id: "og-preview", title: "Open Graph Preview", description: "Preview how your page looks when shared on social media.", icon: Eye, href: "/tools/og-preview", category: "url" },
  { id: "utm-builder", title: "UTM Link Builder", description: "Build campaign URLs with UTM parameters for tracking.", icon: ExternalLink, href: "/tools/utm-builder", category: "url" },

  // Browser Helpers
  { id: "user-agent-parser", title: "User Agent Parser", description: "Parse and analyze browser user agent strings.", icon: Monitor, href: "/tools/user-agent-parser", category: "browser" },
  { id: "screen-info", title: "Screen Resolution Info", description: "View your screen and window dimensions in real-time.", icon: Smartphone, href: "/tools/screen-info", category: "browser" },
  { id: "keyboard-tester", title: "Keyboard Shortcut Tester", description: "Press any key to see its keyCode, code, and modifiers.", icon: Keyboard, href: "/tools/keyboard-tester", category: "browser" },
  { id: "browser-features", title: "Browser Feature Detector", description: "Check which web APIs and features your browser supports.", icon: Cpu, href: "/tools/browser-features", category: "browser" },
];

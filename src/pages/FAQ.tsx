import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What is ToolsHub and what tools does it offer?", a: "ToolsHub is a free collection of 64+ browser-based online tools for PDF conversion, image editing, text processing, developer utilities, finance calculators, QR code tools, SEO helpers, and more. All tools work directly in your browser without any installation." },
  { q: "Are all the tools on ToolsHub really free?", a: "Yes! Every tool on ToolsHub is completely free to use. There are no hidden fees, premium tiers, subscription requirements, or signup walls. We support the platform through non-intrusive advertising." },
  { q: "Is my data safe when using ToolsHub online tools?", a: "Absolutely. All file processing, text transformations, and conversions happen entirely in your browser using client-side JavaScript. Your files and data never leave your device — we never see, store, or transmit any of your content." },
  { q: "Do I need to create an account or sign up?", a: "No. You can use all 64+ tools without creating an account, providing an email, or any personal information. Just visit the tool page and start using it instantly." },
  { q: "What file formats are supported by ToolsHub?", a: "We support a wide range of formats including PDF, JPG, PNG, WebP, MP4, WebM, MP3, CSS, JSON, CSV, Markdown, HTML, and more. Each tool page lists its specific supported formats." },
  { q: "Is there a file size limit for processing?", a: "Since all processing happens in your browser, the limit depends on your device's memory and processing power. Generally, files up to 50-100MB work well on most modern devices." },
  { q: "Can I use ToolsHub on my phone or tablet?", a: "Yes! ToolsHub is fully responsive and works on smartphones, tablets, and desktop computers. Some tools like the QR Code Scanner work especially well on mobile devices with cameras." },
  { q: "How does the QR Code Scanner work?", a: "The QR scanner uses your device's camera and the BarcodeDetector API (available in Chrome and Edge) to detect QR codes in real-time. You can also upload an image containing a QR code for scanning." },
  { q: "Is ToolsHub GDPR compliant?", a: "Yes. Since we don't collect, store, or process any personal data, ToolsHub is inherently GDPR compliant. We use privacy-respecting analytics and provide full transparency in our Privacy Policy." },
  { q: "Why doesn't a tool work in my browser?", a: "Some tools use modern Web APIs (like BarcodeDetector or Web Speech API) that may not be available in all browsers. We recommend using the latest version of Chrome, Firefox, or Edge for the best experience." },
  { q: "Can I suggest a new tool for ToolsHub?", a: "Of course! We love hearing from our users. Visit our Contact page and send us your suggestion. We're always looking to add useful new tools to our growing collection." },
  { q: "Does ToolsHub show ads?", a: "We may display non-intrusive banner ads to support the free service. We never show pop-ups, interstitials, or ads that interfere with your workflow or tool usage." },
  { q: "How is ToolsHub different from other online tool websites?", a: "Unlike many online tool websites, ToolsHub processes everything locally in your browser. No files are uploaded to servers, no signup is required, and all tools are genuinely free. We prioritize privacy, speed, and user experience." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a }
  }))
};

const FAQ = () => (
  <Layout
    title="FAQ — Frequently Asked Questions About Free Online Tools"
    description="Find answers to common questions about ToolsHub: free online tools, data privacy, file processing, browser compatibility, GDPR compliance, and more."
    jsonLd={faqJsonLd}
  >
    <article className="container py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-2">Frequently Asked Questions</h1>
      <p className="text-muted-foreground mb-8">Find answers to common questions about ToolsHub, our free online tools, privacy, and how everything works.</p>

      <Accordion type="multiple" className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-10 pt-6 border-t border-border">
        <h2 className="font-display text-xl font-bold text-foreground mb-3">Still Have Questions?</h2>
        <p className="text-muted-foreground mb-4">
          Can't find what you're looking for? We're happy to help.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium transition-colors hover:bg-primary/90">
            Contact Us
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card text-foreground px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted">
            Browse All Tools
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-display text-lg font-semibold text-foreground mb-3">Related Pages</h2>
        <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Related pages">
          <Link to="/about" className="hover:text-primary transition-colors">→ About ToolsHub</Link>
          <Link to="/privacy" className="hover:text-primary transition-colors">→ Privacy Policy</Link>
          <Link to="/terms" className="hover:text-primary transition-colors">→ Terms & Conditions</Link>
        </nav>
      </div>
    </article>
  </Layout>
);

export default FAQ;

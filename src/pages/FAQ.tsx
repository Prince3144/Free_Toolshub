import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Are the tools really free?", a: "Yes! All tools on ToolsHub are completely free to use. There are no hidden fees, premium tiers, or signup requirements." },
  { q: "Are my files safe?", a: "Absolutely. All file processing happens locally in your browser. Your files are never uploaded to any server. We don't store, access, or share any of your data." },
  { q: "Do I need to create an account?", a: "No. You can use all tools without creating an account or providing any personal information." },
  { q: "What file formats are supported?", a: "We support a wide range of formats including PDF, JPG, PNG, MP4, WebM, CSS, JSON, Markdown, HTML, and more. Each tool page lists its supported formats." },
  { q: "Is there a file size limit?", a: "Since processing happens in your browser, the limit depends on your device's memory. Generally, files up to 50-100MB work well on most devices." },
  { q: "Can I use these tools on mobile?", a: "Yes! ToolsHub is fully responsive and works on smartphones and tablets. Some tools like the QR scanner work especially well on mobile devices with cameras." },
  { q: "How does the QR Code Scanner work?", a: "The QR scanner uses your device's camera and the BarcodeDetector API (available in Chrome and Edge) to detect QR codes in real-time. You can also upload an image containing a QR code." },
  { q: "Why doesn't a tool work in my browser?", a: "Some tools use modern web APIs that may not be available in all browsers. We recommend using the latest version of Chrome, Firefox, or Edge for the best experience." },
  { q: "Can I suggest a new tool?", a: "Of course! Visit our Contact page and send us your suggestion. We're always looking to add useful new tools." },
  { q: "Do you show ads?", a: "We may display non-intrusive ads to support the free service. We never show pop-ups or interstitials that interfere with your workflow." },
];

const FAQ = () => (
  <Layout title="FAQ" description="Frequently asked questions about ToolsHub free online tools.">
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-2">Frequently Asked Questions</h1>
      <p className="text-muted-foreground mb-8">Find answers to common questions about ToolsHub.</p>

      <Accordion type="multiple" className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-4">
            <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline">{faq.q}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </Layout>
);

export default FAQ;

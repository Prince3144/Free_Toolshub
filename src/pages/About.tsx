import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Wrench, Zap, Shield, Globe, Code2, Users } from "lucide-react";

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About ToolsHub",
  "description": "Learn about ToolsHub — a free collection of 64+ browser-based online tools for PDF conversion, image editing, text processing, and developer utilities.",
  "url": "https://toolshub.app/about",
  "mainEntity": {
    "@type": "Organization",
    "name": "ToolsHub",
    "description": "Free, private, browser-based online tools for developers, creators, and everyone.",
    "url": "https://toolshub.app/"
  }
};

const About = () => (
  <Layout
    title="About ToolsHub — Free Online Tools for Everyone"
    description="Learn about ToolsHub, a free collection of 64+ browser-based online tools. Built for privacy, speed, and accessibility — no signup required."
    jsonLd={aboutJsonLd}
  >
    <article className="container py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-6">About ToolsHub — Free Online Tools for Everyone</h1>
      <p className="text-muted-foreground mb-8 text-lg">
        ToolsHub is a growing collection of <strong>64+ free, fast, and private online tools</strong> designed to help you convert files, edit images, transform text, generate codes, calculate finances, and more — all without uploading anything to a server. Every tool runs <strong>100% in your browser</strong>.
      </p>

      <h2 className="font-display text-xl font-bold text-foreground mb-4">What Makes ToolsHub Different?</h2>
      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        {[
          { icon: Shield, title: "100% Private & Secure", desc: "All processing happens in your browser. Your files never leave your device. We follow a zero-knowledge approach." },
          { icon: Zap, title: "Lightning Fast Results", desc: "No server round-trips, no waiting in queues. Get instant results powered by modern Web APIs." },
          { icon: Globe, title: "Free Forever, No Signup", desc: "All 64+ tools are completely free. No premium tiers, no hidden fees, no account required." },
          { icon: Wrench, title: "64+ Tools & Growing", desc: "From PDF converters to password generators, QR code tools to JSON formatters — we've got you covered." },
          { icon: Code2, title: "Built with Modern Tech", desc: "Powered by React, TypeScript, Canvas API, Web Crypto API, Web Speech API, and more." },
          { icon: Users, title: "For Everyone", desc: "Developers, designers, students, marketers, and everyday users — ToolsHub is built for all." },
        ].map(item => (
          <div key={item.title} className="rounded-lg border border-border bg-card p-5 card-shadow">
            <item.icon className="h-8 w-8 text-primary mb-3" aria-hidden="true" />
            <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="font-display text-xl font-bold text-foreground mb-3">Our Mission</h2>
      <p className="text-muted-foreground mb-4">
        We believe <strong>essential web tools should be accessible to everyone</strong> — without paywalls, forced account creation, or privacy concerns. ToolsHub was built to provide a simple, fast, and private alternative to bloated online tool websites that upload your data to unknown servers.
      </p>

      <h2 className="font-display text-xl font-bold text-foreground mb-3">The Technology Behind ToolsHub</h2>
      <p className="text-muted-foreground mb-4">
        ToolsHub is built with <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong> for a responsive, accessible user experience. Every tool runs entirely client-side using modern browser APIs including:
      </p>
      <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
        <li><strong>Canvas API</strong> — Image resizing, compression, and palette extraction</li>
        <li><strong>Web Crypto API</strong> — SHA hash generation and password security</li>
        <li><strong>File & Blob API</strong> — PDF processing, CSV/JSON conversion, and file handling</li>
        <li><strong>Web Speech API</strong> — Text-to-speech synthesis</li>
        <li><strong>BarcodeDetector API</strong> — QR code scanning from camera or images</li>
      </ul>

      <h2 className="font-display text-xl font-bold text-foreground mb-3">Popular Free Tools</h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {[
          { name: "PDF to Word Converter", href: "/tools/pdf-to-word" },
          { name: "Image Resizer", href: "/tools/image-resizer" },
          { name: "JSON Formatter & Validator", href: "/tools/json-formatter" },
          { name: "Password Generator", href: "/tools/password-generator" },
          { name: "QR Code Generator", href: "/tools/qr-code-generator" },
          { name: "Text Case Converter", href: "/tools/text-case-converter" },
        ].map(tool => (
          <Link key={tool.href} to={tool.href} className="flex items-center gap-2 rounded-lg border border-border bg-card/60 p-3 text-sm text-primary hover:bg-primary/5 transition-colors card-shadow">
            → {tool.name}
          </Link>
        ))}
      </div>

      <p className="text-muted-foreground">
        Questions? Visit our <Link to="/faq" className="text-primary hover:underline">FAQ page</Link> or <Link to="/contact" className="text-primary hover:underline">contact us</Link>. Read our <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link> and <Link to="/terms" className="text-primary hover:underline">Terms & Conditions</Link>.
      </p>
    </article>
  </Layout>
);

export default About;

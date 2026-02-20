import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";
import { Sparkles, Search, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, Parallax, StaggerContainer, StaggerItem, ScrollScale } from "@/components/ScrollAnimations";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const categories = [
  { key: "all", label: "All Tools" },
  { key: "document", label: "PDF & Docs" },
  { key: "image", label: "Image" },
  { key: "text", label: "Text" },
  { key: "developer", label: "Developer" },
  { key: "finance", label: "Finance" },
  { key: "calendar", label: "Date & Time" },
  { key: "file", label: "File & Data" },
  { key: "url", label: "SEO & URL" },
  { key: "browser", label: "Browser" },
  { key: "entertainment", label: "Fun" },
];

const homeFaqs = [
  { q: "What is ToolsHub?", a: "ToolsHub is a free collection of 64+ browser-based online tools for PDF conversion, image editing, text processing, developer utilities, and more. All tools run locally in your browser — no files are uploaded to any server." },
  { q: "Are these tools really free to use?", a: "Yes, every tool on ToolsHub is 100% free with no hidden charges, premium tiers, or signup requirements. We support the platform through non-intrusive advertising." },
  { q: "Is my data safe when using ToolsHub?", a: "Absolutely. All file processing, text transformation, and conversions happen entirely in your browser using client-side JavaScript. Your files and data never leave your device." },
  { q: "Do I need to install any software?", a: "No installation needed. ToolsHub works in any modern browser (Chrome, Firefox, Edge, Safari) on desktop, tablet, or mobile. Just visit the tool page and start using it instantly." },
  { q: "What types of tools does ToolsHub offer?", a: "ToolsHub offers tools across 10+ categories: PDF converters, image editors, text utilities, developer tools (JSON, regex, hash), finance calculators, date/time tools, QR code tools, SEO helpers, and more." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": homeFaqs.map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a }
  }))
};

const Index = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    let result = tools;
    if (category !== "all") {
      result = result.filter(t => t.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    return result;
  }, [search, category]);

  return (
    <Layout
      title="64+ Free Online Tools — PDF, Image, Text & Developer Utilities"
      description="ToolsHub offers 64+ free browser-based tools: convert PDFs, resize images, format JSON, generate passwords, create QR codes, and more. No signup, 100% private."
      jsonLd={faqJsonLd}
    >
      <Helmet>
        <meta name="keywords" content="free online tools, PDF converter, image resizer, JSON formatter, password generator, QR code generator, text tools, developer tools, browser-based tools, free web utilities" />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-heading">
        <Parallax speed={0.4} className="absolute -top-20 -left-20 z-0">
          <div className="h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </Parallax>
        <Parallax speed={0.2} className="absolute top-10 -right-32 z-0">
          <div className="h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
        </Parallax>
        <Parallax speed={0.5} className="absolute bottom-0 left-1/3 z-0">
          <div className="h-48 w-48 rounded-full bg-accent/10 blur-2xl" />
        </Parallax>

        <div className="container relative z-10 py-20 md:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/60 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary mb-6 shadow-sm"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            100% Free — No Signup Required
          </motion.div>
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight"
          >
            All the <span className="text-gradient">free online tools</span> you need,
            <br className="hidden md:block" /> in one place
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            Convert PDFs, resize images, format JSON, generate passwords, create QR codes — fast, free, and private. Everything runs in your browser.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              placeholder="Search 64+ free tools…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card/70 backdrop-blur-md border-primary/20"
              aria-label="Search tools"
            />
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container pb-4">
        <div className="flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Tool categories">
          {categories.map(cat => (
            <button
              key={cat.key}
              role="tab"
              aria-selected={category === cat.key}
              onClick={() => setCategory(cat.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="container pb-16" aria-labelledby="tools-heading">
        <ScrollReveal>
          <h2 id="tools-heading" className="font-display text-2xl font-bold text-foreground mb-8 text-center">
            {search ? `Results for "${search}"` : category !== "all" ? `${categories.find(c => c.key === category)?.label} Tools` : "Browse All 64+ Free Online Tools"}
          </h2>
        </ScrollReveal>
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No tools found matching "{search}". <Link to="/" className="text-primary hover:underline">Browse all tools</Link></p>
        ) : (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tool) => (
              <StaggerItem key={tool.id}>
                <ToolCard
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  href={tool.href}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden py-16" aria-labelledby="stats-heading">
        <Parallax speed={0.3} className="absolute -right-20 top-0 z-0">
          <div className="h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        </Parallax>
        <div className="container relative z-10">
          <ScrollScale>
            <div className="rounded-2xl border border-primary/10 bg-card/40 backdrop-blur-xl p-8 md:p-12 shadow-lg">
              <h2 id="stats-heading" className="sr-only">ToolsHub at a glance</h2>
              <div className="grid sm:grid-cols-3 gap-8 text-center">
                {[
                  { value: "64+", label: "Free Online Tools", emoji: "🛠️" },
                  { value: "100%", label: "Browser-Based & Private", emoji: "🌐" },
                  { value: "0", label: "Data Uploaded to Servers", emoji: "🔒" },
                ].map((stat, i) => (
                  <ScrollReveal key={stat.label} delay={i * 0.1}>
                    <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-md p-6 card-shadow">
                      <p className="text-3xl mb-2" aria-hidden="true">{stat.emoji}</p>
                      <p className="font-display text-3xl font-bold text-gradient">{stat.value}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollScale>
        </div>
      </section>

      {/* How It Works */}
      <section className="container pb-16" aria-labelledby="how-heading">
        <ScrollReveal>
          <h2 id="how-heading" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">How ToolsHub Works</h2>
        </ScrollReveal>
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { step: "1", title: "Choose a Tool", desc: "Browse or search from 64+ free online utilities across 10+ categories." },
            { step: "2", title: "Use It Instantly", desc: "No signup, no downloads. Everything runs right in your browser — fast and private." },
            { step: "3", title: "Download Results", desc: "Get your converted files, generated codes, or computed results instantly." },
          ].map((item, i) => (
            <ScrollReveal key={item.step} delay={i * 0.1}>
              <div className="text-center p-6 rounded-xl border border-border bg-card card-shadow">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-display font-bold text-lg mb-4">{item.step}</div>
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Why ToolsHub */}
      <section className="container pb-16" aria-labelledby="why-heading">
        <ScrollReveal>
          <div className="relative rounded-2xl bg-hero-gradient p-8 md:p-12 text-primary-foreground text-center overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary-foreground/10 blur-2xl" />
            <div className="absolute bottom-0 left-10 h-24 w-40 rounded-full bg-primary-foreground/5 blur-xl" />
            <div className="relative z-10">
              <h2 id="why-heading" className="font-display text-2xl md:text-3xl font-bold mb-4">Why Choose ToolsHub?</h2>
              <p className="mb-8 opacity-90 max-w-xl mx-auto">Unlike bloated online tool websites, ToolsHub is built for speed, privacy, and simplicity. No ads that block your workflow, no forced signups, no server uploads.</p>
              <div className="grid sm:grid-cols-3 gap-6 mt-4 text-sm">
                {[
                  { title: "🔒 100% Private", desc: "All files processed locally in your browser. We never see, store, or transmit your data." },
                  { title: "⚡ Instant Results", desc: "No server round-trips, no waiting in queues. Get results in milliseconds." },
                  { title: "💰 Free Forever", desc: "All 64+ tools are completely free. No premium tiers, no hidden costs, no signup walls." },
                ].map((item, i) => (
                  <ScrollReveal key={item.title} delay={i * 0.1}>
                    <div className="rounded-xl bg-primary-foreground/10 backdrop-blur-sm p-5 border border-primary-foreground/10">
                      <p className="font-display text-lg font-semibold mb-1">{item.title}</p>
                      <p className="opacity-90">{item.desc}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* SEO Content Section */}
      <section className="container pb-16 max-w-3xl" aria-labelledby="seo-heading">
        <ScrollReveal>
          <h2 id="seo-heading" className="font-display text-2xl font-bold text-foreground mb-4 text-center">The Best Free Online Tool Collection for Developers & Creators</h2>
          <div className="prose prose-sm text-muted-foreground max-w-none">
            <p>
              ToolsHub is your one-stop destination for <strong>free browser-based online tools</strong>. Whether you need to <Link to="/tools/pdf-to-word" className="text-primary hover:underline">convert a PDF to Word</Link>, <Link to="/tools/image-resizer" className="text-primary hover:underline">resize an image</Link>, <Link to="/tools/json-formatter" className="text-primary hover:underline">format and validate JSON</Link>, or <Link to="/tools/password-generator" className="text-primary hover:underline">generate a strong password</Link>, we have you covered — completely free and private.
            </p>
            <p>
              Every tool on ToolsHub uses modern Web APIs like the <strong>Canvas API</strong>, <strong>Web Crypto API</strong>, <strong>File API</strong>, and <strong>Web Speech API</strong> to process your data entirely client-side. Unlike other online tool websites that upload your files to their servers, ToolsHub keeps everything on your device.
            </p>
            <p>
              Our growing collection of <strong>64+ free online utilities</strong> spans categories including <Link to="/#tools" className="text-primary hover:underline">PDF converters</Link>, image editors, text processing tools, developer utilities, finance calculators, SEO helpers, and entertainment tools. Built with React and TypeScript for a fast, responsive experience on desktop and mobile.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* FAQ Section */}
      <section className="container pb-16 max-w-3xl" aria-labelledby="faq-heading">
        <ScrollReveal>
          <h2 id="faq-heading" className="font-display text-2xl font-bold text-foreground mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {homeFaqs.map((faq, i) => (
              <details key={i} className="group rounded-xl border border-border bg-card p-4 card-shadow">
                <summary className="font-display font-semibold text-foreground cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.q}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Have more questions? Visit our <Link to="/faq" className="text-primary hover:underline">full FAQ page</Link> or <Link to="/contact" className="text-primary hover:underline">contact us</Link>.
          </p>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="container pb-16 text-center" aria-labelledby="cta-heading">
        <ScrollReveal>
          <div className="rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-md p-8 md:p-12">
            <h2 id="cta-heading" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">Start Using Free Tools Now</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">No signup, no downloads, no limits. Pick a tool and get started in seconds.</p>
            <Link
              to="/#tools"
              className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-display font-semibold transition-colors hover:bg-primary/90"
            >
              Browse All Tools <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </Layout>
  );
};

export default Index;

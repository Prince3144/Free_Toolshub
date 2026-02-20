import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import Layout from "./Layout";
import AdPlaceholder from "./AdPlaceholder";

interface ToolLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  keywords?: string[];
  faqItems?: { question: string; answer: string }[];
}

const ToolLayout = ({ children, title, description, keywords, faqItems }: ToolLayoutProps) => {
  const toolSlug = typeof window !== "undefined" ? window.location.pathname : "";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolshub.app/" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://toolshub.app/#tools" },
      { "@type": "ListItem", "position": 3, "name": title, "item": `https://toolshub.app${toolSlug}` }
    ]
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": `${title} — ToolsHub`,
    "description": description,
    "url": `https://toolshub.app${toolSlug}`,
    "applicationCategory": "WebApplication",
    "operatingSystem": "Any",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "browserRequirements": "Requires a modern web browser with JavaScript enabled"
  };

  const faqJsonLd = faqItems && faqItems.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  } : null;

  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [breadcrumbJsonLd, softwareJsonLd, ...(faqJsonLd ? [faqJsonLd] : [])]
  };

  const metaDesc = keywords
    ? `${description} ${keywords.slice(0, 3).join(", ")} — free online tool by ToolsHub.`
    : `${description} Free, fast, and private — no signup required.`;

  return (
    <Layout title={title} description={metaDesc} jsonLd={combinedJsonLd}>
      <div className="container py-8 max-w-4xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link to="/#tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-foreground font-medium">{title}</span>
        </nav>

        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all tools
        </Link>

        <article>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">{title}</h1>
          <p className="text-muted-foreground mb-8 text-lg">{description}</p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
            <section>{children}</section>
            <aside className="space-y-6 hidden lg:block" aria-label="Sidebar advertisements">
              <AdPlaceholder format="rectangle" />
              <AdPlaceholder format="rectangle" />

              {/* Related tools CTA */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-display font-semibold text-foreground mb-3 text-sm">More Free Tools</h3>
                <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Related tools">
                  <Link to="/tools/pdf-to-word" className="hover:text-primary transition-colors">PDF to Word Converter</Link>
                  <Link to="/tools/image-resizer" className="hover:text-primary transition-colors">Image Resizer</Link>
                  <Link to="/tools/json-formatter" className="hover:text-primary transition-colors">JSON Formatter</Link>
                  <Link to="/tools/password-generator" className="hover:text-primary transition-colors">Password Generator</Link>
                  <Link to="/" className="text-primary font-medium hover:underline">View all 64+ tools →</Link>
                </nav>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </Layout>
  );
};

export default ToolLayout;

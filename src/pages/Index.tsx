import Layout from "@/components/Layout";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";
import { Sparkles } from "lucide-react";

const Index = () => {
  return (
    <Layout title="Free Online Tools" description="Free web tools for PDF conversion, image editing, text tools, and more. No signup required.">
      {/* Hero */}
      <section className="container py-16 md:py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
          <Sparkles className="h-4 w-4" />
          100% Free — No Signup Required
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
          All the <span className="text-gradient">web tools</span> you need,<br className="hidden md:block" /> in one place
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Fast, free, and private. Convert files, edit images, transform text, and more — right in your browser.
        </p>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="container pb-16">
        <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">Popular Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <ToolCard
              key={tool.id}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              href={tool.href}
              delay={i * 50}
            />
          ))}
        </div>
      </section>

      {/* Why section */}
      <section className="container pb-16">
        <div className="rounded-2xl bg-hero-gradient p-8 md:p-12 text-primary-foreground text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Why ToolsHub?</h2>
          <div className="grid sm:grid-cols-3 gap-6 mt-8 text-sm">
            <div>
              <p className="font-display text-lg font-semibold mb-1">🔒 Private</p>
              <p className="opacity-90">Files are processed in your browser. Nothing is uploaded to a server.</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold mb-1">⚡ Fast</p>
              <p className="opacity-90">Instant results. No waiting, no queues, no limits.</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold mb-1">💰 Free</p>
              <p className="opacity-90">All tools are completely free. No hidden fees or signups.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

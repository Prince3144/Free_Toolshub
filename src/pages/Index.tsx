import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/lib/tools";
import { Sparkles, Search } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, Parallax, StaggerContainer, StaggerItem, ScrollScale } from "@/components/ScrollAnimations";
import { Input } from "@/components/ui/input";

const Index = () => {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return tools;
    const q = search.toLowerCase();
    return tools.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }, [search]);

  return (
    <Layout title="Free Online Tools" description="Free web tools for PDF conversion, image editing, text tools, and more. No signup required.">
      {/* Hero with parallax background shapes */}
      <section className="relative overflow-hidden">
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
            <Sparkles className="h-4 w-4" />
            100% Free — No Signup Required
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight"
          >
            All the <span className="text-gradient">web tools</span> you need,
            <br className="hidden md:block" /> in one place
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            Fast, free, and private. Convert files, edit images, transform text, and more — right in your browser.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-md mx-auto relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tools…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card/70 backdrop-blur-md border-primary/20"
            />
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="container pb-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
            {search ? `Results for "${search}"` : "Popular Tools"}
          </h2>
        </ScrollReveal>
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No tools found matching "{search}"</p>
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

      {/* Glassmorphism stats section */}
      <section className="relative overflow-hidden py-16">
        <Parallax speed={0.3} className="absolute -right-20 top-0 z-0">
          <div className="h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        </Parallax>
        <div className="container relative z-10">
          <ScrollScale>
            <div className="rounded-2xl border border-primary/10 bg-card/40 backdrop-blur-xl p-8 md:p-12 shadow-lg">
              <div className="grid sm:grid-cols-3 gap-8 text-center">
                {[
                  { value: "64+", label: "Free Tools", emoji: "🛠️" },
                  { value: "100%", label: "Browser-Based", emoji: "🌐" },
                  { value: "0", label: "Data Uploaded", emoji: "🔒" },
                ].map((stat, i) => (
                  <ScrollReveal key={stat.label} delay={i * 0.1}>
                    <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-md p-6 card-shadow">
                      <p className="text-3xl mb-2">{stat.emoji}</p>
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

      {/* Why section */}
      <section className="container pb-16">
        <ScrollReveal>
          <div className="relative rounded-2xl bg-hero-gradient p-8 md:p-12 text-primary-foreground text-center overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary-foreground/10 blur-2xl" />
            <div className="absolute bottom-0 left-10 h-24 w-40 rounded-full bg-primary-foreground/5 blur-xl" />
            <div className="relative z-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Why ToolsHub?</h2>
              <div className="grid sm:grid-cols-3 gap-6 mt-8 text-sm">
                {[
                  { title: "🔒 Private", desc: "Files are processed in your browser. Nothing is uploaded to a server." },
                  { title: "⚡ Fast", desc: "Instant results. No waiting, no queues, no limits." },
                  { title: "💰 Free", desc: "All tools are completely free. No hidden fees or signups." },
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
    </Layout>
  );
};

export default Index;

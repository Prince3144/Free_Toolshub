import Layout from "@/components/Layout";
import { Wrench, Zap, Shield, Globe } from "lucide-react";

const About = () => (
  <Layout title="About" description="Learn about ToolsHub — free, private, browser-based online tools.">
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-6">About ToolsHub</h1>
      <p className="text-muted-foreground mb-8 text-lg">
        ToolsHub is a collection of free, fast, and private online tools designed to help you convert files, edit images, transform text, and more — all without uploading anything to a server.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        {[
          { icon: Shield, title: "100% Private", desc: "All processing happens in your browser. Your files never leave your device." },
          { icon: Zap, title: "Lightning Fast", desc: "No server round-trips. Get instant results with zero waiting." },
          { icon: Globe, title: "Free Forever", desc: "All tools are completely free. No signups, no hidden fees." },
          { icon: Wrench, title: "25+ Tools", desc: "From PDF conversion to password generation — we've got you covered." },
        ].map(item => (
          <div key={item.title} className="rounded-lg border border-border bg-card p-5 card-shadow">
            <item.icon className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="font-display text-xl font-bold text-foreground mb-3">Our Mission</h2>
      <p className="text-muted-foreground mb-4">
        We believe essential web tools should be accessible to everyone — without paywalls, account requirements, or privacy concerns. ToolsHub was built to provide a simple, fast, and private alternative to bloated online tool websites.
      </p>

      <h2 className="font-display text-xl font-bold text-foreground mb-3">Technology</h2>
      <p className="text-muted-foreground">
        Built with React, TypeScript, and modern Web APIs. Every tool runs entirely client-side using technologies like the Canvas API, Web Crypto API, Web Audio API, and more.
      </p>
    </div>
  </Layout>
);

export default About;

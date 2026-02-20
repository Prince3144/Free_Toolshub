import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Check } from "lucide-react";
import { Link } from "react-router-dom";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact ToolsHub",
  "description": "Get in touch with the ToolsHub team. Send us feedback, suggestions, or questions about our free online tools.",
  "url": "https://toolshub.app/contact"
};

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Layout
      title="Contact Us — Get in Touch with ToolsHub"
      description="Contact the ToolsHub team with feedback, tool suggestions, or questions. We're here to help you get the most from our 64+ free online tools."
      jsonLd={contactJsonLd}
    >
      <article className="container py-12 max-w-xl">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-8">Have a question, suggestion, or feedback about our free online tools? We'd love to hear from you. You can also check our <Link to="/faq" className="text-primary hover:underline">FAQ page</Link> for quick answers.</p>

        {sent ? (
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-8 text-center">
            <Check className="h-12 w-12 text-primary mx-auto mb-3" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Message Sent!</h2>
            <p className="text-muted-foreground">Thank you for reaching out. We'll get back to you as soon as possible.</p>
            <p className="text-sm text-muted-foreground mt-4">In the meantime, explore our <Link to="/" className="text-primary hover:underline">64+ free tools</Link>.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="text-sm font-medium text-foreground mb-1 block">Name</label>
              <Input id="contact-name" placeholder="Your name" required autoComplete="name" />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-medium text-foreground mb-1 block">Email</label>
              <Input id="contact-email" type="email" placeholder="your@email.com" required autoComplete="email" />
            </div>
            <div>
              <label htmlFor="contact-subject" className="text-sm font-medium text-foreground mb-1 block">Subject</label>
              <Input id="contact-subject" placeholder="What's this about?" required />
            </div>
            <div>
              <label htmlFor="contact-message" className="text-sm font-medium text-foreground mb-1 block">Message</label>
              <Textarea id="contact-message" placeholder="Your message…" className="min-h-[120px]" required />
            </div>
            <Button type="submit" className="w-full gap-2"><Send className="h-4 w-4" aria-hidden="true" /> Send Message</Button>
          </form>
        )}

        <div className="mt-10 pt-6 border-t border-border">
          <h2 className="font-display text-lg font-semibold text-foreground mb-3">Quick Links</h2>
          <nav className="flex flex-col gap-2 text-sm text-muted-foreground" aria-label="Quick links">
            <Link to="/about" className="hover:text-primary transition-colors">→ About ToolsHub</Link>
            <Link to="/faq" className="hover:text-primary transition-colors">→ Frequently Asked Questions</Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">→ Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">→ Terms & Conditions</Link>
          </nav>
        </div>
      </article>
    </Layout>
  );
};

export default Contact;

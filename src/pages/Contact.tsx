import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Check } from "lucide-react";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Layout title="Contact Us" description="Get in touch with the ToolsHub team.">
      <div className="container py-12 max-w-xl">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-8">Have a question, suggestion, or feedback? We'd love to hear from you.</p>

        {sent ? (
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-8 text-center">
            <Check className="h-12 w-12 text-primary mx-auto mb-3" />
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">Message Sent!</h2>
            <p className="text-muted-foreground">Thank you for reaching out. We'll get back to you as soon as possible.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Name</label>
              <Input placeholder="Your name" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
              <Input type="email" placeholder="your@email.com" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Subject</label>
              <Input placeholder="What's this about?" required />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
              <Textarea placeholder="Your message…" className="min-h-[120px]" required />
            </div>
            <Button type="submit" className="w-full gap-2"><Send className="h-4 w-4" /> Send Message</Button>
          </form>
        )}
      </div>
    </Layout>
  );
};

export default Contact;

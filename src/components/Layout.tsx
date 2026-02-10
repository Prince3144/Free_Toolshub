import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";
import { Helmet } from "react-helmet-async";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

const Layout = ({ children, title, description }: LayoutProps) => {
  const pageTitle = title ? `${title} | ToolsHub — Free Online Tools` : "ToolsHub — Free Online Tools";
  const pageDesc = description || "Free web tools for PDF conversion, image editing, text tools, and more. No signup required.";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-primary">
            <Wrench className="h-6 w-6" />
            ToolsHub
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <a href="#tools" className="hover:text-primary transition-colors">All Tools</a>
          </nav>
        </div>
      </header>

      {/* Ad placeholder top */}
      <div className="container mt-4">
        <div className="rounded-lg border border-dashed border-border bg-muted/50 p-3 text-center text-xs text-muted-foreground">
          Ad Space — Google AdSense Banner (728×90)
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12">
        <div className="container py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6 text-sm">
            <div>
              <p className="font-display font-semibold text-foreground mb-2">ToolsHub</p>
              <p className="text-muted-foreground text-xs">Free web tools for everyone. No signup required.</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Company</p>
              <nav className="flex flex-col gap-1 text-muted-foreground">
                <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
                <Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link>
              </nav>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Legal</p>
              <nav className="flex flex-col gap-1 text-muted-foreground">
                <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
              </nav>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Tools</p>
              <nav className="flex flex-col gap-1 text-muted-foreground">
                <Link to="/tools/pdf-to-word" className="hover:text-primary transition-colors">PDF to Word</Link>
                <Link to="/tools/image-resizer" className="hover:text-primary transition-colors">Image Resizer</Link>
                <Link to="/tools/json-formatter" className="hover:text-primary transition-colors">JSON Formatter</Link>
              </nav>
            </div>
          </div>
          <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} ToolsHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

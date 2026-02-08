import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

const Layout = ({ children, title, description }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {title && (
        <head>
          <title>{title} | Free Online Tools Hub</title>
          <meta name="description" content={description || title} />
        </head>
      )}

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
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p className="font-display font-semibold text-foreground mb-2">Free Online Tools Hub</p>
          <p>Free web tools for everyone. No signup required.</p>
          <p className="mt-4 text-xs">© {new Date().getFullYear()} ToolsHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

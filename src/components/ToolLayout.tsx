import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout from "./Layout";
import AdPlaceholder from "./AdPlaceholder";

interface ToolLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
}

const ToolLayout = ({ children, title, description }: ToolLayoutProps) => {
  return (
    <Layout title={title} description={description}>
      <div className="container py-8 max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to all tools
        </Link>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">{title}</h1>
        <p className="text-muted-foreground mb-8">{description}</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          <div>{children}</div>
          <aside className="space-y-6 hidden lg:block">
            <AdPlaceholder format="rectangle" />
            <AdPlaceholder format="rectangle" />
          </aside>
        </div>
      </div>
    </Layout>
  );
};

export default ToolLayout;

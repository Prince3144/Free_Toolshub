import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface ToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

const ToolCard = ({ title, description, icon: Icon, href }: ToolCardProps) => {
  return (
    <Link
      to={href}
      className="group flex flex-col rounded-xl border border-border/60 bg-card/70 backdrop-blur-sm p-6 card-shadow transition-all duration-300 hover:card-shadow-hover hover:border-primary/30 hover:-translate-y-1 h-full"
    >
      <div className="mb-4 inline-flex rounded-lg bg-hero-gradient p-3 text-primary-foreground">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{description}</p>
    </Link>
  );
};

export default ToolCard;

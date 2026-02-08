const AdPlaceholder = ({ format = "rectangle" }: { format?: "rectangle" | "banner" }) => {
  const sizes = {
    rectangle: "min-h-[250px]",
    banner: "min-h-[90px]",
  };

  return (
    <div className={`rounded-lg border border-dashed border-border bg-muted/50 flex items-center justify-center text-xs text-muted-foreground ${sizes[format]}`}>
      Ad Space — Google AdSense ({format === "banner" ? "728×90" : "300×250"})
    </div>
  );
};

export default AdPlaceholder;

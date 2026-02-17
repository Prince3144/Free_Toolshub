import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

const RandomNumber = () => {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    setResults(Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min));
  };

  return (
    <ToolLayout title="Random Number Generator" description="Generate random numbers within a range.">
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div><label className="text-sm text-muted-foreground">Min</label><input type="number" value={min} onChange={e => setMin(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">Max</label><input type="number" value={max} onChange={e => setMax(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
          <div><label className="text-sm text-muted-foreground">Count</label><input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))} className="w-full mt-1 rounded-lg border border-input bg-background p-3 text-sm" /></div>
        </div>
        <Button onClick={generate} className="w-full gap-2"><RefreshCw className="h-4 w-4" /> Generate</Button>
        {results.length > 0 && (
          <div className="flex flex-wrap gap-3 justify-center p-4 rounded-lg border border-border bg-card">
            {results.map((n, i) => <span key={i} className="text-2xl font-mono font-bold text-primary bg-muted rounded-lg px-4 py-2">{n}</span>)}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default RandomNumber;

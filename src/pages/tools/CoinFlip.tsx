import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const CoinFlip = () => {
  const [result, setResult] = useState<"heads" | "tails" | null>(null);
  const [flipping, setFlipping] = useState(false);
  const [stats, setStats] = useState({ heads: 0, tails: 0 });

  const flip = () => {
    setFlipping(true);
    setTimeout(() => {
      const r = Math.random() < 0.5 ? "heads" : "tails";
      setResult(r);
      setStats(s => ({ ...s, [r]: s[r] + 1 }));
      setFlipping(false);
    }, 600);
  };

  const total = stats.heads + stats.tails;

  return (
    <ToolLayout title="Coin Flip" description="Flip a virtual coin — heads or tails?">
      <div className="space-y-6 text-center">
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={flipping ? "flipping" : result || "idle"}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: flipping ? 720 : 0 }}
              transition={{ duration: 0.6 }}
              className={`w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold border-4 ${result === "heads" ? "bg-primary/10 border-primary text-primary" : result === "tails" ? "bg-secondary/10 border-secondary text-secondary" : "bg-muted border-border text-muted-foreground"}`}
            >
              {flipping ? "…" : result ? (result === "heads" ? "H" : "T") : "?"}
            </motion.div>
          </AnimatePresence>
        </div>
        {result && !flipping && <p className="text-2xl font-bold capitalize text-primary">{result}!</p>}
        <Button onClick={flip} disabled={flipping} className="w-full max-w-xs mx-auto">Flip Coin</Button>
        {total > 0 && (
          <div className="flex gap-6 justify-center text-sm">
            <span>Heads: <strong className="text-primary">{stats.heads}</strong> ({total > 0 ? ((stats.heads / total) * 100).toFixed(0) : 0}%)</span>
            <span>Tails: <strong className="text-secondary">{stats.tails}</strong> ({total > 0 ? ((stats.tails / total) * 100).toFixed(0) : 0}%)</span>
          </div>
        )}
        {total > 0 && <Button variant="outline" size="sm" onClick={() => { setStats({ heads: 0, tails: 0 }); setResult(null); }}>Reset Stats</Button>}
      </div>
    </ToolLayout>
  );
};

export default CoinFlip;

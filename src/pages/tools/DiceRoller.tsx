import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Dices } from "lucide-react";

const DiceRoller = () => {
  const [sides, setSides] = useState(6);
  const [count, setCount] = useState(2);
  const [results, setResults] = useState<number[]>([]);
  const [history, setHistory] = useState<{ dice: number[]; total: number }[]>([]);

  const roll = () => {
    const r = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
    setResults(r);
    setHistory(h => [{ dice: r, total: r.reduce((a, b) => a + b, 0) }, ...h.slice(0, 9)]);
  };

  return (
    <ToolLayout title="Dice Roller" description="Roll virtual dice with customizable sides and count.">
      <div className="space-y-4">
        <div className="flex gap-4 items-center justify-center flex-wrap">
          <label className="text-sm">Dice: <input type="number" min={1} max={20} value={count} onChange={e => setCount(Number(e.target.value))} className="w-14 ml-1 rounded border border-input bg-background px-2 py-1 text-center" /></label>
          <label className="text-sm">Sides: <select value={sides} onChange={e => setSides(Number(e.target.value))} className="ml-1 rounded border border-input bg-background px-2 py-1">
            {[4, 6, 8, 10, 12, 20, 100].map(s => <option key={s} value={s}>d{s}</option>)}
          </select></label>
        </div>
        <Button onClick={roll} className="w-full gap-2"><Dices className="h-4 w-4" /> Roll!</Button>
        {results.length > 0 && (
          <div className="text-center p-4 rounded-lg border border-border bg-card">
            <div className="flex gap-3 justify-center flex-wrap mb-3">
              {results.map((r, i) => <span key={i} className="text-3xl font-bold text-primary bg-muted rounded-xl w-14 h-14 flex items-center justify-center">{r}</span>)}
            </div>
            <p className="text-lg font-semibold">Total: <span className="text-primary">{results.reduce((a, b) => a + b, 0)}</span></p>
          </div>
        )}
        {history.length > 1 && (
          <div className="text-sm text-muted-foreground space-y-1">
            <p className="font-medium text-foreground">History</p>
            {history.slice(1).map((h, i) => <p key={i}>{h.dice.join(", ")} = {h.total}</p>)}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default DiceRoller;

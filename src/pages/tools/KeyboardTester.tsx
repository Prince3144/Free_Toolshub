import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";

interface KeyEvent { key: string; code: string; keyCode: number; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; metaKey: boolean; }

const KeyboardTester = () => {
  const [event, setEvent] = useState<KeyEvent | null>(null);
  const [history, setHistory] = useState<KeyEvent[]>([]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      e.preventDefault();
      const ke: KeyEvent = { key: e.key, code: e.code, keyCode: e.keyCode, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey };
      setEvent(ke);
      setHistory(h => [ke, ...h.slice(0, 19)]);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <ToolLayout title="Keyboard Shortcut Tester" description="Press any key to see its keyCode, code, and modifiers.">
      <div className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-primary/30 bg-card p-8 text-center">
          {event ? (
            <div className="space-y-3">
              <p className="text-5xl font-mono font-bold text-primary">{event.key === " " ? "Space" : event.key}</p>
              <div className="flex gap-2 justify-center flex-wrap">
                {[{ label: "Code", value: event.code }, { label: "KeyCode", value: event.keyCode }].map(i => (
                  <span key={i.label} className="px-3 py-1 rounded-lg bg-muted text-sm font-mono">{i.label}: {i.value}</span>
                ))}
              </div>
              <div className="flex gap-2 justify-center">
                {(["ctrl", "shift", "alt", "meta"] as const).map(mod => (
                  <span key={mod} className={`px-2 py-1 rounded text-xs ${event[`${mod}Key`] ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{mod.toUpperCase()}</span>
                ))}
              </div>
            </div>
          ) : <p className="text-muted-foreground">Press any key…</p>}
        </div>
        {history.length > 1 && (
          <div className="space-y-1">
            <div className="flex justify-between items-center"><p className="text-sm font-medium">History</p><Button size="sm" variant="ghost" onClick={() => setHistory([])}>Clear</Button></div>
            <div className="flex flex-wrap gap-2">{history.map((h, i) => <span key={i} className="px-2 py-1 rounded bg-muted text-xs font-mono">{h.key === " " ? "Space" : h.key}</span>)}</div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default KeyboardTester;

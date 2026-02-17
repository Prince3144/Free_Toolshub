import { useState, useEffect, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

const CountdownTimer = () => {
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeLeft === 0 && running) setRunning(false);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, timeLeft]);

  const start = () => { if (!running) { setTimeLeft(minutes * 60 + seconds); setRunning(true); } else setRunning(false); };
  const reset = () => { setRunning(false); setTimeLeft(0); };

  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;

  return (
    <ToolLayout title="Countdown Timer" description="Set a countdown timer with minutes and seconds.">
      <div className="space-y-6 text-center">
        {!running && timeLeft === 0 && (
          <div className="flex gap-3 justify-center items-center">
            <div><label className="text-xs text-muted-foreground">Min</label><input type="number" min={0} max={999} value={minutes} onChange={e => setMinutes(Number(e.target.value))} className="w-20 mt-1 rounded border border-input bg-background p-2 text-center text-lg" /></div>
            <span className="text-2xl font-bold mt-5">:</span>
            <div><label className="text-xs text-muted-foreground">Sec</label><input type="number" min={0} max={59} value={seconds} onChange={e => setSeconds(Number(e.target.value))} className="w-20 mt-1 rounded border border-input bg-background p-2 text-center text-lg" /></div>
          </div>
        )}
        <div className="text-6xl font-mono font-bold text-primary">
          {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
        </div>
        {timeLeft === 0 && !running && minutes === 0 && seconds === 0 ? null : (
          <div className="flex gap-3 justify-center">
            <Button onClick={start} className="gap-2">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Pause" : "Start"}</Button>
            <Button variant="outline" onClick={reset} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default CountdownTimer;

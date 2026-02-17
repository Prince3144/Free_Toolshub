import { useState, useEffect, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Coffee } from "lucide-react";

const PomodoroTimer = () => {
  const [work, setWork] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running && timeLeft > 0) {
      ref.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else {
      if (ref.current) clearInterval(ref.current);
      if (timeLeft === 0 && running) {
        if (!isBreak) { setSessions(s => s + 1); setIsBreak(true); setTimeLeft(breakTime * 60); }
        else { setIsBreak(false); setTimeLeft(work * 60); }
      }
    }
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [running, timeLeft, isBreak, work, breakTime]);

  const reset = () => { setRunning(false); setIsBreak(false); setTimeLeft(work * 60); };
  const m = Math.floor(timeLeft / 60), s = timeLeft % 60;

  return (
    <ToolLayout title="Pomodoro Timer" description="Stay focused with timed work and break sessions.">
      <div className="space-y-6 text-center">
        <div className="flex gap-4 justify-center items-center text-sm">
          <label>Work: <input type="number" min={1} max={60} value={work} onChange={e => { setWork(Number(e.target.value)); if (!running) setTimeLeft(Number(e.target.value) * 60); }} className="w-14 rounded border border-input bg-background px-2 py-1 text-center" /> min</label>
          <label>Break: <input type="number" min={1} max={30} value={breakTime} onChange={e => setBreakTime(Number(e.target.value))} className="w-14 rounded border border-input bg-background px-2 py-1 text-center" /> min</label>
        </div>
        <div className={`text-6xl font-mono font-bold ${isBreak ? "text-secondary" : "text-primary"}`}>
          {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
        </div>
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">{isBreak ? <><Coffee className="h-4 w-4" /> Break time!</> : "Focus time"} · Sessions: {sessions}</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => setRunning(!running)} className="gap-2">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? "Pause" : "Start"}</Button>
          <Button variant="outline" onClick={reset} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button>
        </div>
      </div>
    </ToolLayout>
  );
};

export default PomodoroTimer;

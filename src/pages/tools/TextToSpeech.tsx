import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Play, Square, Volume2 } from "lucide-react";

const TextToSpeech = () => {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState("");
  const [rate, setRate] = useState(1);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const v = speechSynthesis.getVoices();
      setVoices(v);
      if (v.length > 0 && !selectedVoice) setSelectedVoice(v[0].name);
    };
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = () => {
    if (speaking) { speechSynthesis.cancel(); setSpeaking(false); return; }
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    speechSynthesis.speak(utterance);
  };

  return (
    <ToolLayout title="Text to Speech" description="Convert text to speech using your browser's built-in speech synthesis.">
      <div className="space-y-4">
        <Textarea placeholder="Enter text to speak…" value={text} onChange={e => setText(e.target.value)} className="min-h-[150px]" />
        
        <div className="flex flex-wrap gap-4 items-center text-sm">
          <label className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <select value={selectedVoice} onChange={e => setSelectedVoice(e.target.value)}
              className="flex-1 rounded border border-input bg-background px-2 py-1.5 text-sm">
              {voices.map(v => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Speed:
            <input type="range" min={0.5} max={2} step={0.1} value={rate} onChange={e => setRate(Number(e.target.value))} className="w-24" />
            <span className="w-8 text-muted-foreground">{rate}x</span>
          </label>
        </div>

        <Button onClick={speak} disabled={!text.trim()} className="w-full gap-2">
          {speaking ? <><Square className="h-4 w-4" /> Stop</> : <><Play className="h-4 w-4" /> Speak</>}
        </Button>
      </div>
    </ToolLayout>
  );
};

export default TextToSpeech;

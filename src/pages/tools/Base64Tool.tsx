import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check, ArrowDownUp } from "lucide-react";

const Base64Tool = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const process = () => {
    setError("");
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch {
      setError(mode === "decode" ? "Invalid Base64 string" : "Encoding failed");
      setOutput("");
    }
  };

  const swap = () => {
    setMode(mode === "encode" ? "decode" : "encode");
    setInput(output);
    setOutput("");
    setError("");
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <ToolLayout title="Base64 Encoder / Decoder" description="Encode text to Base64 or decode Base64 strings instantly.">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Button
            variant={mode === "encode" ? "default" : "outline"}
            onClick={() => { setMode("encode"); setOutput(""); setError(""); }}
          >
            Encode
          </Button>
          <Button
            variant={mode === "decode" ? "default" : "outline"}
            onClick={() => { setMode("decode"); setOutput(""); setError(""); }}
          >
            Decode
          </Button>
          {output && (
            <Button variant="ghost" size="sm" onClick={swap} className="ml-auto gap-1">
              <ArrowDownUp className="h-4 w-4" /> Swap
            </Button>
          )}
        </div>

        <Textarea
          placeholder={mode === "encode" ? "Enter text to encode…" : "Paste Base64 string to decode…"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-h-[140px] font-mono text-sm"
        />

        <Button onClick={process} className="w-full">
          {mode === "encode" ? "Encode to Base64" : "Decode from Base64"}
        </Button>

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
            ❌ {error}
          </div>
        )}

        {output && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm font-mono overflow-auto max-h-[300px] whitespace-pre-wrap break-all">
              {output}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default Base64Tool;

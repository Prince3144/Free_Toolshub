import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

type Format = "base32" | "hex" | "url";

const hexEncode = (s: string) => Array.from(new TextEncoder().encode(s)).map(b => b.toString(16).padStart(2, "0")).join("");
const hexDecode = (s: string) => {
  const bytes = s.match(/.{1,2}/g)?.map(b => parseInt(b, 16)) || [];
  return new TextDecoder().decode(new Uint8Array(bytes));
};

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const base32Encode = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bits = "", out = "";
  for (const b of bytes) bits += b.toString(2).padStart(8, "0");
  while (bits.length % 5) bits += "0";
  for (let i = 0; i < bits.length; i += 5) out += BASE32[parseInt(bits.slice(i, i + 5), 2)];
  while (out.length % 8) out += "=";
  return out;
};
const base32Decode = (s: string) => {
  let bits = "";
  for (const c of s.replace(/=+$/, "")) { const i = BASE32.indexOf(c.toUpperCase()); if (i < 0) continue; bits += i.toString(2).padStart(5, "0"); }
  const bytes: number[] = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return new TextDecoder().decode(new Uint8Array(bytes));
};

const EncoderDecoder = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [format, setFormat] = useState<Format>("hex");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const process = () => {
    setError("");
    try {
      if (format === "hex") setOutput(mode === "encode" ? hexEncode(input) : hexDecode(input));
      else if (format === "url") setOutput(mode === "encode" ? encodeURIComponent(input) : decodeURIComponent(input));
      else setOutput(mode === "encode" ? base32Encode(input) : base32Decode(input));
    } catch (e: any) { setError(e.message); setOutput(""); }
  };

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 1500); };

  return (
    <ToolLayout title="Base32 / Hex / URL Encoder-Decoder" description="Encode and decode text in Base32, Hexadecimal, and URL encoding formats.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(["hex", "base32", "url"] as Format[]).map(f => (
            <Button key={f} variant={format === f ? "default" : "outline"} onClick={() => { setFormat(f); setOutput(""); setError(""); }}>
              {f.toUpperCase()}
            </Button>
          ))}
          <div className="ml-auto flex gap-2">
            <Button variant={mode === "encode" ? "default" : "outline"} size="sm" onClick={() => { setMode("encode"); setOutput(""); }}>Encode</Button>
            <Button variant={mode === "decode" ? "default" : "outline"} size="sm" onClick={() => { setMode("decode"); setOutput(""); }}>Decode</Button>
          </div>
        </div>

        <Textarea placeholder={mode === "encode" ? "Enter text to encode…" : "Enter encoded string…"} value={input} onChange={e => setInput(e.target.value)} className="min-h-[120px] font-mono text-sm" />
        <Button onClick={process} className="w-full">{mode === "encode" ? "Encode" : "Decode"}</Button>

        {error && <p className="text-sm text-destructive">❌ {error}</p>}
        {output && (
          <div className="relative">
            <Button size="sm" variant="ghost" onClick={copy} className="absolute top-2 right-2 gap-1">
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied ? "Copied" : "Copy"}
            </Button>
            <pre className="rounded-lg border border-border bg-card p-4 text-sm font-mono overflow-auto max-h-[300px] whitespace-pre-wrap break-all">{output}</pre>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export default EncoderDecoder;

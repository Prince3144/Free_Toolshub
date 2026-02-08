import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const TextCaseConverter = () => {
  const [text, setText] = useState("");

  const convert = (fn: (s: string) => string) => setText(fn(text));

  const toTitleCase = (s: string) =>
    s.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());

  const toSentenceCase = (s: string) =>
    s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());

  return (
    <ToolLayout title="Text Case Converter" description="Convert text to uppercase, lowercase, title case, and sentence case instantly.">
      <Textarea
        placeholder="Paste or type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="min-h-[200px] text-base"
      />
      <div className="flex flex-wrap gap-2 mt-4">
        <Button onClick={() => convert((s) => s.toUpperCase())}>UPPERCASE</Button>
        <Button onClick={() => convert((s) => s.toLowerCase())} variant="outline">lowercase</Button>
        <Button onClick={() => convert(toTitleCase)} variant="outline">Title Case</Button>
        <Button onClick={() => convert(toSentenceCase)} variant="outline">Sentence case</Button>
      </div>
      {text && (
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(text)}>
            Copy to Clipboard
          </Button>
        </div>
      )}
    </ToolLayout>
  );
};

export default TextCaseConverter;

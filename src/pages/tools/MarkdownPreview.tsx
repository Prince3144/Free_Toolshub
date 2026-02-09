import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";
import { Textarea } from "@/components/ui/textarea";
import ReactMarkdown from "react-markdown";

const defaultMd = `# Hello Markdown!

This is a **bold** and *italic* text example.

## Features
- Live preview
- Full markdown support
- Code blocks

\`\`\`js
const greet = (name) => \`Hello, \${name}!\`;
\`\`\`

> Blockquotes work too!

| Column 1 | Column 2 |
|----------|----------|
| Cell A   | Cell B   |

[Visit ToolsHub](/)
`;

const MarkdownPreview = () => {
  const [markdown, setMarkdown] = useState(defaultMd);

  return (
    <ToolLayout title="Markdown Preview" description="Write and preview Markdown in real-time. Supports tables, code blocks, and more.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Markdown</p>
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="min-h-[400px] font-mono text-sm"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Preview</p>
          <div className="rounded-lg border border-border bg-card p-4 min-h-[400px] prose prose-sm max-w-none dark:prose-invert overflow-auto">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

export default MarkdownPreview;

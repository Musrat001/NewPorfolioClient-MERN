import {
  Bold,
  Code,
  Copy,
  Download,
  Heading2,
  Italic,
  Link as LinkIcon,
  List,
  Quote,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Button, Card, Textarea, useToast } from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { downloadTextFile } from '../../../shared/utils/download.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { renderSafeMarkdown } from '../utils/markdownUtils.js';

const INITIAL_MARKDOWN = `# Developer Notes

Write clean **Markdown** with *live preview* and XSS-safe rendering.

## Highlights
- Formatting toolbar for quick syntax insertion
- Safe HTML escaping prevents script injection
- One-click copy and \`.md\` file download

> Built for speed and clarity.

\`\`\`js
console.log('Hello, DevPlatform!');
\`\`\`
`;

export const MarkdownEditorPage = () => {
  const { addToast } = useToast();
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN);
  const textareaRef = useRef(null);

  const renderedHtml = useMemo(() => renderSafeMarkdown(markdown), [markdown]);

  const applySnippet = (prefix, suffix = '', placeholder = 'text') => {
    const el = textareaRef.current;
    if (!el) {
      setMarkdown((prev) => `${prev}\n${prefix}${placeholder}${suffix}`);
      return;
    }

    const start = el.selectionStart ?? markdown.length;
    const end = el.selectionEnd ?? markdown.length;
    const selected = markdown.slice(start, end) || placeholder;
    const nextValue = `${markdown.slice(0, start)}${prefix}${selected}${suffix}${markdown.slice(end)}`;
    setMarkdown(nextValue);
  };

  const handleCopy = async () => {
    await copyToClipboard(markdown);
    addToast({ title: 'Markdown copied to clipboard', tone: 'success' });
  };

  const handleDownload = () => {
    downloadTextFile('document.md', markdown, 'text/markdown;charset=utf-8');
    addToast({ title: 'Downloaded document.md', tone: 'success' });
  };

  return (
    <ToolShell
      title="Markdown Editor"
      category="Text"
      description="Write Markdown with a formatting toolbar, XSS-safe live preview, copy, and .md export."
      instructions="Use the toolbar or type Markdown on the left to see the sanitized preview on the right."
      actions={
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleCopy} disabled={!markdown}>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Markdown</span>
          </Button>
          <Button size="sm" onClick={handleDownload} disabled={!markdown}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download .md</span>
          </Button>
        </div>
      }
    >
      <Card padding="sm" className="flex flex-wrap items-center gap-1.5">
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert heading"
          onClick={() => applySnippet('## ', '', 'Heading')}
        >
          <Heading2 className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Bold"
          onClick={() => applySnippet('**', '**', 'bold text')}
        >
          <Bold className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Italic"
          onClick={() => applySnippet('*', '*', 'italic text')}
        >
          <Italic className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Inline code"
          onClick={() => applySnippet('`', '`', 'code')}
        >
          <Code className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert link"
          onClick={() => applySnippet('[', '](https://example.com)', 'link text')}
        >
          <LinkIcon className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert list item"
          onClick={() => applySnippet('- ', '', 'list item')}
        >
          <List className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Insert blockquote"
          onClick={() => applySnippet('> ', '', 'quote')}
        >
          <Quote className="h-4 w-4" aria-hidden="true" />
        </Button>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="ds-heading-4">Markdown Input</h2>
          <Textarea
            ref={textareaRef}
            aria-label="Markdown Input"
            rows={16}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Type Markdown here..."
            className="font-mono text-xs"
          />
        </Card>

        <Card className="space-y-3">
          <h2 className="ds-heading-4">Live Preview</h2>
          <div
            aria-label="Markdown Preview"
            className="min-h-[340px] rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-800 dark:border-[#222736] dark:bg-[#0b0d11] dark:text-zinc-200"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </Card>
      </div>
    </ToolShell>
  );
};

import { Check, Copy, Eraser, Minimize2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Select,
  Textarea,
  useToast,
} from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { parseAndFormatJson } from '../utils/jsonUtils.js';

const SAMPLE_JSON = `{
  "name": "DevPlatform",
  "version": "1.0.0",
  "features": ["Portfolio", "Developer Tools"],
  "active": true
}`;

export const JsonFormatterPage = () => {
  const { addToast } = useToast();
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [indent, setIndent] = useState('2');
  const [copied, setCopied] = useState(false);

  const runFormat = (mode) => {
    const result = parseAndFormatJson(input, {
      mode,
      indent: Number.parseInt(indent, 10),
    });

    if (!result.valid) {
      setError(result.error);
      setOutput('');
      return;
    }

    setError(null);
    setOutput(result.output);
  };

  const handleCopy = async () => {
    if (!output) return;
    await copyToClipboard(output);
    setCopied(true);
    addToast({ title: 'Formatted JSON copied', tone: 'success' });
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  return (
    <ToolShell
      title="JSON Formatter & Validator"
      category="Data"
      description="Validate, beautify, and minify JSON payloads directly in your browser."
      instructions="Paste raw JSON on the left, choose an indentation size, and click Beautify or Minify."
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={() => runFormat('beautify')}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Beautify</span>
          </Button>
          <Button variant="secondary" onClick={() => runFormat('minify')}>
            <Minimize2 className="h-4 w-4" aria-hidden="true" />
            <span>Minify</span>
          </Button>
          <Button variant="ghost" onClick={handleClear}>
            <Eraser className="h-4 w-4" aria-hidden="true" />
            <span>Clear</span>
          </Button>
        </div>

        <div className="w-36">
          <Select
            label="Indentation"
            value={indent}
            onChange={(e) => setIndent(e.target.value)}
            options={[
              { value: '2', label: '2 spaces' },
              { value: '4', label: '4 spaces' },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">JSON Input</h2>
            <Badge tone={error ? 'danger' : 'neutral'}>{error ? 'Invalid' : 'Editor'}</Badge>
          </div>
          <Textarea
            aria-label="JSON Input"
            rows={14}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(null);
            }}
            placeholder='{"key": "value"}'
            className="font-mono text-xs"
            error={error}
          />
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">Formatted Output</h2>
            <Button variant="secondary" size="sm" onClick={handleCopy} disabled={!output}>
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </Button>
          </div>
          <Textarea
            aria-label="Formatted Output"
            rows={14}
            readOnly
            value={output}
            placeholder="Formatted JSON output will appear here..."
            className="font-mono text-xs"
          />
        </Card>
      </div>
    </ToolShell>
  );
};

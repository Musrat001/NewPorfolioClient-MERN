import { ArrowLeftRight, Check, Copy, Eraser } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card, Textarea, useToast } from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { decodeBase64Unicode, encodeBase64Unicode } from '../utils/base64Utils.js';

export const Base64Page = () => {
  const { addToast } = useToast();
  const [input, setInput] = useState('Hello, DevPlatform! 🚀');
  const [output, setOutput] = useState('');
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleEncode = () => {
    const result = encodeBase64Unicode(input);
    if (!result.ok) {
      setError(result.error);
      setOutput('');
      return;
    }
    setError(null);
    setOutput(result.output);
  };

  const handleDecode = () => {
    const result = decodeBase64Unicode(input);
    if (!result.ok) {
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
    addToast({ title: 'Output copied to clipboard', tone: 'success' });
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  return (
    <ToolShell
      title="Base64 Encoder / Decoder"
      category="Encoding"
      description="Encode UTF-8 text into Base64 or decode Base64 strings safely with Unicode support."
      instructions="Enter plain text or a Base64 string on the left, then choose Encode or Decode."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={handleEncode}>
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          <span>Encode to Base64</span>
        </Button>
        <Button variant="secondary" onClick={handleDecode}>
          <span>Decode from Base64</span>
        </Button>
        <Button variant="ghost" onClick={handleClear}>
          <Eraser className="h-4 w-4" aria-hidden="true" />
          <span>Clear</span>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">Input</h2>
            <Badge tone={error ? 'danger' : 'neutral'}>{error ? 'Error' : 'UTF-8 / Base64'}</Badge>
          </div>
          <Textarea
            aria-label="Base64 Input"
            rows={10}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter text or Base64 string..."
            className="font-mono text-xs"
            error={error}
          />
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">Output</h2>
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
            aria-label="Base64 Output"
            rows={10}
            readOnly
            value={output}
            placeholder="Encoded or decoded output will appear here..."
            className="font-mono text-xs"
          />
        </Card>
      </div>
    </ToolShell>
  );
};

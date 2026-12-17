import { Copy, Eraser } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Textarea,
  useToast,
} from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { evaluateRegex } from '../utils/regexUtils.js';

const FLAG_OPTIONS = [
  { flag: 'g', label: 'g (global)' },
  { flag: 'i', label: 'i (ignore case)' },
  { flag: 'm', label: 'm (multiline)' },
  { flag: 's', label: 's (dotAll)' },
];

export const RegexTesterPage = () => {
  const { addToast } = useToast();
  const [pattern, setPattern] = useState('\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b');
  const [flags, setFlags] = useState('gi');
  const [testText, setTestText] = useState(
    'Contact support@devplatform.dev or hello@musrat.jsx for collaboration.'
  );

  const result = useMemo(() => evaluateRegex(pattern, flags, testText), [pattern, flags, testText]);

  const toggleFlag = (flag) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, '') : `${prev}${flag}`));
  };

  const handleCopyMatches = async () => {
    if (result.matches.length === 0) return;
    await copyToClipboard(result.matches.map((m) => m.value).join('\n'));
    addToast({ title: `Copied ${result.matches.length} match(es)`, tone: 'success' });
  };

  return (
    <ToolShell
      title="Regex Tester"
      category="Text"
      description="Test regular expressions with live match highlighting, flag toggles, and ReDoS safeguards."
      instructions="Enter a regex pattern, toggle flags, and paste sample text to inspect matches."
    >
      <Card className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <Input
              label="Regular Expression"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="e.g. \b\w+@\w+\.\w+\b"
              className="font-mono text-xs"
              error={result.error}
            />
          </div>

          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-slate-800 dark:text-zinc-200">
              Flags
            </span>
            <div className="flex flex-wrap gap-3 pt-1.5">
              {FLAG_OPTIONS.map(({ flag, label }) => (
                <Checkbox
                  key={flag}
                  label={label}
                  checked={flags.includes(flag)}
                  onChange={() => toggleFlag(flag)}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">Test Input</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPattern('');
                setTestText('');
              }}
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </Button>
          </div>
          <Textarea
            aria-label="Test text"
            rows={10}
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="Paste sample text here..."
            className="font-mono text-xs"
          />
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="ds-heading-4">Highlighted Matches</h2>
              <Badge tone={result.matches.length > 0 ? 'success' : 'neutral'}>
                {result.matches.length} {result.matches.length === 1 ? 'match' : 'matches'}
              </Badge>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyMatches}
              disabled={result.matches.length === 0}
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Matches</span>
            </Button>
          </div>

          <div
            aria-label="Match preview"
            className="min-h-[212px] whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-[#222736] dark:bg-[#0b0d11] dark:text-zinc-200"
          >
            {result.segments.map((segment, index) =>
              segment.isMatch ? (
                <mark
                  key={`${index}-${segment.text}`}
                  className="rounded bg-blue-500/25 px-0.5 text-blue-900 dark:bg-blue-500/35 dark:text-blue-200"
                >
                  {segment.text}
                </mark>
              ) : (
                <span key={`${index}-${segment.text.slice(0, 8)}`}>{segment.text}</span>
              )
            )}
          </div>

          {result.truncated && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Match output capped at 1,000 matches to keep the interface responsive.
            </p>
          )}
        </Card>
      </div>
    </ToolShell>
  );
};

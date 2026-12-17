import { Copy, Eraser, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Switch,
  useToast,
} from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { generateUuids } from '../utils/uuidUtils.js';

export const UuidGeneratorPage = () => {
  const { addToast } = useToast();
  const [count, setCount] = useState('5');
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState(() => generateUuids(5));

  const handleGenerate = () => {
    const parsedCount = Math.min(Math.max(Number.parseInt(count, 10) || 1, 1), 100);
    setCount(String(parsedCount));
    setUuids(generateUuids(parsedCount, { uppercase }));
  };

  const handleCopyOne = async (value) => {
    await copyToClipboard(value);
    addToast({ title: 'UUID copied', description: value, tone: 'success' });
  };

  const handleCopyAll = async () => {
    if (uuids.length === 0) return;
    await copyToClipboard(uuids.join('\n'));
    addToast({ title: `Copied ${uuids.length} UUID(s)`, tone: 'success' });
  };

  const handleClear = () => {
    setUuids([]);
  };

  return (
    <ToolShell
      title="UUID Generator"
      category="Generators"
      description="Generate cryptographically secure v4 UUIDs individually or in bulk."
      instructions="Choose how many UUIDs to generate (1–100), click Generate, and copy individual values or the entire list."
    >
      <Card className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-end gap-4">
          <div className="w-36">
            <Input
              label="Quantity (1–100)"
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </div>

          <Switch
            label="Uppercase"
            checked={uppercase}
            onChange={(next) => {
              setUppercase(next);
              setUuids((prev) => prev.map((id) => (next ? id.toUpperCase() : id.toLowerCase())));
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={handleGenerate}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Generate</span>
          </Button>
          <Button variant="secondary" onClick={handleCopyAll} disabled={uuids.length === 0}>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy All</span>
          </Button>
          <Button variant="ghost" onClick={handleClear} disabled={uuids.length === 0}>
            <Eraser className="h-4 w-4" aria-hidden="true" />
            <span>Clear</span>
          </Button>
        </div>
      </Card>

      {uuids.length === 0 ? (
        <EmptyState
          title="No UUIDs generated"
          description="Click Generate to create fresh cryptographically secure v4 UUIDs."
          action={
            <Button size="sm" onClick={handleGenerate}>
              Generate UUIDs
            </Button>
          }
        />
      ) : (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="ds-heading-4">Generated UUIDs</h2>
            <Badge tone="accent">{uuids.length} generated</Badge>
          </div>

          <ul className="divide-y divide-slate-200 dark:divide-[#222736]">
            {uuids.map((uuid, index) => (
              <li
                key={`${uuid}-${index}`}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <code className="truncate font-mono text-xs text-slate-800 sm:text-sm dark:text-zinc-200">
                  {uuid}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`Copy UUID ${uuid}`}
                  onClick={() => handleCopyOne(uuid)}
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </ToolShell>
  );
};

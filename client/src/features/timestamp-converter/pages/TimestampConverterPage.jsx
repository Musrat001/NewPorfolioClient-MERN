import { Clock, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button, Card, Input, Select, useToast } from '../../../shared/components/ui/index.js';
import { copyToClipboard } from '../../../shared/utils/clipboard.js';
import { ToolShell } from '../../tools/components/ToolShell.jsx';
import { dateToUnix, unixToDates } from '../utils/timestampUtils.js';

const toLocalDateTimeInput = (date) => {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

export const TimestampConverterPage = () => {
  const { addToast } = useToast();
  const [unit, setUnit] = useState('seconds');
  const [timestampInput, setTimestampInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [dateInput, setDateInput] = useState(() => toLocalDateTimeInput(new Date()));

  const unixResult = unixToDates(timestampInput, unit);
  const dateResult = dateToUnix(dateInput);

  const handleUseNow = () => {
    const now = new Date();
    setTimestampInput(
      unit === 'milliseconds' ? String(now.getTime()) : String(Math.floor(now.getTime() / 1000))
    );
    setDateInput(toLocalDateTimeInput(now));
  };

  const handleCopy = async (label, value) => {
    await copyToClipboard(String(value));
    addToast({ title: `${label} copied`, description: String(value), tone: 'success' });
  };

  return (
    <ToolShell
      title="Timestamp Converter"
      category="Data"
      description="Convert Unix timestamps (seconds or milliseconds) to human-readable Local and UTC dates."
      instructions="Edit either the Unix timestamp or the Date & Time input to convert in real time."
      actions={
        <Button variant="secondary" size="sm" onClick={handleUseNow}>
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>Use Current Time</span>
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="ds-heading-4">Unix Timestamp → Date</h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Input
                label="Unix Timestamp"
                value={timestampInput}
                onChange={(e) => setTimestampInput(e.target.value)}
                error={unixResult.error}
                className="font-mono text-xs"
              />
            </div>

            <Select
              label="Unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              options={[
                { value: 'seconds', label: 'Seconds (s)' },
                { value: 'milliseconds', label: 'Milliseconds (ms)' },
              ]}
            />
          </div>

          {unixResult.valid && (
            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-[#222736] dark:bg-[#0b0d11]">
              {[
                { label: 'Local Time', value: unixResult.data.local },
                { label: 'UTC Time', value: unixResult.data.utc },
                { label: 'ISO 8601', value: unixResult.data.iso },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-medium text-slate-500 dark:text-zinc-400">
                      {row.label}:{' '}
                    </span>
                    <code className="font-mono text-slate-900 dark:text-zinc-100">{row.value}</code>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Copy ${row.label}`}
                    onClick={() => handleCopy(row.label, row.value)}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="space-y-4">
          <h2 className="ds-heading-4">Date → Unix Timestamp</h2>

          <Input
            label="Date & Time (Local)"
            type="datetime-local"
            step="1"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            error={dateResult.error}
          />

          {dateResult.valid && (
            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-[#222736] dark:bg-[#0b0d11]">
              {[
                { label: 'Unix (Seconds)', value: dateResult.data.seconds },
                { label: 'Unix (Milliseconds)', value: dateResult.data.milliseconds },
                { label: 'UTC ISO 8601', value: dateResult.data.iso },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-medium text-slate-500 dark:text-zinc-400">
                      {row.label}:{' '}
                    </span>
                    <code className="font-mono text-slate-900 dark:text-zinc-100">{row.value}</code>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Copy ${row.label}`}
                    onClick={() => handleCopy(row.label, row.value)}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </ToolShell>
  );
};

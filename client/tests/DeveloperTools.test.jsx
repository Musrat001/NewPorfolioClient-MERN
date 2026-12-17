import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Base64Page } from '../src/features/base64/pages/Base64Page.jsx';
import {
  decodeBase64Unicode,
  encodeBase64Unicode,
} from '../src/features/base64/utils/base64Utils.js';
import { JsonFormatterPage } from '../src/features/json-formatter/pages/JsonFormatterPage.jsx';
import { renderSafeMarkdown } from '../src/features/markdown-editor/utils/markdownUtils.js';
import { evaluateRegex } from '../src/features/regex-tester/utils/regexUtils.js';
import {
  dateToUnix,
  unixToDates,
} from '../src/features/timestamp-converter/utils/timestampUtils.js';
import { ToolsDirectoryPage } from '../src/features/tools/pages/ToolsDirectoryPage.jsx';
import { UuidGeneratorPage } from '../src/features/uuid-generator/pages/UuidGeneratorPage.jsx';
import { ToastProvider } from '../src/shared/components/ui/ToastProvider.jsx';

const renderWithProviders = (ui) =>
  render(
    <ToastProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </ToastProvider>
  );

describe('Developer Tools', () => {
  it('filters tools by search query and category on /tools', () => {
    renderWithProviders(<ToolsDirectoryPage />);

    expect(screen.getByText('JSON Formatter')).toBeInTheDocument();
    expect(screen.getByText('Markdown Editor')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Encoding' }));
    expect(screen.getByText('Base64 Encoder / Decoder')).toBeInTheDocument();
    expect(screen.queryByText('JSON Formatter')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.change(screen.getByLabelText('Search developer tools'), {
      target: { value: 'nonexistent-tool' },
    });
    expect(screen.getByText('No matching tools')).toBeInTheDocument();
  });

  it('beautifies, minifies, and reports syntax errors in JSON Formatter', () => {
    renderWithProviders(<JsonFormatterPage />);

    const input = screen.getByLabelText('JSON Input');
    const output = screen.getByLabelText('Formatted Output');

    fireEvent.change(input, { target: { value: '{"a":1,"b":2}' } });
    fireEvent.click(screen.getByRole('button', { name: /beautify/i }));
    expect(output.value).toContain('\n  "a": 1');

    fireEvent.click(screen.getByRole('button', { name: /minify/i }));
    expect(output.value).toBe('{"a":1,"b":2}');

    fireEvent.change(input, { target: { value: '{bad json' } });
    fireEvent.click(screen.getByRole('button', { name: /beautify/i }));
    expect(screen.getByText(/expected property name|unexpected/i)).toBeInTheDocument();
  });

  it('encodes and decodes Unicode text in Base64 and rejects invalid input', () => {
    const encoded = encodeBase64Unicode('Hello 🚀 नमस्ते');
    expect(encoded.ok).toBe(true);
    const decoded = decodeBase64Unicode(encoded.output);
    expect(decoded.ok).toBe(true);
    expect(decoded.output).toBe('Hello 🚀 नमस्ते');

    const invalid = decodeBase64Unicode('not_valid_base64!');
    expect(invalid.ok).toBe(false);

    renderWithProviders(<Base64Page />);
    fireEvent.click(screen.getByRole('button', { name: /encode to base64/i }));
    expect(screen.getByLabelText('Base64 Output').value).toBeTruthy();
  });

  it('generates and clears cryptographically secure UUIDs', () => {
    renderWithProviders(<UuidGeneratorPage />);

    expect(screen.getByText('5 generated')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /clear/i }));
    expect(screen.getByText('No UUIDs generated')).toBeInTheDocument();
  });

  it('evaluates regex matches safely and blocks nested quantifier ReDoS patterns', () => {
    const okResult = evaluateRegex('\\d+', 'g', 'Order 12 and 345');
    expect(okResult.valid).toBe(true);
    expect(okResult.matches).toHaveLength(2);

    const badResult = evaluateRegex('[unclosed', 'g', 'test');
    expect(badResult.valid).toBe(false);

    const redosResult = evaluateRegex('(a+)+$', 'g', 'aaaaaaaaaaaaaaaaaaaaaaaa!');
    expect(redosResult.valid).toBe(false);
    expect(redosResult.error).toMatch(/nested quantifier/i);
  });

  it('converts Unix timestamps and dates accurately', () => {
    const fromSeconds = unixToDates('1700000000', 'seconds');
    expect(fromSeconds.valid).toBe(true);
    expect(fromSeconds.data.iso).toBe('2023-11-14T22:13:20.000Z');

    const fromMs = unixToDates('1700000000000', 'milliseconds');
    expect(fromMs.valid).toBe(true);
    expect(fromMs.data.seconds).toBe(1700000000);

    const invalid = unixToDates('abc', 'seconds');
    expect(invalid.valid).toBe(false);

    const toUnix = dateToUnix('2023-11-14T22:13:20.000Z');
    expect(toUnix.valid).toBe(true);
    expect(toUnix.data.seconds).toBe(1700000000);
  });

  it('renders Markdown and sanitizes XSS payloads', () => {
    const html = renderSafeMarkdown(
      '# Title\n\n<script>alert(1)</script>\n\n[Click](javascript:alert(1))\n\n[Safe](https://example.com)'
    );

    expect(html).toContain('<h1');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('javascript:alert');
    expect(html).toContain('href="https://example.com"');
  });
});

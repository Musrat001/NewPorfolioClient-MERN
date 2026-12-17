import { Binary, Braces, Clock, FileText, Fingerprint, Regex } from 'lucide-react';

export const TOOL_CATEGORIES = ['All', 'Data', 'Encoding', 'Generators', 'Text'];

export const TOOLS_CATALOG = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description:
      'Validate, beautify, and minify JSON payloads with clear syntax error diagnostics.',
    category: 'Data',
    route: '/tools/json-formatter',
    icon: Braces,
  },
  {
    id: 'base64',
    name: 'Base64 Encoder / Decoder',
    description:
      'Encode plain text to Base64 or decode Base64 strings with full Unicode UTF-8 support.',
    category: 'Encoding',
    route: '/tools/base64',
    icon: Binary,
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    description: 'Generate single or bulk cryptographically secure v4 UUIDs with one-click copy.',
    category: 'Generators',
    route: '/tools/uuid-generator',
    icon: Fingerprint,
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    description:
      'Test regular expressions against sample text with live match highlighting and flags.',
    category: 'Text',
    route: '/tools/regex-tester',
    icon: Regex,
  },
  {
    id: 'timestamp-converter',
    name: 'Timestamp Converter',
    description: 'Convert Unix timestamps (seconds or milliseconds) to Local/UTC dates and back.',
    category: 'Data',
    route: '/tools/timestamp-converter',
    icon: Clock,
  },
  {
    id: 'markdown-editor',
    name: 'Markdown Editor',
    description: 'Write Markdown with a formatting toolbar, XSS-safe live preview, and .md export.',
    category: 'Text',
    route: '/tools/markdown-editor',
    icon: FileText,
  },
];

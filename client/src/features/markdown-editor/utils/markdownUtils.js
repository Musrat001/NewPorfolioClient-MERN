const escapeHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isSafeUrl = (rawUrl) => {
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/')) return true;

  try {
    const parsed = new URL(trimmed);
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

const formatInline = (escapedLine) => {
  let html = escapedLine;

  // Inline code
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">$1</code>'
  );

  // Links with strict protocol whitelist
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, rawUrl) => {
    const decodedUrl = rawUrl.replace(/&amp;/g, '&').trim();
    if (!isSafeUrl(decodedUrl)) {
      return `<span>${label}</span>`;
    }
    return `<a href="${escapeHtml(decodedUrl)}" target="_blank" rel="noopener noreferrer" class="text-blue-600 underline dark:text-blue-400">${label}</a>`;
  });

  // Bold & Italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  return html;
};

/**
 * Converts Markdown to sanitized HTML.
 * Escapes all raw HTML before applying safe Markdown formatting so XSS payloads cannot execute.
 */
export const renderSafeMarkdown = (markdown = '') => {
  const lines = escapeHtml(markdown).split(/\r?\n/);
  const htmlParts = [];
  let inCodeBlock = false;
  let codeLines = [];
  let listType = null;

  const closeList = () => {
    if (listType) {
      htmlParts.push(listType === 'ul' ? '</ul>' : '</ol>');
      listType = null;
    }
  };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      closeList();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLines = [];
      } else {
        inCodeBlock = false;
        htmlParts.push(
          `<pre class="my-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100 dark:bg-[#0b0d11]"><code>${codeLines.join('\n')}</code></pre>`
        );
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    if (trimmed.startsWith('### ')) {
      closeList();
      htmlParts.push(
        `<h3 class="mt-4 mb-1.5 text-base font-semibold">${formatInline(trimmed.slice(4))}</h3>`
      );
      continue;
    }

    if (trimmed.startsWith('## ')) {
      closeList();
      htmlParts.push(
        `<h2 class="mt-5 mb-2 text-lg font-semibold">${formatInline(trimmed.slice(3))}</h2>`
      );
      continue;
    }

    if (trimmed.startsWith('# ')) {
      closeList();
      htmlParts.push(
        `<h1 class="mt-4 mb-2 text-2xl font-bold">${formatInline(trimmed.slice(2))}</h1>`
      );
      continue;
    }

    if (trimmed.startsWith('&gt; ')) {
      closeList();
      htmlParts.push(
        `<blockquote class="my-2 border-l-2 border-blue-500 pl-3 italic text-slate-600 dark:text-zinc-400">${formatInline(trimmed.slice(5))}</blockquote>`
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      if (listType !== 'ul') {
        closeList();
        listType = 'ul';
        htmlParts.push('<ul class="my-2 list-disc space-y-1 pl-5">');
      }
      htmlParts.push(`<li>${formatInline(trimmed.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      if (listType !== 'ol') {
        closeList();
        listType = 'ol';
        htmlParts.push('<ol class="my-2 list-decimal space-y-1 pl-5">');
      }
      htmlParts.push(`<li>${formatInline(trimmed.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }

    closeList();
    htmlParts.push(`<p class="my-2 leading-relaxed">${formatInline(trimmed)}</p>`);
  }

  closeList();
  if (inCodeBlock) {
    htmlParts.push(
      `<pre class="my-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100"><code>${codeLines.join('\n')}</code></pre>`
    );
  }

  return htmlParts.join('\n');
};

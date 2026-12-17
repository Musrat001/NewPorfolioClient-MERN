const extractErrorLocation = (message, rawInput) => {
  const posMatch = message.match(/position\s+(\d+)/i);
  if (posMatch) {
    const pos = Number.parseInt(posMatch[1], 10);
    const upToPos = rawInput.slice(0, pos);
    const lines = upToPos.split('\n');
    return {
      line: lines.length,
      column: lines[lines.length - 1].length + 1,
    };
  }

  const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColMatch) {
    return {
      line: Number.parseInt(lineColMatch[1], 10),
      column: Number.parseInt(lineColMatch[2], 10),
    };
  }

  return null;
};

export const parseAndFormatJson = (rawInput, { mode = 'beautify', indent = 2 } = {}) => {
  if (!rawInput || !rawInput.trim()) {
    return {
      valid: false,
      output: '',
      error: 'Please enter JSON input to validate or format.',
    };
  }

  try {
    const parsed = JSON.parse(rawInput);
    const output =
      mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent);
    return {
      valid: true,
      output,
      error: null,
      stats: {
        bytes: new Blob([output]).size,
        lines: output.split('\n').length,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax';
    const location = extractErrorLocation(message, rawInput);
    const formattedError = location
      ? `${message} (Line ${location.line}, Column ${location.column})`
      : message;

    return {
      valid: false,
      output: '',
      error: formattedError,
    };
  }
};

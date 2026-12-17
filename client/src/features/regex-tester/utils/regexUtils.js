const MAX_PATTERN_LENGTH = 500;
const MAX_TEXT_LENGTH = 50000;
const MAX_MATCHES = 1000;

// Heuristic check for nested quantifiers prone to catastrophic backtracking (e.g. (a+)+, (.*)*)
const NESTED_QUANTIFIER_PATTERN = /\((?:[^()\\]|\\.)*[+*](?:[^()\\]|\\.)*\)[+*{]/;

export const evaluateRegex = (pattern, flags = 'g', text = '') => {
  if (!pattern) {
    return {
      valid: true,
      error: null,
      matches: [],
      segments: [{ text, isMatch: false }],
      truncated: false,
    };
  }

  if (pattern.length > MAX_PATTERN_LENGTH) {
    return {
      valid: false,
      error: `Pattern exceeds ${MAX_PATTERN_LENGTH} characters.`,
      matches: [],
      segments: [{ text, isMatch: false }],
      truncated: false,
    };
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return {
      valid: false,
      error: `Test input exceeds ${MAX_TEXT_LENGTH.toLocaleString()} characters.`,
      matches: [],
      segments: [{ text: text.slice(0, MAX_TEXT_LENGTH), isMatch: false }],
      truncated: true,
    };
  }

  if (NESTED_QUANTIFIER_PATTERN.test(pattern)) {
    return {
      valid: false,
      error:
        'Potentially unsafe nested quantifier detected (e.g. (a+)+). Simplify the pattern to prevent backtracking freezes.',
      matches: [],
      segments: [{ text, isMatch: false }],
      truncated: false,
    };
  }

  let regex;
  try {
    const uniqueFlags = Array.from(new Set(flags.split(''))).join('');
    regex = new RegExp(pattern, uniqueFlags);
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'Invalid regular expression.',
      matches: [],
      segments: [{ text, isMatch: false }],
      truncated: false,
    };
  }

  const matches = [];
  const segments = [];
  let lastIndex = 0;
  let truncated = false;

  if (!regex.global) {
    const match = regex.exec(text);
    if (match) {
      matches.push({ value: match[0], index: match.index });
      if (match.index > 0) {
        segments.push({ text: text.slice(0, match.index), isMatch: false });
      }
      if (match[0].length > 0) {
        segments.push({ text: match[0], isMatch: true });
      }
      lastIndex = match.index + match[0].length;
    }
  } else {
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (matches.length >= MAX_MATCHES) {
        truncated = true;
        break;
      }

      matches.push({ value: match[0], index: match.index });

      if (match.index > lastIndex) {
        segments.push({ text: text.slice(lastIndex, match.index), isMatch: false });
      }

      if (match[0].length > 0) {
        segments.push({ text: match[0], isMatch: true });
      }

      lastIndex = match.index + match[0].length;

      // Prevent infinite loops on zero-length matches
      if (match[0].length === 0) {
        regex.lastIndex += 1;
      }
    }
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), isMatch: false });
  }

  if (segments.length === 0) {
    segments.push({ text, isMatch: false });
  }

  return {
    valid: true,
    error: null,
    matches,
    segments,
    truncated,
  };
};

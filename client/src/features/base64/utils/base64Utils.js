export const encodeBase64Unicode = (text) => {
  if (!text) {
    return { ok: false, output: '', error: 'Please enter text to encode.' };
  }

  try {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return { ok: true, output: btoa(binary), error: null };
  } catch {
    return { ok: false, output: '', error: 'Failed to encode input to Base64.' };
  }
};

export const decodeBase64Unicode = (base64Input) => {
  const cleaned = base64Input.trim();
  if (!cleaned) {
    return { ok: false, output: '', error: 'Please enter a Base64 string to decode.' };
  }

  const normalized = cleaned.replace(/\s+/g, '');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || normalized.length % 4 !== 0) {
    return {
      ok: false,
      output: '',
      error: 'Invalid Base64 format. Check characters and padding (=).',
    };
  }

  try {
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return { ok: true, output: decoded, error: null };
  } catch {
    return {
      ok: false,
      output: '',
      error: 'Unable to decode Base64 into valid UTF-8 text.',
    };
  }
};

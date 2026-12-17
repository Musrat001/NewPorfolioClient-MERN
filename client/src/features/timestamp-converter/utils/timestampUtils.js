export const unixToDates = (rawTimestamp, unit = 'seconds') => {
  const trimmed = String(rawTimestamp ?? '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a Unix timestamp.', data: null };
  }

  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) {
    return { valid: false, error: 'Timestamp must be a valid number.', data: null };
  }

  const ms = unit === 'milliseconds' ? numeric : numeric * 1000;
  const date = new Date(ms);

  if (Number.isNaN(date.getTime())) {
    return { valid: false, error: 'Timestamp is out of valid Date range.', data: null };
  }

  return {
    valid: true,
    error: null,
    data: {
      seconds: Math.floor(date.getTime() / 1000),
      milliseconds: date.getTime(),
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
    },
  };
};

export const dateToUnix = (rawDate) => {
  const trimmed = String(rawDate ?? '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Please select or enter a date.', data: null };
  }

  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) {
    return { valid: false, error: 'Unable to parse date string.', data: null };
  }

  return {
    valid: true,
    error: null,
    data: {
      seconds: Math.floor(date.getTime() / 1000),
      milliseconds: date.getTime(),
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toLocaleString(),
    },
  };
};

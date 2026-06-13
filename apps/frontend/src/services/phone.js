export function formatRussianPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (!digits) {
    return '';
  }

  let normalized = digits;

  if (normalized.startsWith('8')) {
    normalized = `7${normalized.slice(1)}`;
  } else if (normalized.startsWith('9')) {
    normalized = `7${normalized}`;
  } else if (!normalized.startsWith('7')) {
    normalized = `7${normalized.slice(1)}`;
  }

  const phone = normalized.slice(1, 11);
  const parts = [phone.slice(0, 3), phone.slice(3, 6), phone.slice(6, 8), phone.slice(8, 10)];

  let formatted = '+7';

  if (parts[0]) {
    formatted += ` (${parts[0]}`;
  }

  if (parts[0]?.length === 3) {
    formatted += ')';
  }

  if (parts[1]) {
    formatted += ` ${parts[1]}`;
  }

  if (parts[2]) {
    formatted += `-${parts[2]}`;
  }

  if (parts[3]) {
    formatted += `-${parts[3]}`;
  }

  return formatted;
}

export function normalizeRussianPhone(value) {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && digits.startsWith('8')) {
    return `+7${digits.slice(1)}`;
  }

  if (digits.length === 11 && digits.startsWith('7')) {
    return `+${digits}`;
  }

  if (digits.length === 10 && digits.startsWith('9')) {
    return `+7${digits}`;
  }

  return '';
}

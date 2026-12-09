export function normalizeSriLankanPhone(input: string): string {
  const digits = input.replace(/[^\d+]/g, '');
  if (/^07\d{8}$/.test(digits)) {
    return `+94${digits.slice(1)}`;
  }
  if (/^\+947\d{8}$/.test(digits)) {
    return digits;
  }
  return input.trim();
}

export function maskPhoneNumber(phone: string): string {
  return phone.replace(/(\+94\s?\d{2})\s?\d{3}\s?(\d{4})/, '$1 ••• $2');
}

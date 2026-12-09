export function parseCsvParam(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

export function serializeCsvParam(values: string[]): string | undefined {
  return values.length > 0 ? values.join(',') : undefined;
}

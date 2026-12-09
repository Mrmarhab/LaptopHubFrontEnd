export function safeRedirect(target: string | null | undefined, fallback = '/'): string {
  if (!target) return fallback;
  const trimmed = target.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return fallback;
  }
  return trimmed;
}

export const getSafeRedirect = safeRedirect;

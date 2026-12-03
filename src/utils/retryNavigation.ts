/**
 * Validates that a referrer URL uses strictly http: or https: and differs
 * from the maintenance page's own origin so the retry action safely returns
 * the visitor to the site that redirected them without exposing any domain name.
 */
export function getSafeRetryTarget(
  referrer: string | null | undefined,
  currentOrigin?: string
): string | null {
  if (!referrer) return null;
  const trimmed = referrer.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (currentOrigin && parsed.origin === currentOrigin) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

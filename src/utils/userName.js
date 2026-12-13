/**
 * Extracts a friendly first name from a Firebase user profile,
 * falling back to a cleaned prefix of the email address (never returning a full email).
 */
export function getFirstName(user) {
  if (!user) return '';

  const displayName = typeof user.displayName === 'string' ? user.displayName.trim() : '';
  if (displayName) {
    const firstWord = displayName.split(/\s+/)[0].replace(/[^a-zA-Z\u00C0-\u024F'-]/g, '');
    if (firstWord) {
      return firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
    }
  }

  const email = typeof user.email === 'string' ? user.email.trim() : '';
  if (!email || !email.includes('@')) return '';

  const localPart = email.split('@')[0];
  const rawToken = localPart
    .split(/[._-]+/)
    .map((part) => part.replace(/\d+/g, '').trim())
    .find((part) => part.length > 0);

  if (!rawToken) return '';
  return rawToken.charAt(0).toUpperCase() + rawToken.slice(1).toLowerCase();
}

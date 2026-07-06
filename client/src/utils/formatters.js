/**
 * Formats an ISO timestamp into an Instagram-style relative time string.
 * e.g. "5m", "3h", "2d", "1w", or a short date beyond that.
 */
export function formatRelativeTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);

  if (diffSeconds < 60) return 'now';
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  if (diffWeeks < 4) return `${diffWeeks}w`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Formats large counts the way Instagram does: 1.2K, 3.4M, etc.
 */
export function formatCount(count) {
  if (count < 1000) return `${count}`;
  if (count < 1_000_000) return `${(count / 1000).toFixed(count % 1000 >= 100 ? 1 : 0)}K`;
  return `${(count / 1_000_000).toFixed(1)}M`;
}

/**
 * Builds an object URL preview for a locally selected image file.
 * Caller is responsible for revoking the URL when no longer needed.
 */
export function createImagePreview(file) {
  if (!file) return null;
  return URL.createObjectURL(file);
}

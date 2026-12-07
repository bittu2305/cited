const WORDS_PER_MINUTE = 220;

/**
 * Rough reading time for a Markdown body. Code blocks and HTML tags are
 * removed first so a post full of snippets does not inflate the estimate.
 */
export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;

  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]+>/g, " ");

  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

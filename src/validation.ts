export function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.,\-'"""'']/g, '');
}

export function isCorrectAnswer(playerAnswer: string, canonicalText: string, aliases: string[]): boolean {
  const normalized = normalizeAnswer(playerAnswer);
  return (
    normalized === normalizeAnswer(canonicalText) ||
    aliases.some((alias) => normalized === normalizeAnswer(alias))
  );
}

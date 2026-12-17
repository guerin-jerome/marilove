export function pickIndex(length: number, previous?: number): number {
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError('La liste de messages doit contenir au moins un élément.');
  }
  const excludePrevious = previous !== undefined && previous >= 0 && previous < length;
  if (length === 1) return 0;
  const index = Math.floor(Math.random() * (length - (excludePrevious ? 1 : 0)));
  return excludePrevious && index >= previous ? index + 1 : index;
}

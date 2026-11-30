export type ClassValue = string | false | null | undefined;

export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

/**
 * Builds a compact label for a numbered range, e.g. "001—003".
 * Derived so the label never drifts from the published project list.
 */
export function projectRange(numbers: readonly string[]): string {
  if (numbers.length === 0) return "";
  const first = numbers[0];
  const last = numbers[numbers.length - 1];
  return first === last ? first : `${first}—${last}`;
}

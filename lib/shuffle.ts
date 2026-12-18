// Fisher–Yates shuffle: every possible order is equally likely.
// Returns a NEW shuffled array and leaves the original untouched.
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]; // copy, so we don't change the caller's array

  // Walk backwards from the last item to the second one.
  for (let i = result.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i (inclusive).
    const j = Math.floor(Math.random() * (i + 1));

    // Swap item i with item j.
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

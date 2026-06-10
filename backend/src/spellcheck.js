function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;

  if (m === 0) return n;
  if (n === 0) return m;

  const matrix = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) matrix[i][0] = i;
  for (let j = 0; j <= n; j++) matrix[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[m][n];
}

function normalizeWord(word) {
  return word.toLowerCase().replace(/^[^\w]+|[^\w]+$/g, '');
}

function scoreSuggestion(input, candidate, distance) {
  const maxLen = Math.max(input.length, candidate.length, 1);
  return Math.round((1 - distance / maxLen) * 100) / 100;
}

function findSuggestions(word, dictionary, maxDistance = 3, limit = 10) {
  const normalized = normalizeWord(word);
  if (!normalized) return [];

  const suggestions = [];

  for (const dictWord of dictionary) {
    const distance = levenshteinDistance(normalized, dictWord);
    if (distance > 0 && distance <= maxDistance) {
      suggestions.push({
        word: dictWord,
        distance,
        score: scoreSuggestion(normalized, dictWord, distance),
      });
    }
  }

  suggestions.sort((a, b) => a.distance - b.distance || a.word.localeCompare(b.word));
  return suggestions.slice(0, limit);
}

function findSimpleSuggestions(word, dictionary, maxDistance = 3, limit = 5) {
  return findSuggestions(word, dictionary, maxDistance, limit).map((s) => s.word);
}

module.exports = {
  levenshteinDistance,
  normalizeWord,
  scoreSuggestion,
  findSuggestions,
  findSimpleSuggestions,
};

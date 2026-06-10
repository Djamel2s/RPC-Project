const BUILTIN_WORDS = [
  'a', 'about', 'after', 'again', 'all', 'also', 'an', 'and', 'any', 'are',
  'as', 'at', 'back', 'be', 'because', 'been', 'before', 'being', 'between',
  'both', 'but', 'by', 'can', 'come', 'could', 'day', 'did', 'do', 'does',
  'each', 'even', 'every', 'few', 'first', 'for', 'from', 'get', 'give', 'go',
  'good', 'great', 'had', 'has', 'have', 'he', 'her', 'here', 'him', 'his',
  'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'just', 'know', 'like',
  'little', 'long', 'look', 'make', 'man', 'many', 'may', 'me', 'message',
  'more', 'most', 'much', 'must', 'my', 'new', 'no', 'not', 'now', 'of', 'on',
  'one', 'only', 'or', 'other', 'our', 'out', 'over', 'own', 'people', 'place',
  'receive', 'received', 'recipe', 'relieve', 'right', 'said', 'same', 'say',
  'see', 'she', 'should', 'so', 'some', 'such', 'take', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'thing', 'think', 'this',
  'those', 'through', 'time', 'to', 'too', 'two', 'under', 'up', 'us', 'use',
  'very', 'want', 'was', 'way', 'we', 'well', 'were', 'what', 'when', 'where',
  'which', 'while', 'who', 'will', 'with', 'word', 'work', 'world', 'would',
  'write', 'year', 'you', 'your', 'hello', 'world', 'kitten', 'sitting',
];

class Dictionary {
  constructor(words = BUILTIN_WORDS) {
    this.words = new Set(words.map((w) => w.toLowerCase()));
  }

  has(word) {
    return this.words.has(word.toLowerCase());
  }

  add(word) {
    const normalized = word.toLowerCase();
    this.words.add(normalized);
    return normalized;
  }

  remove(word) {
    const normalized = word.toLowerCase();
    return this.words.delete(normalized);
  }

  list() {
    return [...this.words].sort();
  }

  getAll() {
    return this.list();
  }
}

const dictionary = new Dictionary();

module.exports = { Dictionary, dictionary, BUILTIN_WORDS };

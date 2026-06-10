// TODO (Exercise): Implement all RPC method handlers below.
//
// Each handler receives a params object and returns a result object.
// Use requireString (provided) to validate string params and throw invalidParams errors.
// Use helpers from ./dictionary.js and ./spellcheck.js — do not reimplement Levenshtein distance.
//
// See exercise requirementsfor exact input/output shapes for every method.

const { dictionary } = require('./dictionary');
const {
  levenshteinDistance,
  normalizeWord,
  findSuggestions,
  findSimpleSuggestions,
} = require('./spellcheck');
const { invalidParams } = require('./errors');

function requireString(value, fieldName) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw invalidParams(`${fieldName} must be a non-empty string`);
  }
  return value;
}

// TODO (Exercise): Implement checkWord
// Input:  { word: "hello" }
// Output: { word: "hello", isCorrect: true }
function checkWord(_params) {
  word = requireString(_params.word, 'word');
  return {
    word,
    isCorrect: dictionary.has(word),
  };
}

// TODO (Exercise): Implement suggestCorrections
// Input:  { word: "recieve" }
// Output: { word: "recieve", suggestions: [{ word, distance, score }, ...] }
function suggestCorrections(_params) {
  word = requireString(_params.word, 'word');
  return {
    word,
    suggestions: findSuggestions(word, dictionary),
  };
}

// TODO (Exercise): Implement calculateEditDistance
// Input:  { a: "kitten", b: "sitting" }
// Output: { a: "kitten", b: "sitting", distance: 3 }
function calculateEditDistance(_params) {
  a = requireString(_params.a, 'a');
  b = requireString(_params.b, 'b');
  return {
    a,
    b,
    distance: levenshteinDistance(a, b),
  };
}

// TODO (Exercise): Implement checkSentence
// Input:  { text: "I recieved a mesage" }
// Output: { words: [{ word, isCorrect, suggestions }, ...] }
function checkSentence(_params) {
  text = requireString(_params.text, 'text');
  words = text.split(' ');
  return {
    words: words.map(word => ({
      word,
      isCorrect: dictionary.has(word),
      suggestions: findSuggestions(word, dictionary),
    })),
  };
}

// TODO (Exercise): Implement addWord
// Input:  { word: "openai" }
// Output: { added: true, word: "openai" }
function addWord(_params) {
  word = requireString(_params.word, 'word');
  dictionary.add(word);
  return {
    added: true,
    word,
  };
}

// TODO (Exercise): Implement removeWord
// Input:  { word: "openai" }
// Output: { removed: true, word: "openai" }
function removeWord(_params) {
  word = requireString(_params.word, 'word');
  dictionary.remove(word);
  return {
    removed: true,
    word,
  };
}

// TODO (Exercise): Implement listMethods
// Input:  {}
// Output: { methods: ["checkWord", "suggestCorrections", ...] }
function listMethods(_params) {
  return {
    methods: ['checkWord', 'suggestCorrections', 'calculateEditDistance', 'checkSentence', 'addWord', 'removeWord', 'listMethods'],
  };
}

// TODO (Exercise): Register all implemented handlers in this map.
// The RPC dispatcher looks up methods by name using this object.
const methods = {
  checkWord,
  suggestCorrections,
  calculateEditDistance,
  checkSentence,
  addWord,
  removeWord,
  listMethods,
};

module.exports = { methods, requireString };

import { useState } from 'react';
import { call } from '../api/rpcClient';

export default function SpellCheckDemo() {
  const [word, setWord] = useState('recieve');
  const [result, setResult] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCheck() {
    setLoading(true);
    setError(null);
    setResult(null);
    setSuggestions([]);
    try {
      const check = await call('checkWord', { word });
      if (check.response.error) {
        setError(check.response.error.message);
        return;
      }
      setResult(check.response.result);

      if (!check.response.result.isCorrect) {
        const suggest = await call('suggestCorrections', { word });
        if (suggest.response.error) {
          setError(suggest.response.error.message);
          return;
        }
        setSuggestions(suggest.response.result.suggestions);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <h2>Spell Check Demo</h2>
      <div className="form-group">
        <label htmlFor="spell-word">Word</label>
        <input
          id="spell-word"
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
      </div>
      <button type="button" onClick={handleCheck} disabled={loading}>
        {loading ? 'Checking…' : 'Check Word'}
      </button>

      {error && <div className="error-message">{error}</div>}
      {loading && <p className="loading">Calling checkWord & suggestCorrections via RPC…</p>}

      {result && (
        <div className="result-box">
          <p>
            <strong>{result.word}</strong>{' '}
            <span className={`status ${result.isCorrect ? 'correct' : 'incorrect'}`}>
              {result.isCorrect ? 'Correct' : 'Incorrect'}
            </span>
          </p>

          {suggestions.length > 0 && (
            <>
              <h3>Suggestions</h3>
              <ul className="suggestion-list">
                {suggestions.map((s) => (
                  <li key={s.word}>
                    <strong>{s.word}</strong> — distance: {s.distance}, score: {s.score}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}

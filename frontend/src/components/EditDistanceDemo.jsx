import { useState } from 'react';
import { call } from '../api/rpcClient';

export default function EditDistanceDemo() {
  const [a, setA] = useState('kitten');
  const [b, setB] = useState('sitting');
  const [distance, setDistance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCalculate() {
    setLoading(true);
    setError(null);
    setDistance(null);
    try {
      const { response } = await call('calculateEditDistance', { a, b });
      if (response.error) {
        setError(response.error.message);
        return;
      }
      setDistance(response.result.distance);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <h2>Edit Distance Demo</h2>
      <p className="help-text">
        Levenshtein edit distance counts the minimum number of single-character
        edits (insertions, deletions, or substitutions) needed to transform one
        word into another.
      </p>

      <div className="form-group">
        <label htmlFor="word-a">Word A</label>
        <input id="word-a" type="text" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="word-b">Word B</label>
        <input id="word-b" type="text" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <button type="button" onClick={handleCalculate} disabled={loading}>
        {loading ? 'Calculating…' : 'Calculate Distance'}
      </button>

      {error && <div className="error-message">{error}</div>}

      {distance !== null && (
        <div className="result-box">
          <p className="help-text">
            Distance from &ldquo;{a}&rdquo; to &ldquo;{b}&rdquo;
          </p>
          <div className="distance-value">{distance}</div>
          <p className="help-text">
            A lower number means the words are more similar. Spell-checkers use
            this metric to rank correction suggestions.
          </p>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import { call } from '../api/rpcClient';

export default function SentenceCheckDemo() {
  const [text, setText] = useState('I recieved a mesage');
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCheck() {
    setLoading(true);
    setError(null);
    setWords([]);
    try {
      const { response } = await call('checkSentence', { text });
      if (response.error) {
        setError(response.error.message);
        return;
      }
      setWords(response.result.words);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <h2>Sentence Check Demo</h2>
      <div className="form-group">
        <label htmlFor="sentence-text">Sentence</label>
        <input
          id="sentence-text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button type="button" onClick={handleCheck} disabled={loading}>
        {loading ? 'Checking…' : 'Check Sentence'}
      </button>

      {error && <div className="error-message">{error}</div>}
      {loading && <p className="loading">Calling checkSentence via RPC…</p>}

      {words.length > 0 && (
        <div className="result-box">
          {words.map((w, i) => (
            <div key={`${w.word}-${i}`} className="word-row">
              <span className="word-text">{w.word}</span>
              <span className={`status ${w.isCorrect ? 'correct' : 'incorrect'}`}>
                {w.isCorrect ? 'Correct' : 'Incorrect'}
              </span>
              {!w.isCorrect && w.suggestions.length > 0 && (
                <p className="help-text" style={{ margin: '0.35rem 0 0' }}>
                  Suggestions: {w.suggestions.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

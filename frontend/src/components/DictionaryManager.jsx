import { useState } from 'react';
import { call } from '../api/rpcClient';

export default function DictionaryManager({ onDictionaryChange }) {
  const [word, setWord] = useState('');
  const [lastAction, setLastAction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAdd() {
    if (!word.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { request, response } = await call('addWord', { word: word.trim() });
      if (response.error) {
        setError(response.error.message);
        return;
      }
      setLastAction({ type: 'add', request, response });
      setWord('');
      onDictionaryChange?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove() {
    if (!word.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { request, response } = await call('removeWord', { word: word.trim() });
      if (response.error) {
        setError(response.error.message);
        return;
      }
      setLastAction({ type: 'remove', request, response });
      setWord('');
      onDictionaryChange?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <h2>Dictionary Manager</h2>
      <p className="help-text">
        Add or remove words via RPC. Changes take effect immediately for spell-check calls.
      </p>

      <div className="inline-form">
        <input
          type="text"
          placeholder="Enter a word"
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />
        <button type="button" onClick={handleAdd} disabled={loading || !word.trim()}>
          Add Word
        </button>
        <button
          type="button"
          className="danger"
          onClick={handleRemove}
          disabled={loading || !word.trim()}
        >
          Remove Word
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {lastAction && (
        <div className="result-box">
          <p>
            Last action: <strong>{lastAction.type === 'add' ? 'addWord' : 'removeWord'}</strong>
          </p>
          <h3>RPC Request</h3>
          <pre className="json-block">{JSON.stringify(lastAction.request, null, 2)}</pre>
          <h3>RPC Response</h3>
          <pre className="json-block">{JSON.stringify(lastAction.response, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}

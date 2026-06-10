import { useState } from 'react';
import { call } from '../api/rpcClient';

const METHODS = [
  'checkWord',
  'suggestCorrections',
  'calculateEditDistance',
  'checkSentence',
  'addWord',
  'removeWord',
  'listMethods',
];

const DEFAULT_PARAMS = {
  checkWord: { word: 'hello' },
  suggestCorrections: { word: 'recieve' },
  calculateEditDistance: { a: 'kitten', b: 'sitting' },
  checkSentence: { text: 'I recieved a mesage' },
  addWord: { word: 'openai' },
  removeWord: { word: 'openai' },
  listMethods: {},
};

export default function RpcRequestBuilder() {
  const [method, setMethod] = useState('checkWord');
  const [paramsJson, setParamsJson] = useState(
    JSON.stringify(DEFAULT_PARAMS.checkWord, null, 2)
  );
  const [lastRequest, setLastRequest] = useState(null);
  const [lastResponse, setLastResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleMethodChange(newMethod) {
    setMethod(newMethod);
    setParamsJson(JSON.stringify(DEFAULT_PARAMS[newMethod], null, 2));
    setLastRequest(null);
    setLastResponse(null);
    setError(null);
  }

  async function handleCall() {
    setLoading(true);
    setError(null);
    try {
      const params = JSON.parse(paramsJson);
      const { request, response } = await call(method, params);
      setLastRequest(request);
      setLastResponse(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <h2>RPC Request Builder</h2>
      <p className="help-text">Build and send raw RPC requests to see the protocol in action.</p>

      <div className="form-group">
        <label htmlFor="rpc-method">Method</label>
        <select
          id="rpc-method"
          value={method}
          onChange={(e) => handleMethodChange(e.target.value)}
        >
          {METHODS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="rpc-params">Params (JSON)</label>
        <textarea
          id="rpc-params"
          rows={5}
          value={paramsJson}
          onChange={(e) => setParamsJson(e.target.value)}
        />
      </div>

      <button type="button" onClick={handleCall} disabled={loading}>
        {loading ? 'Calling…' : 'Call RPC Method'}
      </button>

      {error && <div className="error-message">{error}</div>}

      {lastRequest && (
        <>
          <h3>Request sent</h3>
          <pre className="json-block">{JSON.stringify(lastRequest, null, 2)}</pre>
        </>
      )}

      {lastResponse && (
        <>
          <h3>Response received</h3>
          <pre className="json-block">{JSON.stringify(lastResponse, null, 2)}</pre>
        </>
      )}
    </section>
  );
}

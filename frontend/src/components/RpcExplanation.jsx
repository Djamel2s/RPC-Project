export default function RpcExplanation() {
  return (
    <section className="panel explanation-panel">
      <h2>What is RPC?</h2>
      <p>
        <strong>RPC</strong> stands for <strong>Remote Procedure Call</strong>.
        Instead of designing many REST endpoints (one per resource), the client
        calls named backend functions through a single endpoint.
      </p>
      <ul>
        <li>The frontend calls named backend functions remotely.</li>
        <li>All calls go through <code>POST /rpc</code>.</li>
        <li>Each request contains a <code>method</code> name and <code>params</code> object.</li>
        <li>The response contains either a <code>result</code> or an <code>error</code>.</li>
      </ul>
      <p className="help-text" style={{ marginTop: '0.75rem' }}>
        This app also teaches spell-checking and fuzzy matching using Levenshtein edit distance.
      </p>
    </section>
  );
}

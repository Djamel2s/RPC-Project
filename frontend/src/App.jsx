import RpcExplanation from './components/RpcExplanation';
import RpcRequestBuilder from './components/RpcRequestBuilder';
import SpellCheckDemo from './components/SpellCheckDemo';
import SentenceCheckDemo from './components/SentenceCheckDemo';
import EditDistanceDemo from './components/EditDistanceDemo';
import DictionaryManager from './components/DictionaryManager';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>RPC Spell Check — Exercise</h1>
        <p>Implement the backend RPC API — the frontend is ready and waiting</p>
      </header>

      <div className="grid">
        <RpcExplanation />
        <RpcRequestBuilder />

        <div className="grid grid-2">
          <SpellCheckDemo />
          <SentenceCheckDemo />
        </div>

        <div className="grid grid-2">
          <EditDistanceDemo />
          <DictionaryManager />
        </div>
      </div>
    </div>
  );
}

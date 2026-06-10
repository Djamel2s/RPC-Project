const express = require('express');
const cors = require('cors');
// TODO (Exercise): Import your RPC dispatcher once implemented.
const { dispatch } = require('./rpcDispatcher');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// TODO (Exercise): Implement the RPC endpoint.
// This is the single entry point for all remote procedure calls.
// Requirements:
//   - Accept POST requests with a JSON body (single request or batch array)
//   - Call dispatch(req.body) from rpcDispatcher.js
//   - Return the RPC response as JSON
//   - On unexpected server failure, respond with INTERNAL_ERROR (see API.md)
//
app.post('/rpc', async (req, res) => {
  try {
    const response = dispatch(req.body);
    res.json(response);
  } catch (error) {
    res.json({
      id: req.body?.id,
      error:{
        code: ERROR_CODES.INTERNAL_ERROR,
        message: error.message,
      }
    });
  }
});

app.listen(PORT, () => {
  console.log(`RPC spell-check server running on http://localhost:${PORT}`);
  console.log('WARNING: POST /rpc is not implemented yet — complete the exercise in src/');
});

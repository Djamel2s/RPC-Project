const RPC_URL = 'http://localhost:4000/rpc';

let requestCounter = 0;

function nextRequestId() {
  requestCounter += 1;
  return `req-${requestCounter}`;
}

export async function call(method, params = {}) {
  const request = {
    id: nextRequestId(),
    method,
    params,
  };

  const response = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();
  return { request, response: data };
}

export async function callBatch(requests) {
  const batch = requests.map((req) => ({
    id: req.id || nextRequestId(),
    method: req.method,
    params: req.params ?? {},
  }));

  const response = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(batch),
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();
  return { request: batch, response: data };
}

// TODO (Exercise): Implement the generic RPC dispatcher.
//
// The dispatcher maps incoming RPC requests to handler functions defined in methods.js.
// See exercise requirements for the full request/response contract and error codes.
//
// Suggested structure:
//   1. isValidRequest(request) — validate that method (string) and params are present
//   2. dispatchSingle(request) — handle one RPC call, return { id, result } or { id, error }
//   3. dispatch(body) — if body is an array, handle batch requests; otherwise dispatchSingle
//
// Use helpers from ./errors.js:
//   - methodNotFound(method)
//   - invalidParams(message)
//   - internalError(message)
//
const { methods } = require('./methods');
const { ERROR_CODES, methodNotFound, invalidParams, internalError } = require('./errors');

function isValidRequest(request) {
  return ( request && typeof request.method === 'string' && request.params !== undefined);
}

function dispatchSingle(_request) {
  // TODO (Exercise): Implement single-request dispatch.
  // - Extract id from the request (may be undefined)
  // - Validate the request shape
  // - Look up methods[request.method]
  // - Call the handler with request.params
  // - Catch thrown errors and map them to RPC error responses
  const id = _request?.id;
  if (!isValidRequest(_request)) {
    return { id, error: invalidParams('Invalid request') };
  }
  const handler = methods[_request.method];
  if (!handler) {
    return { id, error: methodNotFound(_request.method) };
  }
  try {
    const result = handler(_request.params);
    return { id, result };
  } catch (error) {
    if (error.code === ERROR_CODES.INVALID_PARAMS || error.code === ERROR_CODES.METHOD_NOT_FOUND){
      return { id, error: error };
    } else {
      return { id, error: internalError(error.message) };
    }
  }
}

function dispatch(_body) {
  // TODO (Exercise): Implement dispatch (single + batch).
  // - If body is an array, call dispatchSingle for each item and return an array of responses
  // - Otherwise return dispatchSingle(body)
  if (Array.isArray(body)) {
    return body.map(dispatchSingle);
  } else {
    return dispatchSingle(body);
  }
}

module.exports = { dispatch, dispatchSingle };

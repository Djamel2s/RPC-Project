const ERROR_CODES = {
  METHOD_NOT_FOUND: 'METHOD_NOT_FOUND',
  INVALID_PARAMS: 'INVALID_PARAMS',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
};

function createRpcError(code, message) {
  return { code, message };
}

function methodNotFound(method) {
  return createRpcError(ERROR_CODES.METHOD_NOT_FOUND, `Unknown RPC method: ${method}`);
}

function invalidParams(message) {
  return createRpcError(ERROR_CODES.INVALID_PARAMS, message);
}

function internalError(message = 'An unexpected error occurred') {
  return createRpcError(ERROR_CODES.INTERNAL_ERROR, message);
}

module.exports = {
  ERROR_CODES,
  createRpcError,
  methodNotFound,
  invalidParams,
  internalError,
};

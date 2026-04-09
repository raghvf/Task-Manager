function notFoundHandler(req, res) {
  res.status(404).json({
    ok: false,
    error: {
      code: "NOT_FOUND",
      message: `Route not found: ${req.method} ${req.path}`,
    },
  });
}

// Express error handler signature: (err, req, res, next)
// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  const status = typeof err?.status === "number" ? err.status : 500;
  const code = err?.code || (status === 500 ? "INTERNAL_ERROR" : "ERROR");
  const message =
    typeof err?.message === "string" && err.message.length > 0
      ? err.message
      : "Something went wrong";
  const details = err?.details;

  res.status(status).json({
    ok: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
  });
}

function httpError(status, code, message, details) {
  const err = new Error(message);
  err.status = status;
  err.code = code;
  if (details !== undefined) err.details = details;
  return err;
}

module.exports = { notFoundHandler, errorHandler, httpError };


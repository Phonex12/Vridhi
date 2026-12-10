export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  console.error('[Backend Error]', err.message);
  res.status(status).json({
    success: false,
    message:
      status === 500
        ? 'An unexpected server error occurred while processing your request.'
        : err.message,
  });
}

export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  const statusCode =
    error.statusCode || (res.statusCode && res.statusCode !== 200 ? res.statusCode : 500);

  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'File is too large. Maximum size is 40 MB.' });
  }

  if (statusCode === 500) {
    console.error('Internal Server Error:', error);
  }

  res.status(statusCode).json({
    message: error.message || 'Server error.',
  });
}

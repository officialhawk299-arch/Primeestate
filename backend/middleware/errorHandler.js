// Must be registered last, after all routes. Express recognizes this as
// error-handling middleware because it takes 4 arguments.
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    message: err.message || "Something went wrong.",
  });
}

module.exports = errorHandler;
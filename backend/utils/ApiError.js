// A plain Error subclass that carries an HTTP status code, so services can
// throw domain errors (not found, forbidden, validation) without knowing
// anything about Express, and the central error handler can read
// `err.statusCode` to pick the right response code.
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

module.exports = ApiError;
// Creates an Error that carries an HTTP status code.
export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// Any request that no route answered.
export function notFound(req, res) {
  res.status(404).json({ error: "Route not found" });
}

// Every error thrown in a route ends up here.
// Express knows this is the error handler because it takes 4 parameters.
export function errorHandler(error, req, res, next) {
  const status = error.status || 500;

  if (status === 500) {
    console.error(error);
  }

  res.status(status).json({
    error: status === 500 ? "Something went wrong" : error.message,
  });
}

const errorHandler = (error, req, res, next) => {
  console.error(error)

  let statusCode = error.statusCode || 500
  let message = error.message || "Internal server error"

  if (error.name === "CastError") {
    statusCode = 400
    message = "Invalid fuel order ID"
  }

  if (error.name === "ValidationError") {
    statusCode = 400
    message = error.message
  }

  res.status(statusCode).json({
    message,
    success: false
  })
}

export default errorHandler

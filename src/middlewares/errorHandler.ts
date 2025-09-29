// Handler 404 Not Found
export const notFoundHandler = (req:Request, res, next) => {
  const error = new Error("Endpoint not found");
  error.status = 404;
  next(error);
};

// Handler Error Server
export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
const errorMiddleware = (error, req, res, next) => {
  console.log(error);
  res.status(500).json({
    success: false,
    message: error.message || "interval server error",
  });
};

module.exports = errorMiddleware;

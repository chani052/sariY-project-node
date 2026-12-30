const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (status === 500) console.log(err);

  res.status(status).json({
    success: false,
    message: status === 500 ? 'Server error' : err.message,
  });
};

export default errorHandler;
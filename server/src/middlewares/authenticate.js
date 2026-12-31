import AppError from '../utils/AppError.js';

const validate = (validator) => (req, res, next) => {
  const message = validator(req.body ?? {});
  if (message) return next(new AppError(message, 400));
  next();
};

export default validate;

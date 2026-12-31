import bcrypt from 'bcryptjs';
import User from '../models/user.js';
import AppError from '../utils/AppError.js';

export const register = async ({ name, email, password, phone }) => {
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) throw new AppError('Email already exists', 409);

  const hash = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, phone, password: hash });
  await newUser.save();

  return { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role };
};
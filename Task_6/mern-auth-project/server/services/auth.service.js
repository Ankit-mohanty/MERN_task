import User from '../models/User.js';
import { generateToken } from '../config/jwt.js';
import AppError from '../utils/AppError.js';
import { HTTP_STATUS, MESSAGES } from '../constants/index.js';

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError(MESSAGES.AUTH.USER_EXISTS, HTTP_STATUS.CONFLICT);
  }

  const user = await User.create({ name, email, password });
  const token = generateToken({ id: user._id, role: user.role });

  return { user, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError(MESSAGES.AUTH.INVALID_CREDENTIALS, HTTP_STATUS.UNAUTHORIZED);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError(MESSAGES.AUTH.INVALID_CREDENTIALS, HTTP_STATUS.UNAUTHORIZED);
  }

  if (!user.isActive) {
    throw new AppError('Account is deactivated', HTTP_STATUS.UNAUTHORIZED);
  }

  const token = generateToken({ id: user._id, role: user.role });

  // Remove password from response
  user.password = undefined;

  return { user, token };
};

export const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new AppError(MESSAGES.AUTH.USER_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
  }
  return user;
};

export const updateUserProfile = async (id, updates) => {
  const user = await User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    throw new AppError(MESSAGES.AUTH.USER_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
  }
  return user;
};

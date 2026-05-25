import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import { AppError } from '../middleware/errorHandler.js';
import { HTTP_STATUS } from '../constants/index.js';
import cacheService from '../cache/cacheService.js';
import { CACHE_KEYS, CACHE_TTL } from '../constants/index.js';
import logger from '../config/logger.js';

class AuthService {
  async register(data) {
    const { name, email, password } = data;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('Email already registered', HTTP_STATUS.CONFLICT);
    }

    const user = await User.create({ name, email, password });
    const token = generateToken({ id: user._id, role: user.role });

    logger.info(`New user registered: ${email}`);

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
        createdAt: user.createdAt,
      },
    };
  }

  async login(data) {
    const { email, password } = data;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
    }

    if (!user.isActive) {
      throw new AppError('Account has been deactivated', HTTP_STATUS.FORBIDDEN);
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken({ id: user._id, role: user.role });

    // Cache user profile
    await cacheService.set(
      CACHE_KEYS.USER_PROFILE(user._id.toString()),
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
      },
      CACHE_TTL.LONG
    );

    logger.info(`User logged in: ${email}`);

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
        lastLogin: user.lastLogin,
      },
    };
  }

  async getMe(userId) {
    const cacheKey = CACHE_KEYS.USER_PROFILE(userId);

    return cacheService.getOrSet(
      cacheKey,
      async () => {
        const user = await User.findById(userId).populate('taskCount');
        if (!user) throw new AppError('User not found', HTTP_STATUS.NOT_FOUND);

        return {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          preferences: user.preferences,
          taskCount: user.taskCount || 0,
          lastLogin: user.lastLogin,
          createdAt: user.createdAt,
        };
      },
      CACHE_TTL.MEDIUM
    );
  }
}

export default new AuthService();

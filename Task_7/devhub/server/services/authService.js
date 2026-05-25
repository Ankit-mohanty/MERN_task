import User from '../models/User.js';
import { generateTokenFromUser } from '../utils/jwt.js';
import { ApiError } from '../utils/ApiError.js';
import { MESSAGES, OAUTH_PROVIDERS } from '../constants/index.js';

class AuthService {
  async register(userData) {
    const { name, email, password } = userData;

    // Check for existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw ApiError.conflict(MESSAGES.USER_EXISTS);
    }

    const user = await User.create({
      name,
      email,
      password,
      provider: OAUTH_PROVIDERS.LOCAL,
    });

    const token = generateTokenFromUser(user);

    return { user, token };
  }

  async login(email, password) {
    // Find user and include password
    const user = await User.findOne({ email }).select('+password');

    if (!user || !user.password) {
      throw ApiError.unauthorized(MESSAGES.INVALID_CREDENTIALS);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw ApiError.unauthorized(MESSAGES.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      throw ApiError.forbidden('Your account has been deactivated');
    }

    await user.updateLastLogin();

    const token = generateTokenFromUser(user);

    // Remove password from output
    user.password = undefined;

    return { user, token };
  }

  async getUserById(id) {
    const user = await User.findById(id);
    if (!user) throw ApiError.notFound(MESSAGES.USER_NOT_FOUND);
    return user;
  }

  async updateProfile(userId, updateData) {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!user) throw ApiError.notFound(MESSAGES.USER_NOT_FOUND);
    return user;
  }

  generateOAuthToken(user) {
    return generateTokenFromUser(user);
  }
}

export default new AuthService();

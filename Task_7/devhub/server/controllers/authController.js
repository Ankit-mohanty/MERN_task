import { asyncHandler } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import authService from '../services/authService.js';
import { MESSAGES } from '../constants/index.js';

export const register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.register(req.body);

  ApiResponse.created(res, { user, token }, MESSAGES.REGISTER_SUCCESS);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.login(email, password);

  ApiResponse.success(res, { user, token }, MESSAGES.LOGIN_SUCCESS);
});

export const logout = asyncHandler(async (req, res) => {
  // JWT is stateless; client clears the token
  // For refresh tokens, you'd invalidate here
  ApiResponse.success(res, null, MESSAGES.LOGOUT_SUCCESS);
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user._id);
  ApiResponse.success(res, { user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await authService.updateProfile(req.user._id, req.body);
  ApiResponse.success(res, { user }, 'Profile updated successfully');
});

export const googleCallback = asyncHandler(async (req, res) => {
  const token = authService.generateOAuthToken(req.user);
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

  // Redirect to frontend with token
  res.redirect(`${frontendUrl}/oauth/success?token=${token}`);
});

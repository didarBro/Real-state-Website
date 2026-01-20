import { User, IUser } from './auth.model';
import { ISignupRequest, ILoginRequest, IAuthResponse } from './auth.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import jwt, { SignOptions } from 'jsonwebtoken';
import config from '../../config';

// Generate JWT token
const generateToken = (userId: string, email: string): string => {
  const secret = config.jwt.secret || 'your-secret-jwt-key-change-in-production';
  
  return jwt.sign(
    { userId, email },
    secret,
    {
      expiresIn: config.jwt.expiresIn || '7d',
    } as SignOptions
  );
};

// Signup service
export const signup = async (
  signupData: ISignupRequest
): Promise<IAuthResponse> => {
  // Check if user already exists
  const existingUser = await User.findOne({ email: signupData.email });
  if (existingUser) {
    throw new ApiError(
      httpStatus.CONFLICT,
      'User with this email already exists'
    );
  }

  // Create new user
  const user = new User({
    name: signupData.name,
    email: signupData.email,
    password: signupData.password,
  });

  await user.save();

  // Generate token
  const token = generateToken(
    user._id.toString(),
    user.email
  );

  // Return user data (password is excluded by schema transform)
  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
    token,
  };
};

// Login service
export const login = async (
  loginData: ILoginRequest
): Promise<IAuthResponse> => {
  // Check if this is the default user login
  if (
    loginData.email.toLowerCase() === config.defaultUser.email.toLowerCase() &&
    loginData.password === config.defaultUser.password
  ) {
    // Default user login - no database check needed
    // Generate token with a fixed ID for default user
    const defaultUserId = 'default_user';
    const token = generateToken(defaultUserId, config.defaultUser.email);

    return {
      user: {
        id: defaultUserId,
        name: config.defaultUser.name,
        email: config.defaultUser.email,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      token,
    };
  }

  // Regular user login - find user by email and include password field
  const user = await User.findOne({ email: loginData.email }).select('+password');

  if (!user) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      'Invalid email or password'
    );
  }

  // Check if password is correct
  const isPasswordValid = await user.comparePassword(loginData.password);

  if (!isPasswordValid) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      'Invalid email or password'
    );
  }

  // Generate token
  const token = generateToken(
    user._id.toString(),
    user.email
  );

  // Return user data (password is excluded by schema transform)
  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
    token,
  };
};

export const authService = {
  signup,
  login,
};


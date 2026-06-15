const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const { jwtSecret, jwtExpiresIn } = require('../config/env');
const { AppError } = require('../middleware/errorHandler');

const SALT_ROUNDS = 10;
const ALLOWED_ROLES = ['Admin', 'Manager', 'Staff'];

function generateToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, email: user.email, role: user.role_name },
    jwtSecret,
    { expiresIn: jwtExpiresIn }
  );
}

async function register({ username, email, password, role = 'Staff' }) {
  if (!username || !email || !password) {
    throw new AppError('Username, email, and password are required.', 400);
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters.', 400);
  }

  if (!ALLOWED_ROLES.includes(role)) {
    throw new AppError(`Invalid role. Allowed roles: ${ALLOWED_ROLES.join(', ')}`, 400);
  }

  const existingEmail = await userModel.findByEmail(email);
  if (existingEmail) {
    throw new AppError('Email already registered.', 409);
  }

  const existingUsername = await userModel.findByUsername(username);
  if (existingUsername) {
    throw new AppError('Username already taken.', 409);
  }

  const roleRecord = await userModel.getRoleByName(role);
  if (!roleRecord) {
    throw new AppError('Specified role does not exist.', 400);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await userModel.create({
    username,
    email,
    passwordHash,
    roleId: roleRecord.id,
  });

  const token = generateToken({ ...user, role_name: role });

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role_name,
    },
    token,
  };
}

async function login({ email, password }) {
  if (!email || !password) {
    throw new AppError('Email and password are required.', 400);
  }

  const user = await userModel.findByEmail(email);
  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (!user.is_active) {
    throw new AppError('Account is deactivated. Contact administrator.', 403);
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    throw new AppError('Invalid email or password.', 401);
  }

  await userModel.updateLastLogin(user.id);
  const token = generateToken(user);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role_name,
    },
    token,
  };
}

async function getProfile(userId) {
  const user = await userModel.findById(userId);
  if (!user) {
    throw new AppError('User not found.', 404);
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role_name,
    is_active: user.is_active,
    last_login: user.last_login,
    created_at: user.created_at,
  };
}

module.exports = { register, login, getProfile };

const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const result = await authService.register({ ...req.body, role: 'Staff' });
    res.status(201).json({ success: true, message: 'Registration successful.', data: result });
  } catch (error) {
    next(error);
  }
}

async function registerUser(req, res, next) {
  try {
    const result = await authService.register(req.body);
    res.status(201).json({ success: true, message: 'User created successfully.', data: result });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    res.json({ success: true, message: 'Login successful.', data: result });
  } catch (error) {
    next(error);
  }
}

async function getMe(req, res, next) {
  try {
    const profile = await authService.getProfile(req.user.id);
    res.json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, registerUser, login, getMe };

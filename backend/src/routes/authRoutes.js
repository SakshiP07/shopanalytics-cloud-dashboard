const express = require('express');
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/rbac');

const router = express.Router();

router.post('/register', authController.register);
router.post('/register/user', authenticate, authorizeRoles('Admin'), authController.registerUser);
router.post('/login', authController.login);
router.get('/me', authenticate, authController.getMe);

module.exports = router;

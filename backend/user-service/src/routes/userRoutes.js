const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorizeRole } = require('../middleware/auth');

router.post('/register', userController.register);
router.post('/login', userController.login);

router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, userController.updateProfile);

router.get('/users', authenticate, authorizeRole('admin'), userController.getAllUsers);
router.get('/users/:id', authenticate, userController.getUserById);

router.post('/trainers', authenticate, userController.createTrainer);
router.get('/trainers', userController.getAllTrainers);

module.exports = router;
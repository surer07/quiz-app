const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const {authenticateToken, isAdmin} = require('../middleware/authMiddleware');

router.get('/users',authenticateToken, isAdmin, userController.getUsers);
router.post('/users', userController.createUser);
router.post('/users/login', userController.loginUser);
router.delete('/users/logout', userController.logoutUser);
router.post('/users/token', userController.getNewAccess);
router.get('/stats', authenticateToken, userController.getUserStats);
router.post('/stats', authenticateToken, userController.updateUserStats);
router.get('/leaderboard', authenticateToken, isAdmin, userController.getUsersStats);

module.exports = router;
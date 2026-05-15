const express = require('express');
const userRouter = express.Router();

const userController = require('../controllers/userController');
const {authenticateToken} = require('../middleware/authMiddleware');

const { authenticateToken } = require('../middleware/auth');

userRouter.get('/', authenticateToken, userController.getQuizzes);
userRouter.get('/:id/options', authenticateToken, userController.getQuizOptions);
userRouter.post('/submit/:id', authenticateToken, userController.submitAnswer);
userRouter.get('/progress/:id', authenticateToken, userController.getUserProgress);

module.exports = userRouter;
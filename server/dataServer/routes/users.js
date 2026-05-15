const express = require('express');
const userRouter = express.Router();

const userController = require('../controllers/userController');
const {authenticateToken} = require('../middleware/authMiddleware');

userRouter.post('/submit/:id', authenticateToken, userController.submitAnswer);
userRouter.get('/', authenticateToken, userController.getQuizzes);
userRouter.get('/:id/options', authenticateToken, userController.getQuizOptions);
userRouter.get('/progress/:id', authenticateToken, userController.getUserProgress);

module.exports = userRouter;
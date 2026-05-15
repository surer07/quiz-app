const express = require('express');
const adminRouter = express.Router();

const adminController = require('../controllers/adminController');
const {authenticateToken, isAdmin} = require('../middleware/authMiddleware');

adminRouter.post('/quizzes', authenticateToken, isAdmin, adminController.createQuiz);
adminRouter.get('/completions', authenticateToken, isAdmin, adminController.getUsersProgress);

module.exports = adminRouter;
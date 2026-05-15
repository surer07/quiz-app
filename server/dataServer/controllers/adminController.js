const pool = require('../db');

exports.createQuiz = async (req, res) => {
    try {
        const { problem, options } = req.body;

        // 1. Add RETURNING quiz_id here
        const newQuiz = await pool.query(
            'INSERT INTO quizzes (problem) VALUES($1) RETURNING quiz_id', 
            [problem]
        );
        
        // Now this will actually exist
        const quizId = newQuiz.rows[0].quiz_id;

        // 2. Insert options
        for (let i = 0; i < options.length; i++) {
            await pool.query(
                'INSERT INTO options (quiz_id, option_text, is_correct) VALUES($1, $2, $3)',
                [quizId, options[i].option_text, options[i].is_correct]
            );
        }

        res.status(201).json({ 
            message: "Quiz created successfully", 
            quiz_id: quizId 
        });
    } catch (error) {
        console.error("DETAILED ERROR:", error.message); // This will show in your terminal
        res.status(500).json({ error: error.message }); // Send actual error to debug
    }
};

exports.getUsersProgress = async (req, res) => {
    try {
        // 1. Check if pool exists
        if (!pool) {
            return res.status(500).json({ error: "Database pool not initialized" });
        }

        const usersProgress = await pool.query('SELECT * FROM user_progress');
        
        // 2. Success response
        return res.status(200).json(usersProgress.rows); 
        
    } catch (error) {
        // 3. This logs to your terminal
        console.error("DATABASE ERROR:", error.message);
        
        // 4. This sends the error to your browser as JSON
        // This stops the "Unexpected Character" crash
        return res.status(500).json({ 
            error: "Backend Error", 
            details: error.message 
        });
    }
}
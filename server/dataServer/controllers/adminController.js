const pool = require('../db');

exports.createQuiz = async (req, res) => {
    try {
        const {problem, options} = req.body;
        const newQuiz = await pool.query(
            'INSERT INTO quizzes (problem) VALUES($1)', 
            [problem]);
        const quizId = newQuiz.rows[0].quiz_id;
        for (let i = 0; i < options.length; i++) {
            const newOption = await pool.query('INSERT INTO options (quiz_id, option_text, is_correct) VALUES($1, $2, $3)',
                [quizId, options[i].option_text, options[i].is_correct]
            )
        }
        res.status(201).json({ 
            message: "Quiz created successfully", 
            quiz_id: quizId 
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

exports.getUsersProgress = async (req, res) => {
    try {
        const usersProgress = await pool.query('SELECT * FROM user_progress');
        res.json(usersProgress.rows); 
    } catch (error) {
        console.error(error.message);
    }
}
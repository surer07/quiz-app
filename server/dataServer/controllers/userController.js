const pool = require('../db');
const axios = require('axios');

exports.submitAnswer = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT is_correct, quiz_id FROM options WHERE option_id=$1', [id]);
        if (result.rows.length === 0) return res.status(404).json("Option not found");      
        const isCorrect = result.rows[0].is_correct;
        const statsUpdate = isCorrect 
            ? { xpChange: 10, hpChange: 0 } 
            : { xpChange: 0, hpChange: -20 };
        const authResponse = await axios.put('http://auth-server:5000/api/users/stats/update', 
            statsUpdate, 
            { headers: { Authorization: req.headers.authorization } }
        );
        res.json({
            correct: isCorrect,
            newStats: authResponse.data
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json("Server error during submission");
    }
}

exports.getQuizzes = async (req, res) => {
    try {
        const allQuizzes = await pool.query('SELECT * FROM quizzes');
        res.json(allQuizzes.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: error.message });
    }
}

exports.getQuizOptions = async (req, res) => {
    try {
        const { id } = req.params;
        const options = await pool.query(
            'SELECT option_id, option_text FROM options WHERE quiz_id=$1',
            [id]
        );
        res.json(options.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
}

exports.getUserProgress = async (req, res) => {
    try {
        const {id} = req.params;
        const progress = await pool.query('SELECT * FROM user_progress WHERE user_id=$1',
            [id]
        )
        res.json(progress.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
}
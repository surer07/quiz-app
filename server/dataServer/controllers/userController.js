const pool = require('../db');
const axios = require('axios');

exports.submitAnswer = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT is_correct, quiz_id FROM options WHERE option_id=$1', [Number(id)]);

        // 1. Check if the option actually exists in the DB
        if (result.rows.length === 0) {
            console.log(`Option ID ${id} not found in database.`);
            return res.status(404).json("Option not found");
        }

        // 2. Safe to access rows[0] now
        const isCorrect = result.rows[0].is_correct;
        const statsUpdate = isCorrect 
            ? { xpChange: 10, hpChange: 0 } 
            : { xpChange: 0, hpChange: -20 };

        // 3. This call to Port 4000 is likely where the 500/404 fails if the server is off
        const authResponse = await axios.put('http://localhost:4000/stats', 
            statsUpdate, 
            { headers: { Authorization: req.headers.authorization } }
        );

        res.json({
            correct: isCorrect,
            newStats: authResponse.data
        });
    } catch (error) {
        console.error(error); // This prints the real error to your Node terminal
        res.status(500).json(error.message);
    }
};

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
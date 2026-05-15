const Pool = require('pg').Pool;

const pool = new Pool({
    user: 'postgres',
    password: 'asdfa34Gs',
    host: 'localhost',
    port: '5432',
    database: 'quizgame'
});

module.exports = pool;
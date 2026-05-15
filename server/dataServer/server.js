require('dotenv').config();

const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');

const app = express()

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log("--- New Request ---");
    console.log("Method:", req.method);
    console.log("Path:", req.path);
    console.log("Full URL:", req.originalUrl);
    next();
});

app.use('/quizzes', userRoutes);
app.use('/', adminRoutes);

app.listen(process.env.PORT, () => {
    console.log('connected to db and listening on port ', process.env.PORT)
})

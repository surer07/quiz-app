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

app.use('/', userRoutes);
app.use('/', adminRoutes);

app.listen(process.env.PORT, () => {
    console.log('connected to db and listening on port ', process.env.PORT)
})

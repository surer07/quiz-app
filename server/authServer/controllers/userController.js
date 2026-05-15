const User = require('../models/userModel')
const RefreshToken = require('../models/refreshTokenModel');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');

const isProduction = process.env.NODE_ENV === 'production'

exports.getUsersStats = async (req, res) => {
    try {
        const users = await User.find({})
            .select('username hp experience')
            .sort({ experience: -1 });
        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No users found" });
        }
        res.json(users);
    } catch (error) {
        res.status(500).json({ 
            message: "Error fetching leaderboard data", 
            error: error.message 
        });
    }
};

exports.getUserStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select('hp experience');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({
            hp: user.hp,
            experience: user.experience
        });
    } catch (error) {
        res.status(500).json({ message: "Server error fetching stats" });
    }
};

exports.updateUserStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const { hpChange = 0, xpChange = 0 } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { 
                $inc: { 
                    hp: hpChange, 
                    experience: xpChange 
                } 
            },
            { new: true, runValidators: true }
        ).select('hp experience');
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        console.log("Updating Stats for User:", userId);
        console.log("Changes received:", req.body);
        console.log("Resulting User:", updatedUser);
        res.json({
            hp: updatedUser.hp,
            experience: updatedUser.experience
        });
    } catch (error) {
        res.status(500).json({ message: "Server error updating stats", error: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find({}); 
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.createUser = async (req, res) => {
    try {
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email is already registered.' });
        }
        //create hashed password
        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(req.body.password, salt)
        await User.create({username: req.body.username,
            email: req.body.email,
            role: req.body.role, 
            password: hashedPassword});
        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        console.error("DATABASE REGISTRATION ERROR:", error);
        res.status(400).json({ message: error.message });
    }
}

exports. getNewAccess = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken == null) return res.sendStatus(401);
    try {
        const savedToken = await RefreshToken.findOne({ token: refreshToken });
        if (!savedToken) return res.sendStatus(403);
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
            if (err) return res.sendStatus(403);
            const accessToken = generateAccessToken({ 
                name: user.username, 
                id: user._id, 
                role: user.role});
            res.json({ accessToken });
        });
    } catch (error) {
        res.sendStatus(500);
    }
}

exports.logoutUser = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        await RefreshToken.deleteOne({ token: refreshToken });
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ message: "Error during logout" });
    }
}

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email: email });
        if (user == null) {
            return res.status(400).json('Cannot find the user');
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const payload = { 
                name: user.username, 
                id: user._id, 
                role: user.role};
            const accessToken = generateAccessToken(payload);
            const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET);
            await RefreshToken.create({ 
                token: refreshToken, 
                userId: user._id 
            });
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: isProduction,
                sameSite: 'Lax',
                maxAge: 7 * 24 * 60 * 60 *1000
            })
            res.json({ accessToken, "role": user.role});
        } else {
            res.status(401).json('Invalid password');
        }
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
}

function generateAccessToken(user) {
    return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, {expiresIn: '30m'})
}
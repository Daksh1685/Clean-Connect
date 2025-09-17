const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// In-memory user storage for demonstration
const users = new Map();

// Helper function to find user by email
const findUserByEmail = (email) => {
    for (const [id, user] of users) {
        if (user.email === email) {
            return { ...user, id };
        }
    }
    return null;
};

// Login route
router.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = findUserByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Simple password check (in a real app, use proper password hashing)
        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id },
            'demo-secret-key',
            { expiresIn: '24h' }
        );

        // Set cookie if remember me is checked
        if (req.body.remember) {
            res.cookie('token', token, {
                httpOnly: true,
                secure: false, // Set to true in production with HTTPS
                maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
            });
        }

        res.json({
            token,
            user: {
                id: user.id,
                name: user.fullName,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Signup route
router.post('/signup', (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Check if user already exists
        if (findUserByEmail(email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create new user
        const userId = Date.now().toString();
        const user = {
            fullName,
            email,
            password, // In a real app, hash the password
            createdAt: new Date()
        };

        // Store user in memory
        users.set(userId, user);

        // Generate JWT token
        const token = jwt.sign(
            { userId },
            'demo-secret-key',
            { expiresIn: '24h' }
        );

        res.status(201).json({
            token,
            user: {
                id: userId,
                name: user.fullName,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Logout route
router.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
});

module.exports = router;
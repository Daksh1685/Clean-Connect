require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();
const port = process.env.PORT || 3000;

console.log('Running in development mode with in-memory storage');

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Import routes
const servicesRouter = require('./routes/services');
const bookingsRouter = require('./routes/bookings');
const authRouter = require('./routes/auth');

// API Routes
app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/auth', authRouter);

// Page Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/services.html'));
});

app.get('/booking', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/booking.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/contact.html'));
});

app.get('/auth/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/auth/login.html'));
});

app.get('/auth/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/auth/signup.html'));
});

// Handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    
    // TODO: Add email sending functionality
    // For now, just return a success response
    res.json({
        success: true,
        message: 'Thank you for your message. We will get back to you soon.'
    });
});

// Error handling middleware
app.use((req, res, next) => {
    res.status(404).sendFile(path.join(__dirname, '../public/404.html'));
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong! Please try again later.'
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
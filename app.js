// app.js

const express = require('express');
const path = require('path');
const app = express();

// Port define (Environment variable thakle ota nibe, na thakle 3000)
const PORT = process.env.PORT || 3000;

// Middleware (Form data ebong JSON data read korar jonno)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (CSS, Images, Client-side JS jodi thake, ta public folder-e rakhbe)
app.use(express.static(path.join(__dirname, 'public')));

// ----------- ROUTES -----------

// Home Route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to Software Final Project!</h1><p>Server is running smoothly.</p>');
});

// Sample API Route (Jodi database ba data lagbe)
app.get('/api/users', (req, res) => {
    const sampleUsers = [
        { id: 1, name: 'Rahat' },
        { id: 2, name: 'Sumi' }
    ];
    res.json(sampleUsers);
});

// 404 Route (Jodi vul kono URL-e jaoa hoy)
app.use((req, res) => {
    res.status(404).send('<h2>404 - Page Not Found!</h2>');
});

// ----------- START SERVER -----------
app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 Server running on: http://localhost:${PORT}`);
    console.log(`=============================================`);
});
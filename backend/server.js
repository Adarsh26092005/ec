require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');
const rateLimit = require('express-rate-limit');

const uploadRoute = require('./routes/upload');
const formatRoute = require('./routes/format');
const batchRoute = require('./routes/batch');
const historyRoute = require('./routes/history');
const chatRoute = require('./routes/chat');
const emailRoute = require('./routes/email');

const app = express();
const PORT = process.env.PORT || 3000;

fs.ensureDirSync(path.join(__dirname, '../temp/uploads'));
fs.ensureDirSync(path.join(__dirname, '../temp/outputs'));
fs.ensureDirSync(path.join(__dirname, '../temp/history'));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { error: 'Too many requests, please try again later.' }
});

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/', limiter);

app.use('/api/upload', uploadRoute);
app.use('/api/format', formatRoute);
app.use('/api/batch', batchRoute);
app.use('/api/history', historyRoute);
app.use('/api/chat', chatRoute);
app.use('/api/email', emailRoute);

app.get('/api/download/:filename', (req, res) => {
    const filePath = path.join(__dirname, '../temp/outputs', req.params.filename);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'File not found' });
    }
    res.download(filePath, req.params.filename, (err) => {
        if (!err) setTimeout(() => fs.remove(filePath).catch(() => { }), 10 * 60 * 1000);
    });
});

app.get('/api/download-zip/:filename', (req, res) => {
    const filePath = path.join(__dirname, '../temp/outputs', req.params.filename);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'File not found' });
    }
    res.download(filePath);
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        groqConfigured: !!process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here',
        timestamp: new Date().toISOString(),
        version: '2.0.0'
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀 ManuscriptAI v2 backend running at http://localhost:${PORT}`);
    console.log(`🤖 Groq AI: ${process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here' ? '✅ Connected' : '⚠️ Not configured'}\n`);
});
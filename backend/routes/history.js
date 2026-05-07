const express = require('express');
const path = require('path');
const fs = require('fs-extra');

const router = express.Router();
const HISTORY_FILE = path.join(__dirname, '../../temp/history/history.json');

router.get('/', async (req, res) => {
    try {
        const exists = await fs.pathExists(HISTORY_FILE);
        if (!exists) return res.json({ history: [] });
        const data = await fs.readJson(HISTORY_FILE);
        res.json({ history: data.reverse().slice(0, 50) });
    } catch (err) {
        res.json({ history: [] });
    }
});

router.delete('/', async (req, res) => {
    try {
        await fs.writeJson(HISTORY_FILE, []);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Could not clear history' });
    }
});

module.exports = router;
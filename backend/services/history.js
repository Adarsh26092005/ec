const path = require('path');
const fs = require('fs-extra');

const HISTORY_FILE = path.join(__dirname, '../../temp/history/history.json');

async function saveHistory(entry) {
    try {
        await fs.ensureDir(path.dirname(HISTORY_FILE));
        const exists = await fs.pathExists(HISTORY_FILE);
        const history = exists ? await fs.readJson(HISTORY_FILE) : [];
        history.push(entry);
        // Keep only last 100 entries
        if (history.length > 100) history.splice(0, history.length - 100);
        await fs.writeJson(HISTORY_FILE, history, { spaces: 2 });
    } catch (err) {
        console.warn('Could not save history:', err.message);
    }
}

module.exports = saveHistory;
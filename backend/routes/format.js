const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');

const parseDocx = require('../services/parser');
const classifyWithAI = require('../services/classifier');
const applyTemplate = require('../services/templateEngine');
const generateDocx = require('../services/generator');
const saveHistory = require('../services/history');

const router = express.Router();

router.post('/', async (req, res) => {
    const { fileId, originalName, template, options } = req.body;

    if (!fileId || !template) {
        return res.status(400).json({ error: 'fileId and template are required' });
    }

    const uploadPath = path.join(__dirname, '../../temp/uploads', fileId);
    if (!fs.existsSync(uploadPath)) {
        return res.status(404).json({ error: 'File not found. Please upload again.' });
    }

    try {
        const parsed = await parseDocx(uploadPath);
        const classified = await classifyWithAI(parsed);
        const formatted = applyTemplate(classified, template, options || {});

        const outputFilename = `formatted_${uuidv4()}.docx`;
        const outputPath = path.join(__dirname, '../../temp/outputs', outputFilename);
        const stats = await generateDocx(formatted, outputPath, template);

        fs.remove(uploadPath).catch(() => { });

        await saveHistory({
            originalName: originalName || fileId,
            outputFilename,
            template,
            stats,
            timestamp: new Date().toISOString()
        });

        res.json({
            success: true,
            downloadFile: outputFilename,
            stats: {
                elementsDetected: classified.elements.length,
                templateApplied: template,
                changesApplied: stats.changes,
                sections: stats.sections,
                tables: stats.tables,
                references: stats.references
            }
        });

    } catch (err) {
        console.error('Format error:', err);
        fs.remove(uploadPath).catch(() => { });
        res.status(500).json({ error: err.message || 'Processing failed.' });
    }
});

module.exports = router;
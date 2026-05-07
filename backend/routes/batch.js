const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const archiver = require('archiver');

const parseDocx = require('../services/parser');
const classifyWithAI = require('../services/classifier');
const applyTemplate = require('../services/templateEngine');
const generateDocx = require('../services/generator');
const saveHistory = require('../services/history');

const router = express.Router();

router.post('/', async (req, res) => {
    console.log('Batch route hit, files received:', req.body.files?.length);
    const { files, template, options } = req.body;

    if (!files || files.length === 0) {
        return res.status(400).json({ error: 'No files provided' });
    }

    const results = [];
    const errors = [];

    for (const file of files) {
        const { fileId, originalName } = file;
        const uploadPath = path.join(__dirname, '../../temp/uploads', fileId);

        if (!fs.existsSync(uploadPath)) {
            errors.push({ fileId, originalName, error: 'File not found' });
            continue;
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
                originalName,
                outputFilename,
                template,
                stats,
                timestamp: new Date().toISOString()
            });

            results.push({
                originalName,
                outputFilename,
                success: true,
                stats: {
                    elementsDetected: classified.elements.length,
                    changesApplied: stats.changes,
                    sections: stats.sections,
                    tables: stats.tables,
                    references: stats.references
                }
            });

        } catch (err) {
            errors.push({ fileId, originalName, error: err.message });
            fs.remove(uploadPath).catch(() => { });
        }
    }

    // If multiple files, create a ZIP
    let zipFilename = null;
    if (results.length > 1) {
        zipFilename = `batch_${uuidv4()}.zip`;
        const zipPath = path.join(__dirname, '../../temp/outputs', zipFilename);

        await new Promise((resolve, reject) => {
            const output = fs.createWriteStream(zipPath);
            const archive = archiver('zip', { zlib: { level: 9 } });

            output.on('close', resolve);
            archive.on('error', reject);
            archive.pipe(output);

            results.forEach(r => {
                const filePath = path.join(__dirname, '../../temp/outputs', r.outputFilename);
                if (fs.existsSync(filePath)) {
                    archive.file(filePath, { name: `formatted_${r.originalName}` });
                }
            });

            archive.finalize();
        });
    }

    res.json({
        success: true,
        total: files.length,
        processed: results.length,
        failed: errors.length,
        results,
        errors,
        zipFile: zipFilename
    });
});

module.exports = router;
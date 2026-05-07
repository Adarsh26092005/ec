const express = require('express');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../temp/uploads'));
    },
    filename: (req, file, cb) => {
        cb(null, `${uuidv4()}-${file.originalname}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.originalname.endsWith('.docx')) {
        cb(null, true);
    } else {
        cb(new Error('Only .docx files accepted'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 50 * 1024 * 1024 }
});

// Single file upload
router.post('/single', upload.single('manuscript'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    res.json({
        success: true,
        fileId: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size
    });
});

// Multiple files upload
router.post('/multiple', upload.array('manuscripts', 10), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
    }
    res.json({
        success: true,
        files: req.files.map(f => ({
            fileId: f.filename,
            originalName: f.originalname,
            size: f.size
        }))
    });
});

module.exports = router;
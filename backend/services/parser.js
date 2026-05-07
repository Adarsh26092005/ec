const mammoth = require('mammoth');
const fs = require('fs');

async function parseDocx(filePath) {
    const buffer = fs.readFileSync(filePath);
    const result = await mammoth.extractRawText({ buffer });
    const fullText = result.value;

    const rawParagraphs = fullText
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

    const elements = rawParagraphs.map((raw, index) => ({
        index,
        raw,
        hint: getHint(raw, index, rawParagraphs)
    }));

    return { elements, totalParagraphs: rawParagraphs.length };
}

function getHint(text, index, all) {
    const words = text.split(/\s+/).length;

    if (index === 0 && words <= 15) return 'title';
    if (/@/.test(text) && words <= 5) return 'email';
    if (/^abstract[:\-–—]?$/i.test(text)) return 'abstract_label';
    if (/^abstract[:\-–—]/i.test(text)) return 'abstract';
    if (/^(index terms|keywords)[:\-–—]/i.test(text)) return 'keywords';
    if (/^((\d+\.)+\d*|[IVX]+\.)\s+\w/i.test(text) && words <= 12) return 'heading1';
    if (/^(introduction|related work|methodology|proposed|experiments?|results?|conclusion|references?|acknowledgements?)/i.test(text) && words <= 8) return 'heading1';
    if (/^\[\d+\]/.test(text)) return 'reference';
    if ((text.match(/\|/g) || []).length >= 2) return 'table_row';
    if (/^(fig(ure)?\.?\s*\d|table\s*\d)/i.test(text)) return 'caption';
    if (index <= 6 && words <= 8) return 'author';

    return 'body';
}

module.exports = parseDocx;
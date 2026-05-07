const templates = require('../templates');

function applyTemplate(classified, templateName, options) {
    const template = templates[templateName] || templates['ieee'];
    const { elements } = classified;
    const stats = { changes: 0, sections: 0, tables: 0, references: 0 };

    const grouped = groupTableRows(elements);
    const sections = grouped
        .map((el, idx) => formatElement(el, template, idx, grouped, stats))
        .filter(Boolean);

    return { template, templateName, options, sections, stats };
}

function groupTableRows(elements) {
    const result = [];
    let i = 0;
    while (i < elements.length) {
        const el = elements[i];
        if (el.type === 'table_header' || el.type === 'table_row') {
            const rows = [];
            while (i < elements.length && (elements[i].type === 'table_header' || elements[i].type === 'table_row')) {
                rows.push(elements[i]);
                i++;
            }
            result.push({ type: 'table', rows, index: el.index });
        } else {
            result.push(el);
            i++;
        }
    }
    return result;
}

function formatElement(el, template, idx, all, stats) {
    stats.changes++;

    switch (el.type) {
        case 'title':
            return { kind: 'title', text: toTitleCase(el.raw), style: template.styles.title };

        case 'author':
            return { kind: 'author', text: toTitleCase(el.raw), style: template.styles.author };

        case 'affiliation':
            return { kind: 'affiliation', text: el.raw, style: template.styles.affiliation };

        case 'email':
            return { kind: 'email', text: el.raw.toLowerCase(), style: template.styles.email };

        case 'abstract_label':
            return null;

        case 'abstract':
            return {
                kind: 'abstract',
                text: el.raw,
                label: template.abstractLabel,
                style: template.styles.abstract
            };

        case 'keywords':
            return {
                kind: 'keywords',
                text: el.raw.replace(/^(index terms|keywords)[:\-–—]\s*/i, ''),
                style: template.styles.keywords
            };

        case 'heading1': {
            stats.sections++;
            const num = countPrior(idx, all, 'heading1') + 1;
            const label = template.headingStyle === 'roman' ? toRoman(num) + '.' : num + '.';
            const text = stripNumbering(el.raw);
            return {
                kind: 'heading1',
                text: template.heading1Case === 'upper'
                    ? `${label} ${text.toUpperCase()}`
                    : `${label} ${toTitleCase(text)}`,
                style: template.styles.heading1
            };
        }

        case 'heading2': {
            const num = countPrior(idx, all, 'heading2') + 1;
            const letter = String.fromCharCode(64 + num);
            return {
                kind: 'heading2',
                text: `${letter}. ${toTitleCase(stripNumbering(el.raw))}`,
                style: template.styles.heading2
            };
        }

        case 'heading3':
            return { kind: 'heading3', text: el.raw, style: template.styles.heading3 };

        case 'body':
            return { kind: 'body', text: el.raw, style: template.styles.body };

        case 'equation':
            return { kind: 'equation', text: el.raw, style: template.styles.equation };

        case 'table':
            stats.tables++;
            return {
                kind: 'table',
                rows: el.rows.map(r => parseRow(r.raw)),
                style: template.styles.table
            };

        case 'caption':
            return { kind: 'caption', text: el.raw, style: template.styles.caption };

        case 'reference':
            stats.references++;
            return { kind: 'reference', text: el.raw, style: template.styles.reference };

        case 'acknowledgement':
            return { kind: 'acknowledgement', text: el.raw, style: template.styles.body };

        default:
            return { kind: 'body', text: el.raw, style: template.styles.body };
    }
}

function toTitleCase(str) {
    return str.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

function stripNumbering(str) {
    return str.replace(/^((\d+\.)+\d*|[IVX]+\.)\s+/i, '').trim();
}

function countPrior(idx, all, type) {
    return all.slice(0, idx).filter(e => e.type === type).length;
}

function parseRow(raw) {
    if (raw.includes('|')) return raw.split('|').map(c => c.trim()).filter(Boolean);
    return raw.split(/\t+|\s{3,}/).map(c => c.trim()).filter(Boolean);
}

function toRoman(n) {
    const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
    let result = '';
    for (let i = 0; i < vals.length; i++) {
        while (n >= vals[i]) { result += syms[i]; n -= vals[i]; }
    }
    return result;
}

module.exports = applyTemplate;
const {
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
    Header, Footer, AlignmentType, BorderStyle, WidthType, ShadingType,
    PageNumber, VerticalAlign
} = require('docx');
const fs = require('fs');

async function generateDocx(formatted, outputPath, templateName) {
    const { template, sections } = formatted;
    const children = [];

    for (const section of sections) {
        const el = buildElement(section, template);
        if (Array.isArray(el)) children.push(...el);
        else if (el) children.push(el);
    }

    const doc = new Document({
        sections: [{
            properties: {
                page: {
                    size: { width: 12240, height: 15840 },
                    margin: { top: 1080, right: 864, bottom: 1080, left: 864 }
                }
            },
            headers: {
                default: new Header({
                    children: [new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [new TextRun({
                            text: template.name + ' — Formatted by ManuscriptAI',
                            font: template.font,
                            size: 16,
                            italics: true,
                            color: '888888'
                        })]
                    })]
                })
            },
            footers: {
                default: new Footer({
                    children: [new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [
                            new TextRun({ text: 'Page ', font: template.font, size: 16, color: '888888' }),
                            new TextRun({ children: [PageNumber.CURRENT], font: template.font, size: 16 })
                        ]
                    })]
                })
            },
            children
        }]
    });

    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(outputPath, buffer);
    return formatted.stats;
}

function buildElement(section, template) {
    const s = section.style || {};
    const align = getAlign(s.align);

    switch (section.kind) {
        case 'title':
            return new Paragraph({
                alignment: align,
                spacing: { before: 120, after: s.spaceAfter || 120 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 28,
                    bold: true,
                    color: '1A1A2E'
                })]
            });

        case 'author':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 40 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 20,
                    bold: true
                })]
            });

        case 'affiliation':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 40 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 18,
                    italics: true,
                    color: '555577'
                })]
            });

        case 'email':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 120 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 18,
                    color: '1A56DB'
                })]
            });

        case 'abstract':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 80 },
                indent: { left: s.indentLeft || 0, right: s.indentRight || 0 },
                children: [
                    new TextRun({
                        text: template.abstractLabel + ' ',
                        font: s.font || template.font,
                        size: s.size || 19,
                        bold: true,
                        italics: true
                    }),
                    new TextRun({
                        text: section.text,
                        font: s.font || template.font,
                        size: s.size || 19
                    })
                ]
            });

        case 'keywords':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 160 },
                indent: { left: s.indentLeft || 0 },
                children: [
                    new TextRun({
                        text: template.keywordsLabel + '— ',
                        font: s.font || template.font,
                        size: s.size || 19,
                        bold: true,
                        italics: true
                    }),
                    new TextRun({
                        text: section.text,
                        font: s.font || template.font,
                        size: s.size || 19,
                        italics: true
                    })
                ]
            });

        case 'heading1':
            return new Paragraph({
                alignment: align,
                spacing: { before: s.spaceBefore || 200, after: s.spaceAfter || 100 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 22,
                    bold: true
                })]
            });

        case 'heading2':
            return new Paragraph({
                alignment: align,
                spacing: { before: s.spaceBefore || 160, after: s.spaceAfter || 80 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 20,
                    bold: true,
                    italics: true
                })]
            });

        case 'heading3':
            return new Paragraph({
                alignment: align,
                spacing: { before: s.spaceBefore || 120, after: s.spaceAfter || 60 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 20,
                    italics: true
                })]
            });

        case 'body':
        case 'acknowledgement':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 80, line: s.lineSpacing || 240 },
                indent: { firstLine: s.firstLine || 0 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 20
                })]
            });

        case 'equation':
            return new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: s.spaceAfter || 80 },
                children: [new TextRun({
                    text: section.text,
                    font: 'Courier New',
                    size: s.size || 20,
                    italics: true
                })]
            });

        case 'caption':
            return new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 60, after: s.spaceAfter || 80 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 18,
                    bold: true
                })]
            });

        case 'reference':
            return new Paragraph({
                alignment: align,
                spacing: { after: s.spaceAfter || 60 },
                indent: { left: s.indentLeft || 360, hanging: s.hanging || 360 },
                children: [new TextRun({
                    text: section.text,
                    font: s.font || template.font,
                    size: s.size || 18
                })]
            });

        case 'table':
            return buildTable(section, template);

        default:
            return null;
    }
}

function buildTable(section, template) {
    const rows = section.rows;
    if (!rows || rows.length === 0) return null;

    const colCount = Math.max(...rows.map(r => r.length));
    const colWidth = Math.floor(9360 / colCount);
    const border = { style: BorderStyle.SINGLE, size: 4, color: '2E4057' };
    const borders = { top: border, bottom: border, left: border, right: border };

    const tableRows = rows.map((row, rowIdx) => {
        const isHeader = rowIdx === 0;
        const cells = [];

        for (let i = 0; i < colCount; i++) {
            cells.push(new TableCell({
                borders,
                shading: isHeader
                    ? { fill: '2E4057', type: ShadingType.CLEAR }
                    : { fill: rowIdx % 2 === 0 ? 'F4F6F8' : 'FFFFFF', type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                verticalAlign: VerticalAlign.CENTER,
                width: { size: colWidth, type: WidthType.DXA },
                children: [new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({
                        text: row[i] || '',
                        font: template.font,
                        size: 18,
                        bold: isHeader,
                        color: isHeader ? 'FFFFFF' : '1A1A2E'
                    })]
                })]
            }));
        }

        return new TableRow({ children: cells, tableHeader: isHeader });
    });

    return new Table({
        width: { size: 9360, type: WidthType.DXA },
        rows: tableRows
    });
}

function getAlign(align) {
    switch (align) {
        case 'center': return AlignmentType.CENTER;
        case 'right': return AlignmentType.RIGHT;
        case 'both': return AlignmentType.JUSTIFIED;
        default: return AlignmentType.LEFT;
    }
}

module.exports = generateDocx;
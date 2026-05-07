const templates = {

    ieee: {
        name: 'IEEE Conference',
        font: 'Times New Roman',
        headingStyle: 'roman',
        heading1Case: 'upper',
        abstractLabel: 'Abstract—',
        keywordsLabel: 'Index Terms',
        citationStyle: 'ieee',
        styles: {
            title: { font: 'Times New Roman', size: 28, bold: true, align: 'center', spaceAfter: 120 },
            author: { font: 'Times New Roman', size: 20, bold: true, align: 'center', spaceAfter: 40 },
            affiliation: { font: 'Times New Roman', size: 18, italics: true, align: 'center', spaceAfter: 40 },
            email: { font: 'Times New Roman', size: 18, align: 'center', spaceAfter: 120 },
            abstract: { font: 'Times New Roman', size: 19, align: 'both', spaceAfter: 80, indentLeft: 432, indentRight: 432 },
            keywords: { font: 'Times New Roman', size: 19, italics: true, align: 'both', spaceAfter: 160, indentLeft: 432 },
            heading1: { font: 'Times New Roman', size: 22, bold: true, align: 'center', spaceBefore: 200, spaceAfter: 100 },
            heading2: { font: 'Times New Roman', size: 20, bold: true, italics: true, align: 'left', spaceBefore: 160, spaceAfter: 80 },
            heading3: { font: 'Times New Roman', size: 20, italics: true, align: 'left', spaceBefore: 120, spaceAfter: 60 },
            body: { font: 'Times New Roman', size: 20, align: 'both', spaceAfter: 80 },
            equation: { font: 'Courier New', size: 20, align: 'center', spaceAfter: 80 },
            caption: { font: 'Times New Roman', size: 18, align: 'center', spaceAfter: 80 },
            reference: { font: 'Times New Roman', size: 18, align: 'both', spaceAfter: 60, indentLeft: 360, hanging: 360 },
            table: { font: 'Times New Roman', size: 18 }
        }
    },

    apa: {
        name: 'APA 7th Edition',
        font: 'Times New Roman',
        headingStyle: 'decimal',
        heading1Case: 'title',
        abstractLabel: 'Abstract',
        keywordsLabel: 'Keywords',
        citationStyle: 'apa',
        styles: {
            title: { font: 'Times New Roman', size: 28, bold: true, align: 'center', spaceAfter: 240 },
            author: { font: 'Times New Roman', size: 24, align: 'center', spaceAfter: 80 },
            affiliation: { font: 'Times New Roman', size: 24, align: 'center', spaceAfter: 80 },
            email: { font: 'Times New Roman', size: 24, align: 'center', spaceAfter: 240 },
            abstract: { font: 'Times New Roman', size: 24, align: 'both', spaceAfter: 240, indentLeft: 720, lineSpacing: 480 },
            keywords: { font: 'Times New Roman', size: 24, italics: true, align: 'left', spaceAfter: 240, indentLeft: 720 },
            heading1: { font: 'Times New Roman', size: 24, bold: true, align: 'center', spaceBefore: 480, spaceAfter: 0 },
            heading2: { font: 'Times New Roman', size: 24, bold: true, italics: true, align: 'left', spaceBefore: 480, spaceAfter: 0 },
            heading3: { font: 'Times New Roman', size: 24, bold: true, align: 'left', spaceBefore: 240, spaceAfter: 0, indentLeft: 720 },
            body: { font: 'Times New Roman', size: 24, align: 'both', spaceAfter: 0, lineSpacing: 480, firstLine: 720 },
            equation: { font: 'Courier New', size: 24, align: 'center', spaceAfter: 240 },
            caption: { font: 'Times New Roman', size: 24, italics: true, align: 'left', spaceAfter: 120 },
            reference: { font: 'Times New Roman', size: 24, align: 'both', spaceAfter: 0, indentLeft: 720, hanging: 720, lineSpacing: 480 },
            table: { font: 'Times New Roman', size: 24 }
        }
    },

    springer: {
        name: 'Springer LNCS',
        font: 'Times New Roman',
        headingStyle: 'decimal',
        heading1Case: 'title',
        abstractLabel: 'Abstract.',
        keywordsLabel: 'Keywords',
        citationStyle: 'springer',
        styles: {
            title: { font: 'Times New Roman', size: 28, bold: true, align: 'left', spaceAfter: 120 },
            author: { font: 'Times New Roman', size: 22, align: 'left', spaceAfter: 60 },
            affiliation: { font: 'Times New Roman', size: 18, italics: true, align: 'left', spaceAfter: 60 },
            email: { font: 'Times New Roman', size: 18, align: 'left', spaceAfter: 120 },
            abstract: { font: 'Times New Roman', size: 20, align: 'both', spaceAfter: 80, indentLeft: 720, indentRight: 720 },
            keywords: { font: 'Times New Roman', size: 20, align: 'left', spaceAfter: 160 },
            heading1: { font: 'Times New Roman', size: 24, bold: true, align: 'left', spaceBefore: 280, spaceAfter: 120 },
            heading2: { font: 'Times New Roman', size: 22, bold: true, align: 'left', spaceBefore: 200, spaceAfter: 80 },
            heading3: { font: 'Times New Roman', size: 20, bold: true, align: 'left', spaceBefore: 160, spaceAfter: 60 },
            body: { font: 'Times New Roman', size: 20, align: 'both', spaceAfter: 80 },
            equation: { font: 'Courier New', size: 20, align: 'center', spaceAfter: 80 },
            caption: { font: 'Times New Roman', size: 18, bold: true, align: 'left', spaceAfter: 60 },
            reference: { font: 'Times New Roman', size: 18, align: 'both', spaceAfter: 60, indentLeft: 360, hanging: 360 },
            table: { font: 'Times New Roman', size: 18 }
        }
    },

    elsevier: {
        name: 'Elsevier Article',
        font: 'Times New Roman',
        headingStyle: 'decimal',
        heading1Case: 'title',
        abstractLabel: 'Abstract',
        keywordsLabel: 'Keywords',
        citationStyle: 'apa',
        styles: {
            title: { font: 'Times New Roman', size: 30, bold: true, align: 'left', spaceAfter: 160 },
            author: { font: 'Times New Roman', size: 22, align: 'left', spaceAfter: 60 },
            affiliation: { font: 'Times New Roman', size: 18, italics: true, align: 'left', spaceAfter: 60 },
            email: { font: 'Times New Roman', size: 18, align: 'left', spaceAfter: 160 },
            abstract: { font: 'Times New Roman', size: 20, align: 'both', spaceAfter: 80, indentLeft: 360 },
            keywords: { font: 'Times New Roman', size: 20, align: 'left', spaceAfter: 160 },
            heading1: { font: 'Times New Roman', size: 24, bold: true, align: 'left', spaceBefore: 280, spaceAfter: 120 },
            heading2: { font: 'Times New Roman', size: 22, bold: true, align: 'left', spaceBefore: 200, spaceAfter: 80 },
            heading3: { font: 'Times New Roman', size: 20, italics: true, align: 'left', spaceBefore: 160, spaceAfter: 60 },
            body: { font: 'Times New Roman', size: 20, align: 'both', spaceAfter: 80 },
            equation: { font: 'Courier New', size: 20, align: 'center', spaceAfter: 80 },
            caption: { font: 'Times New Roman', size: 18, italics: true, align: 'left', spaceAfter: 60 },
            reference: { font: 'Times New Roman', size: 18, align: 'both', spaceAfter: 60, indentLeft: 360, hanging: 360 },
            table: { font: 'Times New Roman', size: 18 }
        }
    }

};

module.exports = templates;
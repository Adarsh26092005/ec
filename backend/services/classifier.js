const Groq = require('groq-sdk');

let groq = null;
if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

async function classifyWithAI(parsed) {
    if (!groq) {
        console.log('  → Using rule-based classifier');
        return classifyWithRules(parsed);
    }

    const BATCH = 40;
    const allElements = [...parsed.elements];
    const classified = [];

    for (let i = 0; i < allElements.length; i += BATCH) {
        const batch = allElements.slice(i, i + BATCH);
        const result = await classifyBatch(batch, i, allElements.length);
        classified.push(...result);
    }

    return { ...parsed, elements: classified };
}

async function classifyBatch(elements, offset, total) {
    const numbered = elements.map((el, i) =>
        `[${offset + i}] (hint:${el.hint}) ${el.raw}`
    ).join('\n');

    const systemPrompt = `You are an expert academic manuscript parser. Classify each paragraph into one type.

TYPES: title, author, affiliation, email, abstract, abstract_label, keywords, heading1, heading2, heading3, body, equation, table_header, table_row, caption, reference, acknowledgement

RULES:
- First short line = title
- Short lines after title = author or affiliation
- Lines starting with [1] or numbers near end = reference
- Return ONLY a JSON array, no explanation`;

    const userPrompt = `Classify these ${elements.length} elements:

${numbered}

Return JSON array of exactly ${elements.length} objects:
[{"index": 0, "type": "title", "confidence": 0.95}, ...]`;

    try {
        const completion = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.1,
            max_tokens: 2000
        });

        let content = completion.choices[0].message.content.trim();
        const match = content.match(/\[[\s\S]*\]/);
        if (!match) throw new Error('No JSON array in response');
        const parsed = JSON.parse(match[0]);

        return elements.map((el, i) => {
            const result = parsed.find(r => r.index === offset + i) || parsed[i];
            return {
                ...el,
                type: result?.type || el.hint,
                confidence: result?.confidence || 0.5,
                classifiedBy: 'ai'
            };
        });

    } catch (err) {
        console.warn('  → AI failed, using rules:', err.message);
        return elements.map(el => ({
            ...el,
            type: el.hint,
            confidence: 0.6,
            classifiedBy: 'rules'
        }));
    }
}

function classifyWithRules(parsed) {
    const elements = parsed.elements.map(el => ({
        ...el,
        type: el.hint,
        confidence: 0.7,
        classifiedBy: 'rules'
    }));

    let inAbstract = false;
    for (let i = 0; i < elements.length; i++) {
        if (elements[i].type === 'abstract_label') {
            inAbstract = true;
            continue;
        }
        if (inAbstract && elements[i].type === 'body') {
            elements[i].type = 'abstract';
        }
        if (inAbstract && elements[i].type === 'heading1') {
            inAbstract = false;
        }
    }

    return { ...parsed, elements };
}

module.exports = classifyWithAI;
const express = require('express');
const Groq = require('groq-sdk');

const router = express.Router();

let groq = null;
if (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== 'your_groq_api_key_here') {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

router.post('/', async (req, res) => {
    const { messages, systemPrompt } = req.body;

    if (!groq) {
        return res.json({
            reply: 'AI is not configured. Please add your GROQ_API_KEY to the .env file.'
        });
    }

    try {
        const completion = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            messages: [
                { role: 'system', content: systemPrompt || 'You are a helpful assistant.' },
                ...messages.slice(-6)
            ],
            temperature: 0.7,
            max_tokens: 500
        });

        res.json({ reply: completion.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ reply: 'Sorry, something went wrong. Please try again.' });
    }
});

module.exports = router;
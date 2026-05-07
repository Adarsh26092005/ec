import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import axios from 'axios';

const SUGGESTIONS = [
    'What is IEEE format?',
    'Difference between APA and IEEE?',
    'How to format references?',
    'What is an abstract?',
    'How does batch processing work?',
];

const SYSTEM_PROMPT = `You are ManuscriptAI Assistant, an expert in academic manuscript formatting. 
You help researchers and authors format their papers for IEEE, APA, Springer, and Elsevier journals.
Keep answers short, clear and helpful. Use bullet points when listing things.
Always be encouraging and professional.`;

export default function AIChat({ dark }) {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: '👋 Hi! I am ManuscriptAI Assistant. Ask me anything about academic formatting, templates, or how to use this tool!'
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async (text) => {
        const userMsg = text || input.trim();
        if (!userMsg) return;

        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setLoading(true);

        try {
            const res = await axios.post('/api/chat', {
                messages: [...messages, { role: 'user', content: userMsg }],
                systemPrompt: SYSTEM_PROMPT
            });
            setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
        } catch {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: '❌ Sorry, I could not connect right now. Please check your API key and try again.'
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* FLOATING BUTTON */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-xl shadow-indigo-300 dark:shadow-indigo-900 flex items-center justify-center transition-all"
            >
                <MessageCircle className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
            </motion.button>

            {/* CHAT WINDOW */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden"
                        style={{ height: '480px' }}
                    >
                        {/* HEADER */}
                        <div className="bg-indigo-600 px-4 py-3 flex items-center gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                                <p className="text-white font-bold text-sm">ManuscriptAI Assistant</p>
                                <p className="text-indigo-200 text-xs">Powered by Groq AI · Always online</p>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-white/70 hover:text-white transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* MESSAGES */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user'
                                            ? 'bg-indigo-600'
                                            : 'bg-slate-100 dark:bg-slate-700'
                                        }`}>
                                        {msg.role === 'user'
                                            ? <User className="w-3.5 h-3.5 text-white" />
                                            : <Bot className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                                        }
                                    </div>
                                    <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${msg.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-sm'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-sm'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}

                            {loading && (
                                <div className="flex gap-2">
                                    <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                                        <Bot className="w-3.5 h-3.5 text-indigo-600" />
                                    </div>
                                    <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                                        <div className="flex gap-1">
                                            {[0, 1, 2].map(i => (
                                                <motion.div
                                                    key={i}
                                                    className="w-1.5 h-1.5 bg-indigo-400 rounded-full"
                                                    animate={{ y: [0, -4, 0] }}
                                                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={bottomRef} />
                        </div>

                        {/* SUGGESTIONS */}
                        {messages.length <= 1 && (
                            <div className="px-4 pb-2 flex gap-1.5 flex-wrap">
                                {SUGGESTIONS.map((s, i) => (
                                    <button
                                        key={i}
                                        onClick={() => sendMessage(s)}
                                        className="text-xs bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800 px-2.5 py-1 rounded-full hover:bg-indigo-100 transition"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* INPUT */}
                        <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                                placeholder="Ask about formatting..."
                                className="flex-1 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-700 dark:text-slate-300 outline-none focus:border-indigo-400 transition placeholder-slate-400"
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={!input.trim() || loading}
                                className="w-9 h-9 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-200 dark:disabled:bg-slate-700 text-white rounded-xl flex items-center justify-center transition flex-shrink-0"
                            >
                                <Send className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
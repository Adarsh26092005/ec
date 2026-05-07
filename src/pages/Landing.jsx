import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Layers, Clock, ArrowRight, Sparkles, FileCheck, Brain } from 'lucide-react';
import ParticlesBg from '../components/ParticlesBg';
import TypingHero from '../components/TypingHero';

const FEATURES = [
    {
        icon: <Brain className="w-6 h-6" />,
        title: 'AI-Powered Classification',
        desc: 'Groq Llama 3.3 70B detects titles, authors, abstracts, headings, tables and references automatically.',
        color: 'from-violet-500 to-purple-600'
    },
    {
        icon: <Layers className="w-6 h-6" />,
        title: 'Batch Processing',
        desc: 'Format up to 10 manuscripts simultaneously and download everything as a single ZIP file.',
        color: 'from-blue-500 to-cyan-600'
    },
    {
        icon: <Clock className="w-6 h-6" />,
        title: 'Formatting History',
        desc: 'Every formatted manuscript is saved. Re-download any previous output anytime.',
        color: 'from-orange-500 to-amber-600'
    },
    {
        icon: <FileCheck className="w-6 h-6" />,
        title: 'Multiple Templates',
        desc: 'IEEE, APA 7th, Springer LNCS and Elsevier with correct fonts, spacing and citation styles.',
        color: 'from-emerald-500 to-teal-600'
    },
];

const STEPS = [
    { num: '01', title: 'Upload', desc: 'Drop your raw unformatted .docx manuscript', icon: '📄' },
    { num: '02', title: 'Choose', desc: 'Select your target journal or conference template', icon: '📋' },
    { num: '03', title: 'Format', desc: 'AI classifies and formats every element automatically', icon: '🤖' },
    { num: '04', title: 'Download', desc: 'Get your publication-ready DOCX in seconds', icon: '⬇️' },
];

const BEFORE = [
    'deep learning for edge computing in iot',
    'john doe, jane smith',
    'abstract: this paper presents...',
    '1. introduction',
    'the rapid growth of iot...',
    '[1] han et al 2015 nips',
];

const AFTER = [
    'Deep Learning For Edge Computing In Iot',
    'John Doe, Jane Smith',
    'Abstract— This paper presents...',
    'I. INTRODUCTION',
    'The rapid growth of IoT...',
    '[1] S. Han et al., NeurIPS, 2015.',
];

const TEMPLATES = [
    { name: 'IEEE', color: 'bg-blue-500', desc: 'Conference' },
    { name: 'APA', color: 'bg-purple-500', desc: '7th Edition' },
    { name: 'Springer', color: 'bg-orange-500', desc: 'LNCS' },
    { name: 'Elsevier', color: 'bg-red-500', desc: 'Article' },
];

const STATS = [
    { val: '< 30s', label: 'Per manuscript' },
    { val: '4+', label: 'Templates' },
    { val: '98%', label: 'Accuracy' },
    { val: '10x', label: 'Faster than manual' },
];

export default function Landing({ dark }) {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col">

            {/* ── HERO ── */}
            <section className="relative overflow-hidden bg-slate-900 text-white py-24 px-6 text-center">
                <ParticlesBg dark={dark} />
                <div
                    className="absolute inset-0 opacity-5 z-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '32px 32px'
                    }}
                />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/20 rounded-full blur-3xl z-0" />

                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 max-w-4xl mx-auto"
                >

                    <h1 className="text-5xl sm:text-7xl font-black mb-4 leading-none tracking-tight">
                        <span className="text-white">Raw DOCX</span>
                        <span className="block mt-2 min-h-[1.2em]">
                            <TypingHero />
                        </span>
                    </h1>

                    <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                        ManuscriptAI format academic manuscripts into IEEE, APA, Springer and Elsevier templates in{' '}
                        <span className="text-cyan-400 font-bold">seconds</span>.
                    </p>

                    <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
                        {TEMPLATES.map(t => (
                            <span
                                key={t.name}
                                className="flex items-center gap-1.5 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-sm backdrop-blur-sm"
                            >
                                <span className={`w-2 h-2 rounded-full ${t.color}`} />
                                <span className="text-white font-semibold">{t.name}</span>
                                <span className="text-slate-400 text-xs">{t.desc}</span>
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/format')}
                            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-2xl transition text-lg shadow-lg shadow-indigo-500/30"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/batch')}
                            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl transition text-lg backdrop-blur-sm"
                        >
                            <Layers className="w-5 h-5" />
                            Batch Format
                        </motion.button>
                    </div>
                </motion.div>
            </section>

            {/* ── STATS ── */}
            <section className="bg-indigo-700 py-12 px-6">
                <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                    {STATS.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="text-3xl font-black text-white mb-1">{s.val}</div>
                            <div className="text-indigo-200 text-sm">{s.label}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── BEFORE / AFTER ── */}
            <section className="py-20 px-6 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mt-2 mb-3">
                            See the difference
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Same manuscript — before and after ManuscriptAI
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="rounded-2xl border-2 border-red-100 dark:border-red-900/50 overflow-hidden shadow-lg"
                        >
                            <div className="bg-red-50 dark:bg-red-950/30 px-5 py-3 flex items-center gap-2 border-b border-red-100 dark:border-red-900/50">
                                <span className="w-3 h-3 bg-red-500 rounded-full" />
                                <span className="text-sm font-bold text-red-600 dark:text-red-400">Before — Raw unformatted</span>
                            </div>
                            <div className="p-5 font-mono text-sm bg-white dark:bg-slate-900 space-y-2">
                                {BEFORE.map((line, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <span className="text-red-400 font-bold flex-shrink-0">✗</span>
                                        <span className="text-gray-400 dark:text-gray-500 line-through">{line}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="rounded-2xl border-2 border-indigo-100 dark:border-indigo-800/50 overflow-hidden shadow-lg"
                        >
                            <div className="bg-indigo-50 dark:bg-indigo-950/30 px-5 py-3 flex items-center gap-2 border-b border-indigo-100 dark:border-indigo-800/50">
                                <span className="w-3 h-3 bg-indigo-500 rounded-full" />
                                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">After — Publication-ready</span>
                            </div>
                            <div className="p-5 font-mono text-sm bg-white dark:bg-slate-900 space-y-2">
                                {AFTER.map((line, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <span className="text-indigo-500 font-bold flex-shrink-0">✓</span>
                                        <span className="text-gray-800 dark:text-gray-200 font-semibold">{line}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="py-20 px-6 bg-white dark:bg-slate-800/40">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-14"
                    >
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mt-2 mb-3">
                            How it works
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Four simple steps to publication-ready
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        {STEPS.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative"
                            >
                                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all text-center">
                                    <div className="text-4xl mb-3">{s.icon}</div>
                                    <div className="text-xs font-black text-indigo-500 mb-1 uppercase tracking-wider">{s.num}</div>
                                    <h3 className="font-bold text-gray-800 dark:text-white mb-2">{s.title}</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
                                </div>
                                {i < STEPS.length - 1 && (
                                    <div className="hidden sm:block absolute top-1/2 -right-4 text-gray-300 dark:text-slate-600 z-10 text-2xl">→</div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section className="py-20 px-6 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-14"
                    >
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mt-2 mb-3">
                            Everything you need
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            Built for researchers, editors and publishers
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {FEATURES.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-100 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all flex gap-4"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white flex-shrink-0 shadow-lg`}>
                                    {f.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-lg">{f.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-20 px-6 bg-slate-900 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-indigo-600/20 rounded-full blur-3xl" />
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '32px 32px'
                    }}
                />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="relative z-10 max-w-2xl mx-auto"
                >
                    <h2 className="text-4xl font-black mb-4">Ready to format?</h2>
                    <p className="text-slate-400 mb-10 text-lg">
                        Save hours of manual formatting. Let AI do it in seconds.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/format')}
                        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-12 py-5 rounded-2xl transition text-xl shadow-xl shadow-indigo-500/20"
                    >
                        Start Formatting
                        <ArrowRight className="w-6 h-6" />
                    </motion.button>
                </motion.div>
            </section>

        </div>
    );
}
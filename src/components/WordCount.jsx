import { motion } from 'framer-motion';
import { FileText, Hash, BookOpen, Clock } from 'lucide-react';

function estimatePages(wordCount, template) {
    const wordsPerPage = {
        ieee: 600,
        apa: 250,
        springer: 450,
        elsevier: 400,
    };
    const wpp = wordsPerPage[template] || 400;
    return Math.ceil(wordCount / wpp);
}

function readingTime(wordCount) {
    const wpm = 200;
    const mins = Math.ceil(wordCount / wpm);
    return mins < 60 ? `${mins} min` : `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

export default function WordCount({ stats, rawText, template }) {
    const wordCount = rawText
        ? rawText.trim().split(/\s+/).filter(Boolean).length
        : stats?.elementsDetected * 45 || 0;

    const charCount = rawText ? rawText.length : wordCount * 5;
    const pages = estimatePages(wordCount, template);
    const readTime = readingTime(wordCount);

    const items = [
        {
            icon: <Hash className="w-4 h-4" />,
            label: 'Word Count',
            value: wordCount.toLocaleString(),
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/10 border-indigo-500/20'
        },
        {
            icon: <FileText className="w-4 h-4" />,
            label: 'Characters',
            value: charCount.toLocaleString(),
            color: 'text-blue-400',
            bg: 'bg-blue-500/10 border-blue-500/20'
        },
        {
            icon: <BookOpen className="w-4 h-4" />,
            label: 'Est. Pages',
            value: `~${pages}`,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10 border-purple-500/20'
        },
        {
            icon: <Clock className="w-4 h-4" />,
            label: 'Read Time',
            value: readTime,
            color: 'text-orange-400',
            bg: 'bg-orange-500/10 border-orange-500/20'
        },
    ];

    return (
        <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-3">
                Document Estimates
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {items.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`${item.bg} border rounded-xl p-3 text-center`}
                    >
                        <div className={`${item.color} flex justify-center mb-1`}>
                            {item.icon}
                        </div>
                        <div className={`text-xl font-black ${item.color}`}>{item.value}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.label}</div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
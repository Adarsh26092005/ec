import { useState } from 'react';
import { Eye, EyeOff, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PREVIEW_DATA = {
    ieee: {
        title: 'Deep Learning For Edge Computing In IoT',
        authors: 'John Doe, Jane Smith',
        affiliation: 'Department of Computer Science, University of Technology',
        abstract: 'Abstract— This paper presents a novel deep learning framework designed to run efficiently on resource-constrained IoT edge devices...',
        sections: ['I. INTRODUCTION', 'II. RELATED WORK', 'III. PROPOSED METHOD', 'IV. EXPERIMENTS', 'V. CONCLUSION'],
        font: 'Times New Roman',
        columns: 2,
    },
    apa: {
        title: 'Deep Learning for Edge Computing in IoT',
        authors: 'Doe, J., & Smith, J.',
        affiliation: 'University of Technology',
        abstract: 'Abstract\n\nThis paper presents a novel deep learning framework...',
        sections: ['Introduction', 'Literature Review', 'Method', 'Results', 'Discussion'],
        font: 'Times New Roman',
        columns: 1,
    },
    springer: {
        title: 'Deep Learning for Edge Computing in IoT Environments',
        authors: 'John Doe · Jane Smith',
        affiliation: 'University of Technology, City, Country',
        abstract: 'Abstract. This paper presents a novel deep learning framework...',
        sections: ['1 Introduction', '2 Related Work', '3 Proposed Method', '4 Experiments', '5 Conclusion'],
        font: 'Times New Roman',
        columns: 1,
    },
    elsevier: {
        title: 'Deep Learning for Edge Computing in IoT',
        authors: 'John Doe, Jane Smith',
        affiliation: 'Department of Computer Science, University of Technology',
        abstract: 'Abstract\n\nThis paper presents a novel deep learning framework...',
        sections: ['1. Introduction', '2. Related Work', '3. Methodology', '4. Results', '5. Conclusion'],
        font: 'Times New Roman',
        columns: 1,
    },
};

export default function LivePreview({ template }) {
    const [open, setOpen] = useState(false);
    const data = PREVIEW_DATA[template] || PREVIEW_DATA.ieee;

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition mb-3"
            >
                {open ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {open ? 'Hide preview' : 'Preview template layout'}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-white dark:bg-slate-900 border-2 border-indigo-100 dark:border-indigo-800 rounded-2xl p-6 shadow-lg">
                            <div className="flex items-center gap-2 mb-4">
                                <FileText className="w-4 h-4 text-indigo-500" />
                                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                                    {template.toUpperCase()} Template Preview
                                </span>
                                <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-full">
                                    {data.columns === 2 ? 'Two-column' : 'Single-column'}
                                </span>
                            </div>

                            {/* MOCK PAPER */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 p-5 font-serif text-xs shadow-inner">
                                {/* Title */}
                                <p className="text-center font-black text-slate-900 dark:text-white text-sm mb-1 leading-tight">
                                    {data.title}
                                </p>
                                {/* Authors */}
                                <p className="text-center font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                                    {data.authors}
                                </p>
                                {/* Affiliation */}
                                <p className="text-center italic text-slate-500 dark:text-slate-400 text-xs mb-3">
                                    {data.affiliation}
                                </p>

                                {/* Abstract */}
                                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3 mb-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                                    <span className="font-bold">{data.abstract.split('\n')[0]}</span>
                                    {data.abstract.includes('\n') && (
                                        <span className="block mt-1">{data.abstract.split('\n').slice(1).join(' ')}</span>
                                    )}
                                </div>

                                {/* Columns */}
                                <div className={`grid gap-3 ${data.columns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                    {data.sections.map((sec, i) => (
                                        <div key={i}>
                                            <p className={`font-black text-slate-800 dark:text-slate-200 mb-1 ${template === 'ieee' ? 'text-center uppercase' : ''
                                                }`}>
                                                {sec}
                                            </p>
                                            <div className="space-y-1">
                                                {[...Array(3)].map((_, j) => (
                                                    <div key={j} className={`h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full ${j === 2 ? 'w-3/4' : 'w-full'
                                                        }`} />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
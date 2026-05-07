import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RefreshCw, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import DropZone from '../components/DropZone';
import TemplateSelector from '../components/TemplateSelector';
import ProgressBar from '../components/ProgressBar';
import StatsCard from '../components/StatsCard';
import DiffViewer from '../components/DiffViewer';
import WordCount from '../components/WordCount';
import ExportSettings from '../components/ExportSettings';
import SectionReorder from '../components/SectionReorder';
import LivePreview from '../components/LivePreview';
import { uploadSingle, formatSingle, getDownloadUrl } from '../utils/api';

const DIFF_BEFORE = [
    'deep learning for edge computing in iot',
    'john doe, jane smith',
    'department of computer science',
    'abstract: this paper presents...',
    'keywords: deep learning, iot...',
    '1. introduction',
    'the rapid growth of iot...',
    'model | accuracy | latency',
    '[1] han et al 2015 nips'
];

const DIFF_AFTER = [
    'Deep Learning For Edge Computing In Iot',
    'John Doe, Jane Smith',
    'Department Of Computer Science (italic)',
    'Abstract— this paper presents...',
    'Index Terms— deep learning, iot... (italic)',
    'I. INTRODUCTION',
    'The rapid growth of iot...',
    '[Formatted table with header]',
    '[1] Han et al., Adv. NeurIPS, 2015.'
];

const DEFAULT_SETTINGS = {
    font: 'Times New Roman',
    fontSize: '10pt',
    margins: 'Normal (1")',
    lineSpacing: 'Single',
    pageNumbers: true,
    headerFooter: true,
    tableOfContents: false,
    generatePdf: false,
};

export default function Home() {
    const [files, setFiles] = useState([]);
    const [template, setTemplate] = useState('ieee');
    const [step, setStep] = useState(0);
    const [processing, setProcessing] = useState(false);
    const [result, setResult] = useState(null);
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [elements, setElements] = useState([]);
    const [reorderedElements, setReordered] = useState([]);
    const [rawText, setRawText] = useState('');

    const handleFormat = async () => {
        if (files.length === 0) {
            toast.error('Please upload a .docx file first!');
            return;
        }

        setProcessing(true);
        setResult(null);

        try {
            setStep(1);
            const uploaded = await uploadSingle(files[0]);

            setStep(2);
            await new Promise(r => setTimeout(r, 600));

            setStep(3);
            await new Promise(r => setTimeout(r, 600));

            setStep(4);
            const formatted = await formatSingle(
                uploaded.fileId,
                uploaded.originalName,
                template,
                { settings, reorderedElements }
            );

            setStep(5);
            await new Promise(r => setTimeout(r, 400));

            setResult(formatted);
            setRawText(DIFF_BEFORE.join(' '));

            // Mock elements for reorder demo
            setElements([
                { type: 'title', text: 'Deep Learning For Edge Computing In IoT' },
                { type: 'author', text: 'John Doe, Jane Smith' },
                { type: 'abstract', text: 'This paper presents a novel approach...' },
                { type: 'heading1', text: 'I. INTRODUCTION' },
                { type: 'body', text: 'The rapid growth of IoT devices...' },
                { type: 'heading1', text: 'II. RELATED WORK' },
                { type: 'body', text: 'Model compression has been studied...' },
                { type: 'table', text: 'Model | Accuracy | Latency' },
                { type: 'heading1', text: 'III. CONCLUSION' },
                { type: 'reference', text: '[1] Han et al., NeurIPS, 2015.' },
            ]);

            toast.success('Manuscript formatted successfully!');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Something went wrong!');
        } finally {
            setProcessing(false);
        }
    };

    const handleReset = () => {
        setFiles([]);
        setResult(null);
        setStep(0);
        setElements([]);
        setRawText('');
        setSettings(DEFAULT_SETTINGS);
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-5">

            {/* HERO */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-4"
            >
                <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    <Zap className="w-4 h-4" />
                    AI-Powered · IEEE · APA · Springer · Elsevier
                </div>
                <h2 className="text-3xl font-black text-white mb-2">
                    Format your manuscript instantly
                </h2>
                <p className="text-slate-400 text-sm">
                    Upload a raw .docx file and get a publication-ready document in seconds
                </p>
            </motion.div>

            {/* UPLOAD */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
            >
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">
                    Step 1 — Upload Manuscript
                </p>
                <DropZone files={files} setFiles={setFiles} multiple={false} />
            </motion.div>

            {/* TEMPLATE */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
            >
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">
                    Step 2 — Choose Template
                </p>
                <TemplateSelector selected={template} onSelect={setTemplate} />
                <div className="mt-4">
                    <LivePreview template={template} />
                </div>
            </motion.div>

            {/* EXPORT SETTINGS */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
            >
                <ExportSettings settings={settings} onChange={setSettings} />
            </motion.div>

            {/* FORMAT BUTTON */}
            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFormat}
                disabled={processing || files.length === 0}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-black text-lg rounded-2xl transition-all shadow-lg shadow-indigo-500/20 disabled:shadow-none disabled:cursor-not-allowed"
            >
                {processing ? 'Formatting...' : 'Format Manuscript'}
            </motion.button>

            {/* PROCESSING */}
            <AnimatePresence>
                {processing && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                    >
                        <ProgressBar currentStep={step} fileName={files[0]?.name} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* RESULTS */}
            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col gap-5"
                    >
                        {/* SUCCESS HEADER */}
                        <div className="bg-slate-700 backdrop-blur-md rounded-2xl border-2 border-indigo-500/30 p-6 shadow-lg">
                            <div className="flex items-center gap-3 mb-5">
                                <span className="bg-indigo-600 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                                    ✓ Done
                                </span>
                                <span className="font-bold text-white text-lg">
                                    Your manuscript is ready!
                                </span>
                            </div>
                            <StatsCard stats={result.stats} />
                        </div>

                        {/* WORD COUNT */}
                        <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-lg">
                            <WordCount
                                stats={result.stats}
                                rawText={rawText}
                                template={template}
                            />
                        </div>

                        {/* DIFF VIEWER */}
                        <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-lg">
                            <DiffViewer before={DIFF_BEFORE} after={DIFF_AFTER} />
                        </div>

                        {/* SECTION REORDER */}
                        {elements.length > 0 && (
                            <SectionReorder
                                elements={elements}
                                onReorder={setReordered}
                            />
                        )}

                        {/* DOWNLOAD */}
                        <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-lg flex flex-col sm:flex-row gap-3">

                            <a href={getDownloadUrl(result.downloadFile)}
                                download
                                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition shadow-md shadow-indigo-500/20"
                            >
                                <Download className="w-5 h-5" />
                                Download Formatted DOCX
                            </a>
                            <button
                                onClick={handleReset}
                                className="flex-1 flex items-center justify-center gap-2 border border-slate-600 hover:border-indigo-500 text-slate-300 hover:text-indigo-400 font-bold py-3.5 rounded-xl transition"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Format Another
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div >
    );
}
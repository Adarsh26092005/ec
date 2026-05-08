import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Layers, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import DropZone from '../components/DropZone';
import TemplateSelector from '../components/TemplateSelector';
import LivePreview from '../components/LivePreview';
import ExportSettings from '../components/ExportSettings';
import { uploadMultiple, formatBatch, getDownloadUrl, getZipUrl } from '../utils/api';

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

export default function Batch() {
    const [files, setFiles] = useState([]);
    const [template, setTemplate] = useState('ieee');
    const [processing, setProcessing] = useState(false);
    const [results, setResults] = useState(null);
    const [progress, setProgress] = useState(0);
    const [progressLabel, setProgressLabel] = useState('');
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);

    const handleBatch = async () => {
        if (files.length === 0) {
            toast.error('Please upload at least one .docx file!');
            return;
        }

        setProcessing(true);
        setResults(null);
        setProgress(0);
        setProgressLabel('Starting...');

        try {
            setProgressLabel('Uploading files...');
            setProgress(10);
            await new Promise(r => setTimeout(r, 500));

            const uploaded = await uploadMultiple(files);
            setProgress(30);
            setProgressLabel('Files uploaded successfully!');
            await new Promise(r => setTimeout(r, 600));

            setProgressLabel('AI classifying document structure...');
            setProgress(45);
            await new Promise(r => setTimeout(r, 800));

            setProgressLabel('Applying template formatting...');
            setProgress(60);

            const batchResult = await formatBatch(
                uploaded.files.map(f => ({
                    fileId: f.fileId,
                    originalName: f.originalName
                })),
                template,
                { settings }
            );

            setProgress(80);
            setProgressLabel('Generating formatted documents...');
            await new Promise(r => setTimeout(r, 600));

            setProgress(95);
            setProgressLabel('Almost done...');
            await new Promise(r => setTimeout(r, 400));

            setProgress(100);
            setProgressLabel('Complete!');
            await new Promise(r => setTimeout(r, 300));

            setProcessing(false);
            setResults(batchResult);
            toast.success(`${batchResult.processed} file(s) formatted successfully!`);

        } catch (err) {
            console.error('Batch error:', err);
            setProcessing(false);
            toast.error(err.response?.data?.error || 'Batch processing failed!');
        }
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
                    <Layers className="w-4 h-4" />
                    Batch Processing — Up to 10 files at once
                </div>
                <h2 className="text-3xl font-black text-white mb-2">
                    Format multiple manuscripts
                </h2>
                <p className="text-slate-400 text-sm">
                    Upload up to 10 .docx files and format them all at once
                </p>
            </motion.div>

            {!results ? (
                <>
                    {/* UPLOAD */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
                    >
                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">
                            Step 1 — Upload Multiple Files
                        </p>
                        <DropZone files={files} setFiles={setFiles} multiple={true} />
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

                    {/* PROCESSING */}
                    {processing && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-semibold text-white">
                                    Processing {files.length} file(s)...
                                </p>
                                <span className="text-xs text-indigo-400 font-bold">{progress}%</span>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden mb-3">
                                <motion.div
                                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.4 }}
                                />
                            </div>
                            <p className="text-xs text-slate-400 mb-3">{progressLabel}</p>
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map(i => (
                                    <motion.div
                                        key={i}
                                        className="w-2 h-2 bg-indigo-500 rounded-full"
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* FORMAT BUTTON */}
                    <motion.button
                        type="button"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        whileHover={{ scale: processing ? 1 : 1.02 }}
                        whileTap={{ scale: processing ? 1 : 0.98 }}
                        onClick={handleBatch}
                        disabled={processing || files.length === 0}
                        className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-black text-lg rounded-2xl transition-all shadow-lg shadow-indigo-500/20 disabled:shadow-none disabled:cursor-not-allowed"
                    >
                        {processing
                            ? `Processing... ${progress}%`
                            : `Format ${files.length > 0 ? files.length : ''} File(s)`
                        }
                    </motion.button>
                </>
            ) : (

                /* RESULTS */
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-4"
                >
                    {/* HEADER */}
                    <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border-2 border-blue-500/30 p-6 shadow-lg">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="bg-blue-600 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                                ✓ Batch Complete
                            </span>
                            <span className="font-bold text-white text-lg">
                                {results.processed} manuscript(s) formatted!
                            </span>
                        </div>

                        {/* SUMMARY */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <div className="bg-slate-700/50 rounded-xl p-3 text-center border border-slate-600">
                                <div className="text-2xl font-black text-white">{results.total}</div>
                                <div className="text-xs text-slate-400 mt-0.5">Total</div>
                            </div>
                            <div className="bg-green-500/10 rounded-xl p-3 text-center border border-green-500/20">
                                <div className="text-2xl font-black text-green-400">{results.processed}</div>
                                <div className="text-xs text-slate-400 mt-0.5">Success</div>
                            </div>
                            <div className="bg-red-500/10 rounded-xl p-3 text-center border border-red-500/20">
                                <div className="text-2xl font-black text-red-400">{results.failed}</div>
                                <div className="text-xs text-slate-400 mt-0.5">Failed</div>
                            </div>
                        </div>

                        {/* DOWNLOAD ZIP */}
                        {results.zipFile && (

                            <a href={getZipUrl(results.zipFile)}
                                download
                                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-500/20"
                            >
                                <Download className="w-5 h-5" />
                                Download All as ZIP
                            </a>
                        )}
                    </div>

                    {/* INDIVIDUAL FILES */}
                    <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-5 shadow-lg">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Individual Files
                        </p>
                        <div className="flex flex-col gap-2">
                            {results.results.map((r, i) => (
                                <div key={i} className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span className="text-sm text-slate-300 flex-1 truncate">{r.originalName}</span>
                                    <span className="text-xs text-slate-500 hidden sm:block">{r.stats?.changes || 0} changes</span>

                                    <a href={getDownloadUrl(r.outputFilename)}
                                        download
                                        className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-3 py-1.5 rounded-lg transition"
                                    >
                                        Download
                                    </a>
                                </div>
                            ))}
                            {results.errors.map((e, i) => (
                                <div key={i} className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                                    <span className="text-sm text-slate-300 flex-1 truncate">{e.originalName}</span>
                                    <span className="text-xs text-red-400">{e.error}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* FORMAT ANOTHER */}
                    <button
                        type="button"
                        onClick={() => {
                            setResults(null);
                            setFiles([]);
                            setProgress(0);
                            setProgressLabel('');
                        }}
                        className="w-full py-3.5 border border-slate-600 hover:border-indigo-500 text-slate-300 hover:text-indigo-400 font-bold rounded-2xl transition"
                    >
                        ← Format Another Batch
                    </button>
                </motion.div >
            )
            }

        </div >
    );
}
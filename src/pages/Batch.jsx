import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Layers, CheckCircle, XCircle, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import DropZone from '../components/DropZone';
import TemplateSelector from '../components/TemplateSelector';
import { uploadMultiple, formatBatch, getDownloadUrl, getZipUrl, sendBatchEmail } from '../utils/api';

export default function Batch() {
    const [files, setFiles] = useState([]);
    const [template, setTemplate] = useState('ieee');
    const [processing, setProcessing] = useState(false);
    const [results, setResults] = useState(null);
    const [progress, setProgress] = useState(0);
    const [email, setEmail] = useState('');
    const [sendingEmail, setSendingEmail] = useState(false);

    const handleBatch = async () => {
        console.log('handleBatch called, files:', files.length);
        if (files.length === 0) {
            toast.error('Please upload at least one .docx file!');
            return;
        }

        setProcessing(true);
        setResults(null);
        setProgress(0);

        try {
            toast.loading('Uploading files...', { id: 'batch' });
            const uploaded = await uploadMultiple(files);
            setProgress(30);

            toast.loading('Formatting all files...', { id: 'batch' });
            const batchResult = await formatBatch(
                uploaded.files.map(f => ({
                    fileId: f.fileId,
                    originalName: f.originalName
                })),
                template
            );

            setProgress(100);
            setResults(batchResult);

            toast.success(`${batchResult.processed} file(s) formatted!`, { id: 'batch' });

        } catch (err) {
            toast.error(err.response?.data?.error || 'Batch processing failed!', { id: 'batch' });
        } finally {
            setProcessing(false);
        }
    };

    const handleSendEmail = async () => {
        if (!email) {
            toast.error('Please enter an email address!');
            return;
        }
        if (!email.includes('@')) {
            toast.error('Please enter a valid email address!');
            return;
        }

        setSendingEmail(true);
        try {
            const res = await sendBatchEmail(email, results.results, template);
            if (res.success) {
                toast.success(`Email sent to ${email}!`);
            } else {
                toast.error(res.message || 'Email not configured on server');
            }
        } catch (err) {
            toast.error('Failed to send email');
        } finally {
            setSendingEmail(false);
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
                <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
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

            {/* UPLOAD */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
            >
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">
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
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">
                    Step 2 — Choose Template
                </p>
                <TemplateSelector selected={template} onSelect={setTemplate} />
            </motion.div>

            {/* EMAIL NOTIFICATION */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-slate-700 backdrop-blur-md rounded-2xl border border-slate-700 p-6 shadow-lg"
            >
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">
                    Step 3 — Email Notification (Optional)
                </p>
                <div className="flex gap-3">
                    <div className="flex-1 flex items-center gap-3 bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3">
                        <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="your@email.com — get notified when done"
                            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                        />
                    </div>
                </div>
            </motion.div>

            {/* PROGRESS */}
            <AnimatePresence>
                {processing && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-lg"
                    >
                        <p className="text-sm font-semibold text-white mb-3">
                            Processing {files.length} file(s)...
                        </p>
                        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                            <motion.div
                                className="bg-blue-500 h-3 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                        <p className="text-xs text-slate-400 mt-2">{progress}% complete</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* FORMAT BUTTON */}
            <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBatch}
                disabled={processing || files.length === 0}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-black text-lg rounded-2xl transition-all shadow-lg shadow-blue-500/20 disabled:shadow-none disabled:cursor-not-allowed"
            >
                {processing ? 'Processing...' : `Format ${files.length > 0 ? files.length : ''} File(s)`}
            </motion.button>

            {/* RESULTS */}
            <AnimatePresence>
                {results && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 flex flex-col gap-4 shadow-lg"
                    >
                        {/* SUMMARY */}
                        <div className="grid grid-cols-3 gap-3">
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
                                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-500/20"
                            >
                                <Download className="w-5 h-5" />
                                Download All as ZIP
                            </a>
                        )}

                        {/* EMAIL SEND */}
                        {email && (
                            <div className="flex gap-3">
                                <div className="flex-1 flex items-center gap-2 bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm text-slate-300">{email}</span>
                                </div>
                                <button
                                    onClick={handleSendEmail}
                                    disabled={sendingEmail}
                                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold px-4 py-3 rounded-xl transition text-sm"
                                >
                                    <Mail className="w-4 h-4" />
                                    {sendingEmail ? 'Sending...' : 'Send Email'}
                                </button>
                            </div>
                        )}

                        {/* INDIVIDUAL RESULTS */}
                        <div className="flex flex-col gap-2">
                            {results.results.map((r, i) => (
                                <div key={i} className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span className="text-sm text-slate-300 flex-1 truncate">{r.originalName}</span>
                                    <span className="text-xs text-slate-500">{r.stats?.changes || 0} changes</span>

                                    <a href={getDownloadUrl(r.outputFilename)}
                                        download
                                        className="text-xs text-blue-400 hover:text-blue-300 font-semibold transition"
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
                    </motion.div >
                )
                }
            </AnimatePresence >

        </div >
    );
}
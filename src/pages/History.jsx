import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Trash2, Download, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { getHistory, clearHistory, getDownloadUrl } from '../utils/api';

export default function History() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await getHistory();
            setHistory(data.history);
        } catch (err) {
            toast.error('Could not load history');
        } finally {
            setLoading(false);
        }
    };

    const handleClear = async () => {
        if (!confirm('Clear all history?')) return;
        try {
            await clearHistory();
            setHistory([]);
            toast.success('History cleared!');
        } catch (err) {
            toast.error('Could not clear history');
        }
    };

    const formatDate = (iso) => {
        return new Date(iso).toLocaleString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    const templateColors = {
        ieee: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
        apa: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
        springer: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
        elsevier: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">

            {/* HEADER */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
                        <Clock className="w-4 h-4" />
                        Formatting History
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Past manuscripts
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                        Last 50 formatted documents
                    </p>
                </div>
                {history.length > 0 && (
                    <button
                        onClick={handleClear}
                        className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium transition"
                    >
                        <Trash2 className="w-4 h-4" />
                        Clear all
                    </button>
                )}
            </motion.div>

            {/* LOADING */}
            {loading && (
                <div className="text-center py-16 text-gray-400">
                    Loading history...
                </div>
            )}

            {/* EMPTY */}
            {!loading && history.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                >
                    <FileText className="w-16 h-16 text-gray-200 dark:text-gray-700 mx-auto mb-4" />
                    <p className="text-gray-400 font-medium">No manuscripts formatted yet</p>
                    <p className="text-gray-300 dark:text-gray-600 text-sm mt-1">
                        Format your first manuscript to see it here
                    </p>
                </motion.div>
            )}

            {/* HISTORY LIST */}
            <div className="flex flex-col gap-3">
                {history.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-4"
                    >
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center flex-shrink-0">
                            <FileText className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-800 dark:text-white text-sm truncate">
                                {item.originalName}
                            </p>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${templateColors[item.template] || 'bg-gray-100 text-gray-600'}`}>
                                    {item.template?.toUpperCase()}
                                </span>
                                <span className="text-xs text-gray-400">{formatDate(item.timestamp)}</span>
                                {item.stats && (
                                    <span className="text-xs text-gray-400">
                                        {item.stats.changes} changes · {item.stats.sections} sections
                                    </span>
                                )}
                            </div>
                        </div>


                        <a href={getDownloadUrl(item.outputFilename)}
                            download
                            className="flex items-center gap-1 text-xs bg-green-700 hover:bg-green-600 text-white font-medium px-3 py-2 rounded-lg transition flex-shrink-0"
                        >
                            <Download className="w-3 h-3" />
                            Download
                        </a>
                    </motion.div>
                ))}
            </div>

        </div>
    );
}
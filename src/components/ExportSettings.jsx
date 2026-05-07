import { useState } from 'react';
import { Settings, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FONT_SIZES = ['8pt', '9pt', '10pt', '11pt', '12pt', '14pt'];
const MARGIN_SIZES = ['Narrow (0.5")', 'Normal (1")', 'Wide (1.5")', 'Custom (1.25")'];
const LINE_SPACINGS = ['Single', '1.15', '1.5', 'Double'];
const FONTS = ['Times New Roman', 'Arial', 'Calibri', 'Georgia', 'Helvetica'];

export default function ExportSettings({ settings, onChange }) {
    const [open, setOpen] = useState(false);

    const update = (key, value) => onChange({ ...settings, [key]: value });

    return (
        <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-700/30 transition"
            >
                <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-indigo-400" />
                    <span className="font-bold text-white text-sm">Export Settings</span>
                    <span className="text-xs text-slate-400 bg-slate-700/50 px-2 py-0.5 rounded-full">
                        Optional — customize formatting
                    </span>
                </div>
                {open
                    ? <ChevronUp className="w-4 h-4 text-slate-400" />
                    : <ChevronDown className="w-4 h-4 text-slate-400" />
                }
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 border-t border-slate-700/50 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* FONT FAMILY */}
                            <div>
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                                    Font Family
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {FONTS.map(f => (
                                        <button
                                            key={f}
                                            onClick={() => update('font', f)}
                                            className={`text-xs px-3 py-1.5 rounded-lg border transition ${settings.font === f
                                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-indigo-500'
                                                }`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* FONT SIZE */}
                            <div>
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                                    Font Size
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {FONT_SIZES.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => update('fontSize', s)}
                                            className={`text-xs px-3 py-1.5 rounded-lg border transition ${settings.fontSize === s
                                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-indigo-500'
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* MARGINS */}
                            <div>
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                                    Margins
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {MARGIN_SIZES.map(m => (
                                        <button
                                            key={m}
                                            onClick={() => update('margins', m)}
                                            className={`text-xs px-3 py-1.5 rounded-lg border transition ${settings.margins === m
                                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-indigo-500'
                                                }`}
                                        >
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* LINE SPACING */}
                            <div>
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                                    Line Spacing
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {LINE_SPACINGS.map(l => (
                                        <button
                                            key={l}
                                            onClick={() => update('lineSpacing', l)}
                                            className={`text-xs px-3 py-1.5 rounded-lg border transition ${settings.lineSpacing === l
                                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-indigo-500'
                                                }`}
                                        >
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* EXTRA OPTIONS */}
                            <div className="sm:col-span-2">
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">
                                    Extra Options
                                </label>
                                <div className="flex flex-wrap gap-3">
                                    {[
                                        { key: 'pageNumbers', label: 'Page Numbers' },
                                        { key: 'headerFooter', label: 'Header & Footer' },
                                        { key: 'tableOfContents', label: 'Table of Contents' },
                                        { key: 'generatePdf', label: 'Also generate PDF' },
                                    ].map(opt => (
                                        <button
                                            key={opt.key}
                                            onClick={() => update(opt.key, !settings[opt.key])}
                                            className={`text-xs px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 ${settings[opt.key]
                                                    ? 'bg-indigo-600 border-indigo-500 text-white'
                                                    : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:border-indigo-500'
                                                }`}
                                        >
                                            <span>{settings[opt.key] ? '✓' : '+'}</span>
                                            {opt.label}
                                        </button>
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
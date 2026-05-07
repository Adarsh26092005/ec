export default function DiffViewer({ before, after }) {
    return (
        <div>
            <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-3">
                Before vs After
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border-2 border-red-100 dark:border-red-900/50 overflow-hidden">
                    <div className="bg-red-50 dark:bg-red-950/30 px-4 py-2.5 flex items-center gap-2 border-b border-red-100 dark:border-red-900/50">
                        <span className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                        <span className="text-xs font-bold text-red-600 dark:text-red-400">Raw Input</span>
                    </div>
                    <div className="p-4 font-mono text-xs bg-white dark:bg-slate-900 max-h-56 overflow-y-auto space-y-1.5">
                        {before.map((line, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-red-400 font-bold flex-shrink-0">✗</span>
                                <span className="text-slate-400 dark:text-slate-500 line-through">{line}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl border-2 border-indigo-100 dark:border-indigo-800/50 overflow-hidden">
                    <div className="bg-indigo-50 dark:bg-indigo-950/30 px-4 py-2.5 flex items-center gap-2 border-b border-indigo-100 dark:border-indigo-800/50">
                        <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full" />
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Formatted Output</span>
                    </div>
                    <div className="p-4 font-mono text-xs bg-white dark:bg-slate-900 max-h-56 overflow-y-auto space-y-1.5">
                        {after.map((line, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-indigo-500 font-bold flex-shrink-0">✓</span>
                                <span className="text-slate-700 dark:text-slate-200 font-semibold">{line}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
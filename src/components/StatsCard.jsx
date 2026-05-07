import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

function StatItem({ label, value, color, bg }) {
    return (
        <div className={`${bg} rounded-xl p-4 text-center border`}>
            <div className={`text-3xl font-black ${color}`}>{value}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{label}</div>
        </div>
    );
}

export default function StatsCard({ stats }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        const text = `ManuscriptAI Results:
- Elements detected: ${stats.elementsDetected}
- Sections formatted: ${stats.sections}
- Tables formatted: ${stats.tables}
- Changes applied: ${stats.changesApplied}
- Template: ${stats.templateApplied?.toUpperCase()}`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                    Formatting Results
                </h3>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-600 transition font-medium"
                >
                    {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copied!' : 'Copy stats'}
                </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatItem label="Elements detected" value={stats.elementsDetected} color="text-indigo-600 dark:text-indigo-400" bg="bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-800" />
                <StatItem label="Sections formatted" value={stats.sections} color="text-blue-600 dark:text-blue-400" bg="bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-800" />
                <StatItem label="Tables formatted" value={stats.tables} color="text-purple-600 dark:text-purple-400" bg="bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-800" />
                <StatItem label="Changes applied" value={stats.changesApplied} color="text-orange-600 dark:text-orange-400" bg="bg-orange-50 dark:bg-orange-950/30 border-orange-100 dark:border-orange-800" />
            </div>
        </div>
    );
}
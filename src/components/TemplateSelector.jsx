const TEMPLATES = [
    { id: 'ieee', name: 'IEEE', desc: 'Two-column · 10pt · Times New Roman', color: 'blue' },
    { id: 'apa', name: 'APA 7th', desc: 'Single-column · 12pt · Double-spaced', color: 'purple' },
    { id: 'springer', name: 'Springer', desc: 'LNCS · Single-column · 10pt', color: 'orange' },
    { id: 'elsevier', name: 'Elsevier', desc: 'Article · Single-column · Author-year', color: 'red' },
];

const selected = {
    blue: 'border-blue-500 bg-blue-50 dark:bg-blue-950/40',
    purple: 'border-purple-500 bg-purple-50 dark:bg-purple-950/40',
    orange: 'border-orange-500 bg-orange-50 dark:bg-orange-950/40',
    red: 'border-red-500 bg-red-50 dark:bg-red-950/40',
};

const dots = {
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
};

const names = {
    blue: 'text-blue-700 dark:text-blue-300',
    purple: 'text-purple-700 dark:text-purple-300',
    orange: 'text-orange-700 dark:text-orange-300',
    red: 'text-red-700 dark:text-red-300',
};

export default function TemplateSelector({ selected: sel, onSelect }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {TEMPLATES.map(t => (
                <button
                    key={t.id}
                    onClick={() => onSelect(t.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${sel === t.id
                            ? selected[t.color]
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                >
                    <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${sel === t.id ? dots[t.color] : 'bg-slate-300 dark:bg-slate-600'}`} />
                        <span className={`font-bold text-sm ${sel === t.id ? names[t.color] : 'text-slate-700 dark:text-slate-200'}`}>
                            {t.name}
                        </span>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 leading-tight">{t.desc}</p>
                </button>
            ))}
        </div>
    );
}
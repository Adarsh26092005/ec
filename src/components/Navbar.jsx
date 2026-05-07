import { Moon, Sun, FileText } from 'lucide-react';

export default function Navbar({ dark, setDark }) {
    return (
        <nav className="bg-white dark:bg-slate-900 px-6 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200 dark:shadow-indigo-900">
                    <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h1 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">ManuscriptAI</h1>
                    <p className="text-xs text-slate-400 hidden sm:block leading-none">Raw DOCX → Publication-Ready</p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full p-1 border border-slate-200 dark:border-slate-700">
                    <button
                        onClick={() => setDark(false)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${!dark
                            ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <Sun className="w-3.5 h-3.5" />
                        Light
                    </button>
                    <button
                        onClick={() => setDark(true)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${dark
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <Moon className="w-3.5 h-3.5" />
                        Dark
                    </button>
                </div>
            </div>
        </nav>
    );
}
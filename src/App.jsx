import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { FileText, Layers, Clock, Home, BarChart2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import HomePage from './pages/Home';
import Batch from './pages/Batch';
import History from './pages/History';
import Analytics from './pages/Analytics';
import AIChat from './components/AIChat';
import useDarkMode from './hooks/useDarkMode';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: <Home className="w-4 h-4" /> },
  { to: '/format', label: 'Format', icon: <FileText className="w-4 h-4" /> },
  { to: '/batch', label: 'Batch', icon: <Layers className="w-4 h-4" /> },
  { to: '/history', label: 'History', icon: <Clock className="w-4 h-4" /> },
  { to: '/analytics', label: 'Analytics', icon: <BarChart2 className="w-4 h-4" /> },
];

export default function App() {
  const [dark, setDark] = useDarkMode();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
        <Toaster position="top-right" toastOptions={{
          style: {
            background: dark ? '#1e293b' : '#fff',
            color: dark ? '#fff' : '#1e293b',
            border: '1px solid',
            borderColor: dark ? '#334155' : '#e2e8f0',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: '500'
          }
        }} />

        <Navbar dark={dark} setDark={setDark} />

        {/* TAB NAV */}
        <div className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 flex overflow-x-auto">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${isActive
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200'
                  }`
                }
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* PAGES */}
        <Routes>
          <Route path="/" element={<Landing dark={dark} />} />
          <Route path="/format" element={<HomePage />} />
          <Route path="/batch" element={<Batch />} />
          <Route path="/history" element={<History />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>

        {/* FOOTER */}
        <footer className="text-center py-8 text-xs text-slate-400 dark:text-slate-600 border-t border-slate-100 dark:border-slate-800 mt-8">
          ManuscriptAI
        </footer>

        {/* AI CHAT FLOATING */}
        <AIChat dark={dark} />
      </div>
    </BrowserRouter>
  );
}
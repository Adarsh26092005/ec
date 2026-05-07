import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import CountUpLib from 'react-countup';
const CountUp = CountUpLib.default || CountUpLib;
import { TrendingUp, FileText, Layers, Clock } from 'lucide-react';
import { getHistory } from '../utils/api';

const COLORS = ['#6366f1', '#8b5cf6', '#f59e0b', '#ef4444', '#10b981'];

export default function Analytics() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getHistory().then(d => {
            setHistory(d.history || []);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    // Build stats from history
    const totalFormatted = history.length;
    const totalChanges = history.reduce((a, h) => a + (h.stats?.changes || 0), 0);
    const totalSections = history.reduce((a, h) => a + (h.stats?.sections || 0), 0);
    const totalTables = history.reduce((a, h) => a + (h.stats?.tables || 0), 0);

    // Template usage pie data
    const templateCounts = history.reduce((acc, h) => {
        acc[h.template] = (acc[h.template] || 0) + 1;
        return acc;
    }, {});
    const pieData = Object.entries(templateCounts).map(([name, value]) => ({ name: name.toUpperCase(), value }));

    // Daily activity bar data
    const dailyCounts = history.reduce((acc, h) => {
        const date = new Date(h.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
        acc[date] = (acc[date] || 0) + 1;
        return acc;
    }, {});
    const barData = Object.entries(dailyCounts).slice(-7).map(([date, count]) => ({ date, count }));

    // Changes over time line data
    const lineData = history.slice(-10).map((h, i) => ({
        name: `#${i + 1}`,
        changes: h.stats?.changes || 0,
        sections: h.stats?.sections || 0,
    }));

    // Dummy data if no history yet
    const demoBar = [
        { date: 'Mon', count: 3 },
        { date: 'Tue', count: 5 },
        { date: 'Wed', count: 2 },
        { date: 'Thu', count: 8 },
        { date: 'Fri', count: 6 },
        { date: 'Sat', count: 4 },
        { date: 'Sun', count: 7 },
    ];

    const demoPie = [
        { name: 'IEEE', value: 12 },
        { name: 'APA', value: 8 },
        { name: 'SPRINGER', value: 5 },
        { name: 'ELSEVIER', value: 3 },
    ];

    const demoLine = [
        { name: '#1', changes: 45, sections: 5 },
        { name: '#2', changes: 72, sections: 7 },
        { name: '#3', changes: 38, sections: 4 },
        { name: '#4', changes: 95, sections: 9 },
        { name: '#5', changes: 61, sections: 6 },
        { name: '#6', changes: 84, sections: 8 },
    ];

    const STAT_CARDS = [
        {
            icon: <FileText className="w-6 h-6" />,
            label: 'Total Formatted',
            value: totalFormatted || 28,
            color: 'text-indigo-600 dark:text-indigo-400',
            bg: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-800',
            iconBg: 'bg-indigo-100 dark:bg-indigo-900'
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            label: 'Total Changes Applied',
            value: totalChanges || 1847,
            color: 'text-purple-600 dark:text-purple-400',
            bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-800',
            iconBg: 'bg-purple-100 dark:bg-purple-900'
        },
        {
            icon: <Layers className="w-6 h-6" />,
            label: 'Sections Formatted',
            value: totalSections || 214,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-800',
            iconBg: 'bg-blue-100 dark:bg-blue-900'
        },
        {
            icon: <Clock className="w-6 h-6" />,
            label: 'Tables Formatted',
            value: totalTables || 89,
            color: 'text-orange-600 dark:text-orange-400',
            bg: 'bg-orange-50 dark:bg-orange-950/40 border-orange-100 dark:border-orange-800',
            iconBg: 'bg-orange-100 dark:bg-orange-900'
        },
    ];

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col gap-6">

            {/* HEADER */}
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full text-sm font-semibold mb-3">
                    <TrendingUp className="w-4 h-4" />
                    Analytics Dashboard
                </div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-1">
                    Formatting Statistics
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {history.length > 0 ? 'Based on your actual formatting history' : 'Demo data — start formatting to see your real stats'}
                </p>
            </motion.div>

            {/* STAT CARDS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {STAT_CARDS.map((s, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`${s.bg} rounded-2xl border p-4 flex flex-col gap-3`}
                    >
                        <div className={`w-10 h-10 ${s.iconBg} rounded-xl flex items-center justify-center ${s.color}`}>
                            {s.icon}
                        </div>
                        <div>
                            <div className={`text-3xl font-black ${s.color}`}>
                                <CountUp end={s.value} duration={2} separator="," />
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                                {s.label}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* CHARTS ROW 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                {/* BAR CHART */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
                >
                    <h3 className="font-bold text-slate-800 dark:text-white mb-1">Daily Activity</h3>
                    <p className="text-xs text-slate-400 mb-4">Manuscripts formatted per day</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={barData.length > 0 ? barData : demoBar}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                            <Tooltip
                                contentStyle={{
                                    background: '#1e293b',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontSize: '12px'
                                }}
                            />
                            <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} name="Manuscripts" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* PIE CHART */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
                >
                    <h3 className="font-bold text-slate-800 dark:text-white mb-1">Template Usage</h3>
                    <p className="text-xs text-slate-400 mb-4">Which templates are used most</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={pieData.length > 0 ? pieData : demoPie}
                                cx="50%"
                                cy="50%"
                                innerRadius={50}
                                outerRadius={80}
                                paddingAngle={4}
                                dataKey="value"
                            >
                                {(pieData.length > 0 ? pieData : demoPie).map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    background: '#1e293b',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontSize: '12px'
                                }}
                            />
                            <Legend
                                iconType="circle"
                                iconSize={8}
                                formatter={(val) => <span style={{ fontSize: 11, color: '#94a3b8' }}>{val}</span>}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* LINE CHART */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm"
            >
                <h3 className="font-bold text-slate-800 dark:text-white mb-1">Changes Over Time</h3>
                <p className="text-xs text-slate-400 mb-4">Changes applied and sections detected per manuscript</p>
                <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={lineData.length > 0 ? lineData : demoLine}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <Tooltip
                            contentStyle={{
                                background: '#1e293b',
                                border: 'none',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '12px'
                            }}
                        />
                        <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(val) => <span style={{ fontSize: 11, color: '#94a3b8' }}>{val}</span>}
                        />
                        <Line type="monotone" dataKey="changes" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} name="Changes" />
                        <Line type="monotone" dataKey="sections" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4 }} name="Sections" />
                    </LineChart>
                </ResponsiveContainer>
            </motion.div>

            {/* TIME SAVED */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center gap-6"
            >
                <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-black mb-1">Time Saved </h3>
                    <p className="text-slate-400 text-sm">
                        Manual formatting takes 4–6 hours per manuscript. ManuscriptAI does it in 30 seconds.
                    </p>
                </div>
                <div className="flex gap-6 text-center">
                    <div>
                        <div className="text-4xl font-black text-indigo-400">
                            <CountUp end={totalFormatted ? totalFormatted * 5 : 140} duration={2.5} />h
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Hours saved</div>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-cyan-400">
                            ₹<CountUp end={totalFormatted ? totalFormatted * 60 : 1680} duration={2.5} separator="," />
                        </div>
                        <div className="text-xs text-slate-400 mt-1">Cost saved</div>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
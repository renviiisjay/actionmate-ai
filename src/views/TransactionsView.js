import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Search, AlertTriangle, Trash2, Plus, TrendingDown, TrendingUp, Receipt } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
export const TransactionsView = ({ onOpenAdd }) => {
    const { transactions, deleteTransaction } = useFinancial();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedType, setSelectedType] = useState('All');
    const [onlyAnomalies, setOnlyAnomalies] = useState(false);
    const categories = [
        'All',
        'Food & Dining',
        'Housing & Rent',
        'Freelance / Income',
        'Shopping',
        'Education & Books',
        'Entertainment',
        'Transport',
        'Investments',
        'Health & Fitness'
    ];
    const filteredTransactions = transactions.filter((tx) => {
        const matchesSearch = tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tx.account.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tx.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
        const matchesType = selectedType === 'All' || tx.type === selectedType;
        const matchesAnomaly = !onlyAnomalies || tx.isAnomaly === true;
        return matchesSearch && matchesCategory && matchesType && matchesAnomaly;
    });
    const totalFilteredExpense = filteredTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    const totalFilteredIncome = filteredTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    return (_jsxs("div", { className: "space-y-6 pb-12", children: [_jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [_jsxs("div", { children: [_jsxs("h2", { className: "text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2", children: [_jsx(Receipt, { className: "w-6 h-6 text-purple-400" }), _jsx("span", { children: "Transaction Management & Anomaly Audit" })] }), _jsx("p", { className: "text-xs md:text-sm text-slate-400", children: "Real-time multi-account ledger with automated outlier flagging and category tagging" })] }), _jsxs("div", { className: "flex items-center gap-2.5", children: [_jsxs("button", { onClick: () => setOnlyAnomalies(!onlyAnomalies), className: `px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${onlyAnomalies
                                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white'}`, children: [_jsx(AlertTriangle, { className: "w-3.5 h-3.5 text-amber-400" }), _jsxs("span", { children: ["Only Anomalies (", transactions.filter(t => t.isAnomaly).length, ")"] })] }), _jsxs("button", { onClick: onOpenAdd, className: "px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition cursor-pointer", children: [_jsx(Plus, { className: "w-4 h-4" }), _jsx("span", { children: "Log Transaction" })] })] })] }), _jsxs("div", { className: "p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4", children: [_jsxs("div", { className: "relative flex-1", children: [_jsx(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" }), _jsx("input", { type: "text", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), placeholder: "Search by vendor, account, or notes...", className: "w-full bg-slate-800/80 border border-slate-700/60 rounded-xl pl-10 pr-4 py-2 text-xs md:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-500" })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx("select", { value: selectedCategory, onChange: (e) => setSelectedCategory(e.target.value), className: "bg-slate-800/80 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer", children: categories.map((c) => (_jsx("option", { value: c, className: "bg-slate-900 text-white", children: c === 'All' ? 'All Categories' : c }, c))) }), _jsx("div", { className: "flex rounded-xl bg-slate-800/80 border border-slate-700/60 p-0.5 text-xs", children: ['All', 'expense', 'income'].map((type) => (_jsx("button", { onClick: () => setSelectedType(type), className: `px-3 py-1.5 rounded-lg font-medium capitalize transition cursor-pointer ${selectedType === type
                                        ? 'bg-purple-600 text-white font-semibold shadow-sm'
                                        : 'text-slate-400 hover:text-white'}`, children: type }, type))) })] })] }), _jsxs("div", { className: "flex items-center gap-4 text-xs font-mono text-slate-400 px-1", children: [_jsxs("span", { children: ["Showing ", _jsx("strong", { className: "text-white", children: filteredTransactions.length }), " records"] }), _jsx("span", { children: "\u2022" }), _jsxs("span", { className: "text-emerald-400", children: ["Inflow: +\u20B9", totalFilteredIncome.toLocaleString('en-IN')] }), _jsx("span", { children: "\u2022" }), _jsxs("span", { className: "text-rose-400", children: ["Outflow: -\u20B9", totalFilteredExpense.toLocaleString('en-IN')] })] }), _jsx("div", { className: "rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl overflow-hidden shadow-xl", children: _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full text-left text-xs md:text-sm", children: [_jsx("thead", { className: "bg-slate-800/50 border-b border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-400", children: _jsxs("tr", { children: [_jsx("th", { className: "py-3 px-4", children: "Transaction / Vendor" }), _jsx("th", { className: "py-3 px-4", children: "Category" }), _jsx("th", { className: "py-3 px-4", children: "Account / Rail" }), _jsx("th", { className: "py-3 px-4", children: "Date" }), _jsx("th", { className: "py-3 px-4 text-right", children: "Amount (\u20B9)" }), _jsx("th", { className: "py-3 px-4 text-center", children: "Action" })] }) }), _jsx("tbody", { className: "divide-y divide-slate-800/60", children: filteredTransactions.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: 6, className: "text-center py-12 text-slate-400 text-sm", children: "No transactions match the selected filter. Try relaxing search criteria." }) })) : (filteredTransactions.map((tx) => (_jsxs("tr", { className: `hover:bg-slate-800/40 transition group ${tx.isAnomaly ? 'bg-amber-950/10' : ''}`, children: [_jsx("td", { className: "py-3.5 px-4", children: _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${tx.type === 'income'
                                                            ? 'bg-emerald-500/10 text-emerald-400'
                                                            : tx.isAnomaly
                                                                ? 'bg-amber-500/10 text-amber-400'
                                                                : 'bg-slate-800 text-slate-300'}`, children: tx.type === 'income' ? (_jsx(TrendingUp, { className: "w-4 h-4" })) : (_jsx(TrendingDown, { className: "w-4 h-4" })) }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-white group-hover:text-purple-300 transition", children: tx.title }), tx.isAnomaly && (_jsxs("div", { className: "flex items-center gap-1.5 mt-1 text-[11px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 max-w-fit", children: [_jsx(AlertTriangle, { className: "w-3 h-3 shrink-0" }), _jsx("span", { children: tx.anomalyReason || 'Anomaly detected' })] }))] })] }) }), _jsx("td", { className: "py-3.5 px-4", children: _jsx("span", { className: "px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700/60 text-slate-300 text-xs", children: tx.category }) }), _jsx("td", { className: "py-3.5 px-4 text-slate-300 font-mono text-xs", children: tx.account }), _jsx("td", { className: "py-3.5 px-4 text-slate-400 font-mono text-xs", children: tx.date }), _jsx("td", { className: "py-3.5 px-4 text-right font-mono font-bold", children: _jsxs("span", { className: tx.type === 'income' ? 'text-emerald-400' : 'text-slate-100', children: [tx.type === 'income' ? '+' : '−', "\u20B9", tx.amount.toLocaleString('en-IN')] }) }), _jsx("td", { className: "py-3.5 px-4 text-center", children: _jsx("button", { onClick: () => deleteTransaction(tx.id), className: "p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition cursor-pointer", title: "Delete transaction", children: _jsx(Trash2, { className: "w-4 h-4" }) }) })] }, tx.id)))) })] }) }) })] }));
};

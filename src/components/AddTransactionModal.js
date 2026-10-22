import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { X } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
export const AddTransactionModal = ({ isOpen, onClose }) => {
    const { addTransaction } = useFinancial();
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('Food & Dining');
    const [account, setAccount] = useState('UPI / GPay');
    if (!isOpen)
        return null;
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !amount)
            return;
        const parsedAmount = parseFloat(amount);
        // Check if this looks like an anomaly (> ₹1200 on dining, or > ₹4000 on shopping)
        let isAnomaly = false;
        let anomalyReason = '';
        if (category === 'Food & Dining' && parsedAmount > 1200) {
            isAnomaly = true;
            anomalyReason = 'High single meal ticket size (> ₹1,200)';
        }
        else if (category === 'Shopping' && parsedAmount > 4000) {
            isAnomaly = true;
            anomalyReason = 'Significant shopping expenditure flagged for review';
        }
        addTransaction({
            title,
            amount: parsedAmount,
            type,
            category,
            account,
            date: new Date().toISOString().split('T')[0],
            status: 'completed',
            isAnomaly,
            anomalyReason,
        });
        onClose();
        setTitle('');
        setAmount('');
    };
    return (_jsx("div", { className: "fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4", children: _jsxs("div", { className: "bg-[#0f172a] border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative", children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-base font-bold text-white", children: "Log New Transaction" }), _jsx("p", { className: "text-xs text-slate-400", children: "ActionMate Sentinel audits every entry for anomalies" })] }), _jsx("button", { onClick: onClose, className: "text-slate-400 hover:text-white p-1", children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { className: "flex rounded-xl bg-slate-850 bg-slate-800 p-1", children: [_jsx("button", { type: "button", onClick: () => setType('expense'), className: `flex-1 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${type === 'expense'
                                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                                        : 'text-slate-400'}`, children: "Outflow / Expense" }), _jsx("button", { type: "button", onClick: () => setType('income'), className: `flex-1 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${type === 'income'
                                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                        : 'text-slate-400'}`, children: "Inflow / Income" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-medium text-slate-300 mb-1", children: "Title / Description" }), _jsx("input", { type: "text", required: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "e.g. Blue Tokai Coffee, Hackathon Stipend", className: "w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-purple-500" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-xs font-medium text-slate-300 mb-1", children: "Amount (\u20B9)" }), _jsx("input", { type: "number", required: true, min: "1", step: "any", value: amount, onChange: (e) => setAmount(e.target.value), placeholder: "450", className: "w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white font-mono focus:outline-none focus:border-purple-500" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-medium text-slate-300 mb-1", children: "Account" }), _jsxs("select", { value: account, onChange: (e) => setAccount(e.target.value), className: "w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer", children: [_jsx("option", { value: "UPI / GPay", children: "UPI / GPay" }), _jsx("option", { value: "HDFC Bank", children: "HDFC Bank" }), _jsx("option", { value: "ICICI Savings", children: "ICICI Savings" }), _jsx("option", { value: "Cash / Pocket", children: "Cash / Pocket" })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-xs font-medium text-slate-300 mb-1", children: "Category" }), _jsxs("select", { value: category, onChange: (e) => setCategory(e.target.value), className: "w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer", children: [_jsx("option", { value: "Food & Dining", children: "Food & Dining" }), _jsx("option", { value: "Housing & Rent", children: "Housing & Rent" }), _jsx("option", { value: "Shopping", children: "Shopping" }), _jsx("option", { value: "Education & Books", children: "Education & Books" }), _jsx("option", { value: "Entertainment", children: "Entertainment" }), _jsx("option", { value: "Transport", children: "Transport" }), _jsx("option", { value: "Health & Fitness", children: "Health & Fitness" }), _jsx("option", { value: "Investments", children: "Investments" }), _jsx("option", { value: "Freelance / Income", children: "Freelance / Income" })] })] }), _jsxs("div", { className: "pt-2 flex items-center justify-end gap-2", children: [_jsx("button", { type: "button", onClick: onClose, className: "px-4 py-2 text-xs text-slate-400 hover:text-white", children: "Cancel" }), _jsx("button", { type: "submit", className: "px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition shadow-md shadow-purple-600/30", children: "Log Record" })] })] })] }) }));
};

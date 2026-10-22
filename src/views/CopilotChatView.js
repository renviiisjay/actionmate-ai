import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, ArrowRight, Zap, Copy, Check } from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
export const CopilotChatView = () => {
    const { profile, transactions, generateAutonomousPlan, setActiveTab } = useFinancial();
    const [messages, setMessages] = useState([
        {
            id: 'msg-welcome',
            sender: 'copilot',
            text: `Hello ${profile.name}! I'm **ActionMate Copilot**, your real-time financial co-strategist. I continuously scan your cash inflows, subscriptions, and dining patterns.

Currently, your monthly savings rate is **${profile.savingsRate}%** (₹${profile.monthlySavings.toLocaleString('en-IN')}). What would you like to explore today?`,
            timestamp: 'Just now',
            suggestedPrompts: [
                'Analyze my top spending leaks this month',
                'Help me save ₹5,000 this month',
                'Should I increase my Zerodha Nifty SIP?',
                'Why was my Swiggy order flagged as an anomaly?'
            ]
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [copiedId, setCopiedId] = useState(null);
    const messagesEndRef = useRef(null);
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);
    const handleCopy = (id, text) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };
    const handleSendMessage = (textToSend) => {
        const text = textToSend || inputValue.trim();
        if (!text)
            return;
        const userMessage = {
            id: `user-${Date.now()}`,
            sender: 'user',
            text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, userMessage]);
        if (!textToSend)
            setInputValue('');
        setIsTyping(true);
        // Simulate AI Copilot intelligent reasoning response
        setTimeout(() => {
            const lower = text.toLowerCase();
            let botResponse = {};
            if (lower.includes('save') && (lower.includes('5000') || lower.includes('5,000') || lower.includes('month') || lower.includes('plan'))) {
                const createdPlan = generateAutonomousPlan(text);
                botResponse = {
                    text: `🎯 **Autonomous Strategy Formulated!** 

I analyzed your October cash outflows and generated a 3-point action plan to save **₹${createdPlan.targetSavings.toLocaleString('en-IN')}**:

1. **Pause Inactive Streaming** (Netflix 4K): saves ₹649
2. **Cap Late-night Swiggy/Zomato to ₹350/day**: saves ~₹2,850
3. **Auto-sweep Roundups to Liquid Emergency Vault**: yields ~₹1,550

*Safety note: ActionMate never executes debit or lock orders without your explicit tap approval.*`,
                    suggestedPrompts: [
                        'Open Autonomous Action Agent workspace',
                        'Can we push this target to ₹8,000?',
                        'What is my projected 6-month buffer?'
                    ],
                    actionPlanTrigger: createdPlan,
                };
            }
            else if (lower.includes('leak') || lower.includes('spending') || lower.includes('analyze')) {
                const diningTotal = transactions
                    .filter(t => t.category === 'Food & Dining')
                    .reduce((sum, t) => sum + t.amount, 0);
                botResponse = {
                    text: `🔍 **Spending Leak Audit for October:**

1. **Food & Dining Run-rate:** You've spent **₹${diningTotal.toLocaleString('en-IN')}** across 12 days. At this pace, you'll hit ~₹18,000 against your ₹10,000 target.
2. **Zombie Subscription:** **Netflix 4K (₹649)** auto-debited on Oct 6 with 0 watch hours.
3. **Impulse Spike:** Zara festive sale order of **₹4,890** was classified as an anomaly compared to your historical clothing baseline.

💡 *Recommendation:* You can safely redeploy ₹3,500 from food takeouts into your **MacBook M3 Pro Goal** without impacting everyday comfort.`,
                    suggestedPrompts: [
                        'Create action plan to cut dining by 35%',
                        'Show my top 3 categories',
                        'How much runway do I have?'
                    ]
                };
            }
            else if (lower.includes('sip') || lower.includes('zerodha') || lower.includes('invest')) {
                botResponse = {
                    text: `📈 **Investment Evaluation:**

Your current monthly SIP is **₹3,500** into Nifty 50 Index. Given your monthly surplus of **₹${profile.monthlySavings.toLocaleString('en-IN')}**, your investment-to-savings ratio is **21%**.

Recommendation:
- Maintain **₹48,500** in your emergency buffer (currently at 80% completion).
- Once the emergency fund hits **₹60,000**, you can comfortably hike your index SIP from **₹3,500 to ₹7,000/month**.
- Expected 10-year compounding at 12% CAGR would yield an additional **₹4.8 Lakhs**.`,
                    suggestedPrompts: [
                        'Simulate compound interest over 5 years',
                        'Help me save ₹5,000 this month',
                        'Review my emergency fund'
                    ]
                };
            }
            else if (lower.includes('anomaly') || lower.includes('swiggy')) {
                botResponse = {
                    text: `⚠️ **Transaction Anomaly Explanation:**

On **Oct 12**, a transaction of **₹1,450 at Swiggy Gourmet** was flagged because:
- Your median food order amount is **₹380**.
- The time of transaction (11:42 PM) coincided with surge platform delivery fee.
- This single order represented **18%** of your total monthly food budget.

Would you like me to set a temporary notification trigger whenever a dining debit exceeds ₹500?`,
                    suggestedPrompts: [
                        'Yes, set a ₹500 dining alert',
                        'Ignore this anomaly',
                        'Show other flagged transactions'
                    ]
                };
            }
            else {
                botResponse = {
                    text: `Got it! I am running predictive checks across your financial profile. 

Key Metrics:
- **Available Balance:** ₹${profile.totalBalance.toLocaleString('en-IN')}
- **Emergency Runway:** ${profile.safetyNetDays} days of basic living expenses covered.
- **Credit Health:** 785 (Excellent)

You can ask me to draft actionable budget plans, evaluate upcoming purchases, or simulate your savings roadmap anytime!`,
                    suggestedPrompts: [
                        'Help me save ₹5,000 this month',
                        'Analyze my top spending leaks this month',
                        'Review my savings goals'
                    ]
                };
            }
            setMessages(prev => [
                ...prev,
                {
                    id: `bot-${Date.now()}`,
                    sender: 'copilot',
                    text: botResponse.text || '',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    suggestedPrompts: botResponse.suggestedPrompts,
                    actionPlanTrigger: botResponse.actionPlanTrigger,
                }
            ]);
            setIsTyping(false);
        }, 900);
    };
    return (_jsxs("div", { className: "h-[calc(100vh-130px)] flex flex-col rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl overflow-hidden shadow-2xl", children: [_jsxs("div", { className: "p-4 border-b border-slate-800/80 bg-slate-900/80 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-600/30", children: _jsx(Bot, { className: "w-5 h-5" }) }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("h2", { className: "text-base font-bold text-white", children: "ActionMate AI Copilot" }), _jsxs("span", { className: "text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1", children: [_jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }), " Online"] })] }), _jsx("p", { className: "text-xs text-slate-400", children: "Autonomous reasoning tuned for Indian student & young professional finances" })] })] }), _jsx("div", { className: "hidden sm:flex items-center gap-2 text-xs text-slate-400", children: _jsx("span", { className: "font-mono bg-slate-800 px-2.5 py-1 rounded border border-slate-700/60", children: "\u20B9 Model: FinGPT-Turbo" }) })] }), _jsxs("div", { className: "flex-1 overflow-y-auto p-4 md:p-6 space-y-5", children: [messages.map((msg) => {
                        const isUser = msg.sender === 'user';
                        return (_jsxs("div", { className: `flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`, children: [_jsx("div", { className: `w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${isUser
                                        ? 'bg-gradient-to-tr from-purple-500 to-pink-500 text-white'
                                        : 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'}`, children: isUser ? _jsx(User, { className: "w-4 h-4" }) : _jsx(Sparkles, { className: "w-4 h-4" }) }), _jsxs("div", { className: `space-y-2 max-w-[85%] md:max-w-[78%]`, children: [_jsxs("div", { className: `p-4 rounded-2xl text-sm leading-relaxed ${isUser
                                                ? 'bg-purple-600 text-white rounded-tr-none shadow-md shadow-purple-600/20'
                                                : 'bg-slate-800/80 text-slate-200 border border-slate-700/60 rounded-tl-none'}`, children: [_jsx("div", { className: "whitespace-pre-line prose prose-invert text-sm max-w-none", children: msg.text }), msg.actionPlanTrigger && (_jsxs("div", { className: "mt-4 p-3 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200", children: [_jsxs("div", { className: "flex items-center justify-between mb-2", children: [_jsxs("span", { className: "text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-cyan-300", children: [_jsx(Zap, { className: "w-3.5 h-3.5 fill-current" }), " Action Plan Generated"] }), _jsxs("span", { className: "text-xs font-mono font-bold text-emerald-400", children: ["\u20B9", msg.actionPlanTrigger.targetSavings.toLocaleString('en-IN'), " Target"] })] }), _jsx("p", { className: "text-xs text-slate-300 mb-2", children: "3 steps are waiting in your Action Agent queue with human-in-the-loop safety." }), _jsxs("button", { onClick: () => setActiveTab('action-agent'), className: "w-full py-1.5 px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer", children: [_jsx("span", { children: "Open Autonomous Execution Desk" }), _jsx(ArrowRight, { className: "w-3.5 h-3.5" })] })] })), _jsxs("div", { className: "flex items-center justify-between mt-2 pt-2 border-t border-white/10 text-[10px] text-slate-400", children: [_jsx("span", { children: msg.timestamp }), !isUser && (_jsxs("button", { onClick: () => handleCopy(msg.id, msg.text), className: "hover:text-white transition flex items-center gap-1", children: [copiedId === msg.id ? (_jsx(Check, { className: "w-3 h-3 text-emerald-400" })) : (_jsx(Copy, { className: "w-3 h-3" })), _jsx("span", { children: copiedId === msg.id ? 'Copied' : 'Copy' })] }))] })] }), msg.suggestedPrompts && (_jsx("div", { className: "flex flex-wrap gap-1.5 pt-1", children: msg.suggestedPrompts.map((prompt, idx) => (_jsxs("button", { onClick: () => handleSendMessage(prompt), className: "text-xs px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 hover:border-purple-400 transition cursor-pointer flex items-center gap-1", children: [_jsx("span", { children: prompt }), _jsx(ArrowRight, { className: "w-2.5 h-2.5 opacity-60" })] }, idx))) }))] })] }, msg.id));
                    }), isTyping && (_jsxs("div", { className: "flex gap-3 max-w-lg", children: [_jsx("div", { className: "w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center", children: _jsx(Bot, { className: "w-4 h-4 animate-spin" }) }), _jsxs("div", { className: "p-3.5 rounded-2xl rounded-tl-none bg-slate-800/80 border border-slate-700/60 text-slate-300 text-xs flex items-center gap-2", children: [_jsxs("span", { className: "flex gap-1", children: [_jsx("span", { className: "w-2 h-2 rounded-full bg-purple-400 animate-bounce" }), _jsx("span", { className: "w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" }), _jsx("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" })] }), _jsx("span", { children: "ActionMate Copilot is reasoning through transactions..." })] })] })), _jsx("div", { ref: messagesEndRef })] }), _jsxs("div", { className: "p-4 border-t border-slate-800/80 bg-slate-900/90", children: [_jsxs("form", { onSubmit: (e) => {
                            e.preventDefault();
                            handleSendMessage();
                        }, className: "flex items-center gap-2", children: [_jsx("input", { type: "text", value: inputValue, onChange: (e) => setInputValue(e.target.value), placeholder: "Ask financial advice or type 'Help me save \u20B95,000 this month'...", className: "flex-1 bg-slate-800/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition" }), _jsx("button", { type: "submit", disabled: !inputValue.trim(), className: "p-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium shadow-md shadow-purple-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer", children: _jsx(Send, { className: "w-4 h-4" }) })] }), _jsxs("div", { className: "flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1", children: [_jsx("span", { children: "\uD83D\uDD12 End-to-end client simulated \u2022 Read-only advisory mode" }), _jsx("span", { children: "Explicit biometric/tap required for any action plan" })] })] })] }));
};

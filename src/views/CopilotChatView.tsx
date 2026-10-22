import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  ArrowRight, 
  Zap,
  Copy,
  Check
} from 'lucide-react';
import { useFinancial } from '../context/FinancialContext';
import { ChatMessage } from '../types';

export const CopilotChatView: React.FC = () => {
  const { profile, transactions, generateAutonomousPlan, setActiveTab } = useFinancial();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'copilot',
      text: `Hello! I'm **ActionMate Copilot**, your real-time AI financial copilot.

I can help analyze spending patterns, detect recurring cost leaks, simulate savings, and answer personal finance queries.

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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const lower = text.toLowerCase();
      let botResponse: Partial<ChatMessage> = {};

      if (lower.includes('save') && (lower.includes('5000') || lower.includes('5,000') || lower.includes('month') || lower.includes('plan'))) {
        const createdPlan = generateAutonomousPlan(text);
        botResponse = {
          text: `🎯 **Autonomous Strategy Formulated!** 

I analyzed your monthly outflows and generated a 3-point plan to save **₹${createdPlan.targetSavings.toLocaleString('en-IN')}**:

1. **Pause Inactive Streaming** (Netflix 4K): saves ₹649
2. **Cap Late-night Swiggy/Zomato orders to ₹350/day**: saves ~₹2,850
3. **Auto-sweep Roundups to Liquid Emergency Vault**: yields ~₹1,550

*Safety Note: ActionMate never executes debit or lock orders without your explicit button confirmation.*`,
          suggestedPrompts: [
            'Open Autonomous Action Agent workspace',
            'Can we push this target to ₹8,000?',
            'What is my projected 6-month buffer?'
          ],
          actionPlanTrigger: createdPlan,
        };
      } else if (lower.includes('leak') || lower.includes('spending') || lower.includes('analyze')) {
        const diningTotal = transactions
          .filter(t => t.category === 'Food & Dining')
          .reduce((sum, t) => sum + t.amount, 0);

        botResponse = {
          text: `🔍 **Spending Leak Audit:**

1. **Food & Dining Run-rate:** You've spent **₹${diningTotal.toLocaleString('en-IN')}** across recent days. At this pace, food orders could exceed your target allocation.
2. **Zombie Subscription:** **Netflix 4K (₹649)** recurring charge detected with low activity.
3. **Outlier Spike:** Zara retail order of **₹4,890** was classified as an anomaly compared to standard monthly baselines.

💡 *Recommendation:* You can reallocate ~₹3,500 from discretionary takeout into your savings goals without impacting everyday convenience.`,
          suggestedPrompts: [
            'Create action plan to cut dining by 35%',
            'Show my top 3 categories',
            'How much runway do I have?'
          ]
        };
      } else if (lower.includes('sip') || lower.includes('zerodha') || lower.includes('invest')) {
        botResponse = {
          text: `📈 **Investment Evaluation:**

Your current monthly SIP is **₹3,500** into Nifty 50 Index. Given your monthly surplus of **₹${profile.monthlySavings.toLocaleString('en-IN')}**, your investment-to-savings ratio is **21%**.

Recommendation:
- Maintain **₹48,500** in your emergency buffer.
- Once the emergency buffer hits **₹60,000**, you can comfortably hike your index SIP from **₹3,500 to ₹7,000/month**.
- 10-year compounding at 12% CAGR yields significant wealth accumulation.`,
          suggestedPrompts: [
            'Help me save ₹5,000 this month',
            'Review my emergency fund'
          ]
        };
      } else if (lower.includes('anomaly') || lower.includes('swiggy')) {
        botResponse = {
          text: `⚠️ **Transaction Anomaly Explanation:**

The transaction of **₹1,450 at Swiggy Gourmet** was flagged because:
- Your median food order amount is **₹380**.
- The time coincided with surge delivery fees.
- This single order represented **18%** of your monthly food budget.

You can set a temporary notification trigger whenever a dining debit exceeds ₹500 in the Alerts tab.`,
          suggestedPrompts: [
            'Set dining alert',
            'Show other flagged transactions'
          ]
        };
      } else {
        botResponse = {
          text: `I am running automated checks across your workspace data.

Current Status:
- **Available Balance:** ₹${profile.totalBalance.toLocaleString('en-IN')}
- **Emergency Runway:** ${profile.safetyNetDays} days of basic living expenses covered.
- **Credit Health:** 785 (Excellent)

You can ask me to draft actionable budget plans, evaluate upcoming purchases, or simulate your savings roadmap anytime!`,
          suggestedPrompts: [
            'Help me save ₹5,000 this month',
            'Analyze my top spending leaks this month'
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
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-130px)] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      {/* Copilot Header */}
      <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700 shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">AI Financial Copilot</h2>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive financial intelligence and scenario planning
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-mono bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
          ₹ Currency: INR
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5 bg-slate-50/50">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                  isUser
                    ? 'bg-purple-600 text-white'
                    : 'bg-white border border-slate-200 text-purple-700 shadow-xs'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>

              <div className="space-y-2 max-w-[85%] md:max-w-[78%]">
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-purple-600 text-white rounded-tr-none shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-line text-sm max-w-none">
                    {msg.text}
                  </div>

                  {/* Action Plan Trigger Card */}
                  {msg.actionPlanTrigger && (
                    <div className="mt-4 p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-900">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 text-purple-700">
                          <Zap className="w-3.5 h-3.5 fill-current" /> Action Plan Generated
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-700">
                          ₹{msg.actionPlanTrigger.targetSavings.toLocaleString('en-IN')} Target
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mb-2.5">
                        3 steps are waiting in your Action Agent queue with human confirmation safety.
                      </p>
                      <button
                        onClick={() => setActiveTab('action-agent')}
                        className="w-full py-2 px-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                      >
                        <span>Open Action Agent Workspace</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-400">
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-slate-700 transition flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Suggested Follow-up chips */}
                {msg.suggestedPrompts && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(prompt)}
                        className="text-xs px-2.5 py-1 rounded-full bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 font-medium transition cursor-pointer shadow-2xs flex items-center gap-1"
                      >
                        <span>{prompt}</span>
                        <ArrowRight className="w-2.5 h-2.5 opacity-60" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 max-w-lg">
            <div className="w-8 h-8 rounded-xl bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl rounded-tl-none bg-white border border-slate-200 text-slate-600 text-xs flex items-center gap-2 shadow-xs">
              <span className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce [animation-delay:0.4s]" />
              </span>
              <span>ActionMate Copilot is analyzing your query...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a financial question or type 'Help me save ₹5,000 this month'..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white transition"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 px-1">
          <span>🔒 Sandbox demonstration • Simulated AI advisory</span>
          <span>Requires explicit confirmation for actions</span>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import { Send, FileText, Bot, User, CornerDownLeft, Sparkles, CheckCircle } from 'lucide-react';

export default function KnowledgeChatDemo() {
  const documents = [
    { name: 'Employee Onboarding SOP v2.pdf', size: '1.2 MB', date: 'Oct 12, 2025' },
    { name: 'Sales Process Playbook.pdf', size: '2.4 MB', date: 'Nov 03, 2025' },
    { name: 'Refund & Returns Policy.pdf', size: '840 KB', date: 'Jul 28, 2025' },
    { name: 'IT Security Guidelines.pdf', size: '1.6 MB', date: 'Sep 15, 2025' },
  ];

  const suggestedQuestions = [
    "What's the process for issuing a refund over $500?",
    "Who approves new vendor onboarding?",
    "What's our password rotation policy?",
    "What's the first step after a new sales demo?",
  ];

  const mockAnswers = {
    "What's the process for issuing a refund over $500?": {
      answer: "Refunds exceeding $500 require a formal request submission via the internal Finance Refund Form. This request must be signed off and approved by the Department Head and the Finance Manager. Once approved, the refund is processed back to the customer's original payment method, taking approximately 5-7 business days to clear. Note: Partial refunds are not permitted for credit card orders over $500 without corporate controller approval.",
      source: "Refund & Returns Policy.pdf · Page 3",
      confidence: "high"
    },
    "Who approves new vendor onboarding?": {
      answer: "According to the onboarding SOP, the setup of a new vendor must go through a dual-approval process. First, the Procurement Lead must approve the commercial terms. Second, the Compliance Officer must verify the tax paperwork (W-9 / W-8BEN) and run a background vendor check. Once both approvals are logged in the ERP system, the accounting team is authorized to issue payments.",
      source: "Employee Onboarding SOP v2.pdf · Page 1",
      confidence: "high"
    },
    "What's our password rotation policy?": {
      answer: "Our security policy mandates that all corporate account passwords must be rotated every 90 days. The system will automatically lock access if the rotation is not completed within 5 days of expiration. New passwords must be at least 14 characters, cannot match any of the previous 10 passwords used, and must score 'Strong' on our security validator (requiring mixed case, numbers, and symbols).",
      source: "IT Security Guidelines.pdf · Page 2",
      confidence: "high"
    },
    "What's the first step after a new sales demo?": {
      answer: "Within 2 hours of wrapping up a sales demo, the account executive must update the HubSpot deal status to 'Demo Completed' and log the call notes. Following that, the rep must send a customized recap email to the prospect containing a link to the shared meeting workspace, a summary of requirements gathered, and a calendar invite for the next-step proposal review.",
      source: "Sales Process Playbook.pdf · Page 5",
      confidence: "high"
    }
  };

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your AI Knowledge Assistant. I have indexed your company's SOPs and manuals. Ask me any question, and I'll answer it with citations directly from your files.",
      time: '09:00 AM'
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (text) => {
    if (!text.trim() || isTyping) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage = { sender: 'user', text, time };
    setMessages((prev) => [...prev, userMessage]);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      const match = mockAnswers[text] || {
        answer: `I could not find an exact match for "${text}" in the indexed documents. Based on the IT Security Guidelines and SOPs, standard policies require you to check with your department manager or submit a support ticket via the IT Help Portal.`,
        source: "IT Security Guidelines.pdf · Section 4.2",
        confidence: "medium"
      };

      const botMessage = {
        sender: 'bot',
        text: match.answer,
        citation: match.source,
        confidence: match.confidence,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 2 — AI assistant that provides hallucination-free answers with precise document citations." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column: Loaded Documents (25%) */}
        <section className="lg:col-span-1 space-y-6">
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-md font-heading font-bold text-brand-warm-white">Loaded Documents</h2>
              <DemoDataBadge />
            </div>
            
            <p className="text-xs text-gray-400 mb-4">The following files are stored in the vector database and similarity-indexed.</p>

            <div className="space-y-3 flex-grow overflow-y-auto max-h-[350px] lg:max-h-none pr-1">
              {documents.map((doc, idx) => (
                <div key={idx} className="bg-brand-navy/60 border border-brand-slate/40 p-3.5 rounded-lg flex items-start gap-3 hover:border-brand-teal/40 transition-colors">
                  <div className="p-2 rounded bg-brand-slate/30 text-brand-teal mt-0.5">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-semibold text-brand-warm-white truncate" title={doc.name}>
                      {doc.name}
                    </h4>
                    <p className="text-[10px] text-gray-500 mt-1">{doc.size} · Indexed {doc.date}</p>
                    <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-brand-teal mt-2">
                      <CheckCircle className="h-3 w-3" /> INDEXED (pgvector)
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-brand-slate/60">
              <div className="p-3 bg-brand-teal/5 border border-brand-teal/10 rounded-lg text-[11px] text-brand-teal leading-relaxed">
                <strong>Vector DB Enabled:</strong> Uses OpenAI embedding models and pgvector cosine similarity lookup.
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Chat Interface (75%) */}
        <section className="lg:col-span-3 flex flex-col h-[600px] lg:h-auto bg-brand-navy-light/40 border border-brand-slate/60 rounded-xl shadow-lg overflow-hidden">
          
          {/* Chat Header */}
          <div className="px-6 py-4 bg-brand-slate/20 border-b border-brand-slate flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-brand-teal animate-pulse"></div>
              <h2 className="text-sm font-heading font-semibold text-brand-warm-white tracking-wide flex items-center gap-1.5">
                <Bot className="h-4 w-4 text-brand-teal" /> Ask Your Knowledge Base
              </h2>
            </div>
            <span className="text-xs text-gray-400 font-mono">Session: RAG-9481</span>
          </div>

          {/* Messages Area */}
          <div className="flex-grow p-6 overflow-y-auto space-y-4">
            {messages.map((msg, idx) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={idx} className={`flex gap-3 max-w-[85%] ${isBot ? '' : 'ml-auto flex-row-reverse'}`}>
                  
                  {/* Avatar */}
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${
                    isBot ? 'bg-brand-teal/10 border-brand-teal/30 text-brand-teal' : 'bg-brand-slate/40 border-brand-slate/80 text-brand-warm-white'
                  }`}>
                    {isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>

                  {/* Bubble */}
                  <div className="space-y-1.5">
                    <div className={`p-4 rounded-xl text-sm leading-relaxed ${
                      isBot 
                        ? 'bg-brand-slate/30 border border-brand-slate/50 text-brand-warm-white rounded-tl-none' 
                        : 'bg-brand-teal text-brand-navy font-medium rounded-tr-none'
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>

                    {/* Citations/Metadata for Bot */}
                    {isBot && msg.citation && (
                      <div className="flex items-center justify-between gap-4 px-2">
                        <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                          <Sparkles className="h-3 w-3 text-brand-teal" />
                          Source: <span className="text-brand-teal underline">{msg.citation}</span>
                        </span>
                        {msg.confidence && (
                          <span className="text-[9px] uppercase font-mono tracking-wider text-gray-400">
                            Confidence: {msg.confidence}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-brand-teal/10 border border-brand-teal/30 text-brand-teal">
                  <Bot className="h-4 w-4 animate-bounce" />
                </div>
                <div className="bg-brand-slate/30 border border-brand-slate/50 p-4 rounded-xl rounded-tl-none text-sm text-gray-400">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-brand-teal/65 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-brand-teal/65 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="h-2 w-2 rounded-full bg-brand-teal/65 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Questions */}
          <div className="px-6 py-3 border-t border-brand-slate/30 bg-brand-slate/5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-2">Suggested Queries</span>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  disabled={isTyping}
                  className="text-xs text-left bg-brand-navy/60 hover:bg-brand-slate border border-brand-slate/60 hover:border-brand-teal/40 px-3 py-1.5 rounded-full text-gray-300 hover:text-brand-teal transition-all disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-brand-navy border-t border-brand-slate flex gap-3 items-center">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputVal)}
              placeholder="Ask a question about your documents..."
              disabled={isTyping}
              className="flex-grow bg-brand-slate/20 border border-brand-slate rounded-lg px-4 py-3 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
            />
            <button
              onClick={() => handleSendMessage(inputVal)}
              disabled={!inputVal.trim() || isTyping}
              className="p-3 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy rounded-lg transition-colors shadow-md hover:shadow-brand-teal/20 disabled:opacity-50"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </div>

        </section>

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

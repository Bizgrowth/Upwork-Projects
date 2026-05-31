import React, { useState } from 'react';
import { Clipboard, ClipboardCheck, Sparkles } from 'lucide-react';
import DemoDataBadge from './DemoDataBadge';

export default function OutputCard({ title, body, subject, citation, isCode = false }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = subject ? `Subject: ${subject}\n\n${body}` : body;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-brand-navy-light/80 border border-brand-slate rounded-lg overflow-hidden shadow-lg shadow-black/30">
      {/* Card Header */}
      <div className="bg-brand-slate/40 border-b border-brand-slate py-3.5 px-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-teal" />
          <h3 className="text-sm font-heading font-semibold text-brand-warm-white tracking-wide">
            {title || 'AI Generated Response'}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <DemoDataBadge />
          <button
            onClick={handleCopy}
            className="p-1.5 rounded bg-brand-slate/60 hover:bg-brand-slate border border-brand-slate hover:border-brand-teal/40 text-gray-300 hover:text-brand-teal transition-all duration-200"
            title="Copy to Clipboard"
          >
            {copied ? <ClipboardCheck className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 space-y-4">
        {subject && (
          <div className="pb-3 border-b border-brand-slate/40">
            <span className="text-xs text-gray-500 font-mono block mb-1">Subject Line</span>
            <p className="text-sm font-semibold text-brand-warm-white">{subject}</p>
          </div>
        )}

        <div>
          <span className="text-xs text-gray-500 font-mono block mb-1">Email / Output Body</span>
          {isCode ? (
            <pre className="font-mono text-xs text-brand-teal bg-black/40 p-4 rounded-md overflow-x-auto leading-relaxed border border-brand-slate/40">
              <code>{body}</code>
            </pre>
          ) : (
            <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed font-light">
              {body}
            </p>
          )}
        </div>

        {/* Source Citation */}
        {citation && (
          <div className="mt-4 pt-3.5 border-t border-brand-slate/40 flex items-center justify-between text-xs">
            <span className="text-gray-500">Citation References:</span>
            <span className="font-mono text-brand-teal bg-brand-teal/10 px-2.5 py-0.5 rounded border border-brand-teal/20">
              {citation}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

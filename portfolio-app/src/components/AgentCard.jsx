import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, Loader2 } from 'lucide-react';

export default function AgentCard({ name, role, status, task, progress, output, icon: Icon = Cpu, color = 'teal' }) {
  const [expanded, setExpanded] = useState(false);

  const colorClasses = {
    teal: {
      border: 'border-brand-teal/30 hover:border-brand-teal/60',
      activeBorder: 'border-brand-teal shadow-lg shadow-brand-teal/5',
      text: 'text-brand-teal',
      bg: 'bg-brand-teal/10',
      progress: 'bg-brand-teal',
    },
    amber: {
      border: 'border-amber-500/30 hover:border-amber-500/60',
      activeBorder: 'border-amber-500 shadow-lg shadow-amber-500/5',
      text: 'text-amber-400',
      bg: 'bg-amber-500/10',
      progress: 'bg-amber-500',
    },
    blue: {
      border: 'border-blue-500/30 hover:border-blue-500/60',
      activeBorder: 'border-blue-500 shadow-lg shadow-blue-500/5',
      text: 'text-blue-400',
      bg: 'bg-blue-500/10',
      progress: 'bg-blue-500',
    },
    purple: {
      border: 'border-purple-500/30 hover:border-purple-500/60',
      activeBorder: 'border-purple-500 shadow-lg shadow-purple-500/5',
      text: 'text-purple-400',
      bg: 'bg-purple-500/10',
      progress: 'bg-purple-500',
    },
  }[color] || {
    border: 'border-brand-slate',
    activeBorder: 'border-brand-teal',
    text: 'text-brand-teal',
    bg: 'bg-brand-teal/10',
    progress: 'bg-brand-teal',
  };

  const isActive = status === 'active';
  const isComplete = status === 'complete';
  const isIdle = status === 'idle';

  return (
    <div className={`bg-brand-navy-light/60 border rounded-lg overflow-hidden transition-all duration-300 ${
      isActive ? colorClasses.activeBorder : isComplete ? 'border-brand-slate/40 opacity-90' : 'border-brand-slate/10 opacity-30'
    } ${colorClasses.border}`}>
      {/* Header Info */}
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${colorClasses.bg}`}>
            <Icon className={`h-5 w-5 ${colorClasses.text} ${isActive ? 'animate-pulse' : ''}`} />
          </div>
          <div>
            <h4 className="text-xs text-gray-400 font-mono tracking-widest uppercase">{role}</h4>
            <h3 className="text-sm font-semibold font-heading text-brand-warm-white">{name}</h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isActive && <Loader2 className="h-3 w-3 animate-spin text-brand-teal" />}
          <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
            isComplete ? 'bg-brand-teal/10 text-brand-teal' : isActive ? 'bg-brand-teal/20 text-brand-teal animate-pulse' : 'bg-brand-slate/30 text-gray-500'
          }`}>
            {status}
          </span>
        </div>
      </div>

      {/* Progress Bar & Current Task */}
      {(isActive || isComplete) && (
        <div className="px-4 pb-4 border-t border-brand-slate/20 pt-3">
          <p className="text-xs text-gray-300 font-light line-clamp-1 mb-2">
            <span className="text-gray-500 font-mono">TASK:</span> {task}
          </p>
          <div className="w-full bg-black/40 h-1 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${colorClasses.progress}`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Expandable Output */}
      {isComplete && output && (
        <div className="border-t border-brand-slate/20">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full px-4 py-2 flex items-center justify-between text-xs text-gray-400 hover:text-brand-teal bg-brand-navy-dark/40 transition-colors"
          >
            <span>{expanded ? 'Collapse Output' : 'View Extracted Deliverables'}</span>
            {expanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
          </button>
          
          {expanded && (
            <div className="p-4 bg-black/30 border-t border-brand-slate/20">
              <pre className="font-mono text-[11px] leading-relaxed text-gray-300 whitespace-pre-wrap overflow-x-auto">
                {typeof output === 'string' ? output : JSON.stringify(output, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

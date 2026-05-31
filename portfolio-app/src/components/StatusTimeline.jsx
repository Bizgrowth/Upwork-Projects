import React from 'react';
import { CheckCircle2, Clock, PlayCircle } from 'lucide-react';

export default function StatusTimeline({ steps }) {
  return (
    <div className="relative border-l border-brand-slate/60 ml-4 pl-8 py-2 space-y-6">
      {steps.map((step, idx) => {
        const isComplete = step.status === 'complete';
        const isActive = step.status === 'active';
        const isPending = step.status === 'pending';

        return (
          <div key={idx} className="relative group transition-all duration-300">
            {/* Status dot/icon wrapper */}
            <div className="absolute -left-[45px] top-1.5 flex items-center justify-center bg-brand-navy rounded-full p-1 border border-brand-navy z-10">
              {isComplete ? (
                <CheckCircle2 className="h-6 w-6 text-brand-teal drop-shadow-[0_0_6px_rgba(0,212,200,0.5)] transition-all duration-300" />
              ) : isActive ? (
                <div className="relative">
                  <PlayCircle className="h-6 w-6 text-brand-teal animate-pulse-ring rounded-full transition-all duration-300" />
                </div>
              ) : (
                <Clock className="h-5 w-5 text-gray-500 transition-all duration-300" />
              )}
            </div>

            {/* Step card */}
            <div className={`p-4 rounded-lg border transition-all duration-300 ${
              isActive 
                ? 'bg-brand-slate/40 border-brand-teal/40 shadow-lg shadow-brand-teal/5 translate-x-1' 
                : isComplete 
                ? 'bg-brand-slate/20 border-brand-slate/40 opacity-80' 
                : 'bg-brand-slate/5 border-transparent opacity-40'
            }`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-500">{step.time || 'Pending'}</span>
                  <h4 className={`text-sm font-semibold tracking-wide ${
                    isActive ? 'text-brand-teal font-medium' : isComplete ? 'text-brand-warm-white' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </h4>
                </div>
                <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold tracking-wider ${
                  isComplete 
                    ? 'bg-brand-teal/10 text-brand-teal' 
                    : isActive 
                    ? 'bg-brand-teal/20 text-brand-teal animate-pulse' 
                    : 'bg-brand-slate/30 text-gray-500'
                }`}>
                  {step.status}
                </span>
              </div>
              {step.description && (
                <p className="text-xs text-gray-400 mt-2 font-light leading-relaxed">
                  {step.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

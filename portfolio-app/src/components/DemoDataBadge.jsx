import React from 'react';
import { Database } from 'lucide-react';

export default function DemoDataBadge({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-medium tracking-wide bg-brand-slate/40 text-brand-teal border border-brand-teal/20 ${className}`}>
      <Database className="h-3 w-3" />
      DEMO DATA
    </span>
  );
}

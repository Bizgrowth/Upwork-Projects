import React, { useState } from 'react';
import LeadPipelineDemo from './demos/LeadPipelineDemo';
import KnowledgeChatDemo from './demos/KnowledgeChatDemo';
import DocumentProcessorDemo from './demos/DocumentProcessorDemo';
import CRMAutomationDemo from './demos/CRMAutomationDemo';
import OutreachPipelineDemo from './demos/OutreachPipelineDemo';
import ContentPipelineDemo from './demos/ContentPipelineDemo';
import KPIDashboardDemo from './demos/KPIDashboardDemo';
import MultiAgentDemo from './demos/MultiAgentDemo';

import { 
  Network, 
  BookOpen, 
  Binary, 
  Target, 
  Mail, 
  Video, 
  BarChart3, 
  Cpu, 
  Menu, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function App() {
  const [activeDemo, setActiveDemo] = useState('welcome');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const demoList = [
    {
      id: 'pipeline',
      name: '1. Lead Pipeline Flow',
      desc: 'Form ➔ HubSpot ➔ Gmail ➔ Slack',
      component: LeadPipelineDemo,
      icon: Network,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#00D4C8',
        '--color-brand-teal-hover': '#00fceb',
        '--color-brand-teal-dark': '#00b0a5'
      }
    },
    {
      id: 'chat',
      name: '2. RAG Knowledge Base',
      desc: 'Citing answers from indexed PDFs',
      component: KnowledgeChatDemo,
      icon: BookOpen,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#10B981',
        '--color-brand-teal-hover': '#34D399',
        '--color-brand-teal-dark': '#059669'
      }
    },
    {
      id: 'processor',
      name: '3. Doc Data Extractor',
      desc: 'Structured JSON from contracts & invoices',
      component: DocumentProcessorDemo,
      icon: Binary,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#8B5CF6',
        '--color-brand-teal-hover': '#A78BFA',
        '--color-brand-teal-dark': '#7C3AED'
      }
    },
    {
      id: 'crm',
      name: '4. CRM Follow-up Suite',
      desc: 'HubSpot triggers outreach sequences',
      component: CRMAutomationDemo,
      icon: Target,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#3B82F6',
        '--color-brand-teal-hover': '#60A5FA',
        '--color-brand-teal-dark': '#2563EB'
      }
    },
    {
      id: 'outreach',
      name: '5. AI Outreach Engine',
      desc: 'Hyper-personalized prospect lines',
      component: OutreachPipelineDemo,
      icon: Mail,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#F59E0B',
        '--color-brand-teal-hover': '#FBBF24',
        '--color-brand-teal-dark': '#D97706'
      }
    },
    {
      id: 'content',
      name: '6. Content Repurposer',
      desc: '1 video ➔ 5 social formats in 60s',
      component: ContentPipelineDemo,
      icon: Video,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#EC4899',
        '--color-brand-teal-hover': '#F472B6',
        '--color-brand-teal-dark': '#DB2777'
      }
    },
    {
      id: 'kpi',
      name: '7. AI Ops KPI Dashboard',
      desc: 'Operational data charts + AI reports',
      component: KPIDashboardDemo,
      icon: BarChart3,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#06B6D4',
        '--color-brand-teal-hover': '#22D3EE',
        '--color-brand-teal-dark': '#0891B2'
      }
    },
    {
      id: 'agent',
      name: '8. Multi-Agent Command',
      desc: 'AI executive advisory simulation',
      component: MultiAgentDemo,
      icon: Cpu,
      color: 'text-brand-teal',
      themeStyles: {
        '--color-brand-teal': '#EF4444',
        '--color-brand-teal-hover': '#F87171',
        '--color-brand-teal-dark': '#DC2626'
      }
    }
  ];

  const renderActiveDemo = () => {
    if (activeDemo === 'welcome') {
      return (
        <div className="flex-grow flex flex-col items-center justify-center p-8 max-w-4xl mx-auto text-center space-y-8 animate-fadeIn py-16 md:py-24">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-brand-teal font-mono border border-brand-teal/20 px-3 py-1 rounded bg-brand-teal/5">
              Enterprise Portfolio Showcase
            </span>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl text-brand-warm-white tracking-tight leading-none">
              AI <span className="text-brand-teal drop-shadow-[0_0_12px_rgba(0,212,200,0.4)]">OPS</span> EXPERT
            </h1>
            <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
              We design and orchestrate autonomous workflows, LLM systems, and custom RAG databases to scale small teams and eliminate operational friction.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full pt-4">
            <div className="bg-brand-navy-light/30 border border-brand-slate/40 p-4 rounded-xl">
              <div className="text-2xl font-bold font-heading text-brand-teal">8</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">Ready MVPs</div>
            </div>
            <div className="bg-brand-navy-light/30 border border-brand-slate/40 p-4 rounded-xl">
              <div className="text-2xl font-bold font-heading text-brand-teal">100%</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">n8n Native</div>
            </div>
            <div className="bg-brand-navy-light/30 border border-brand-slate/40 p-4 rounded-xl">
              <div className="text-2xl font-bold font-heading text-brand-teal">&lt;60s</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">Execution Speed</div>
            </div>
            <div className="bg-brand-navy-light/30 border border-brand-slate/40 p-4 rounded-xl">
              <div className="text-2xl font-bold font-heading text-brand-teal">$0</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider font-mono mt-1">Setup Fees</div>
            </div>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xs uppercase tracking-wider text-gray-500 font-mono">Select a Pipeline to Demo</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {demoList.map((demo) => (
                <button
                  key={demo.id}
                  onClick={() => setActiveDemo(demo.id)}
                  className="flex items-center justify-between p-4 bg-brand-navy-light/40 border border-brand-slate/60 hover:border-brand-teal/65 rounded-xl hover:-translate-y-0.5 hover:shadow-lg transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-brand-slate/30 text-brand-teal group-hover:bg-brand-teal/10 transition-colors">
                      <demo.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-brand-warm-white group-hover:text-brand-teal transition-colors">
                        {demo.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">{demo.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-500 group-hover:text-brand-teal group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 text-xs text-gray-500 font-mono">
            AI Ops Expert · <a href="https://aiopsexpert.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-teal transition-all underline">aiopsexpert.com</a>
          </div>
        </div>
      );
    }

    const current = demoList.find(d => d.id === activeDemo);
    if (!current) return null;
    const DemoComponent = current.component;
    return <DemoComponent />;
  };

  const activeDemoObj = demoList.find(d => d.id === activeDemo);
  const activeThemeStyles = activeDemoObj ? activeDemoObj.themeStyles : {};

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col md:flex-row">
      
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex flex-col w-72 bg-brand-navy-dark border-r border-brand-slate shrink-0">
        <div className="p-6 border-b border-brand-slate flex items-center justify-between">
          <button 
            onClick={() => setActiveDemo('welcome')}
            className="font-heading font-extrabold text-xl tracking-wider text-brand-warm-white text-left"
          >
            AI <span className="text-brand-teal">OPS</span> EXPERT
          </button>
        </div>

        <nav className="flex-grow p-4 space-y-1.5 overflow-y-auto">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-3 px-3">
            Case Study MVP Demos
          </span>
          {demoList.map((demo) => {
            const Icon = demo.icon;
            const isActive = activeDemo === demo.id;
            return (
              <button
                key={demo.id}
                onClick={() => setActiveDemo(demo.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs text-left transition-all border ${
                  isActive 
                    ? 'bg-brand-slate/40 border-brand-teal text-brand-teal shadow' 
                    : 'bg-transparent border-transparent hover:border-brand-slate hover:text-brand-teal text-gray-300'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-brand-teal' : 'text-gray-400'}`} />
                <div className="min-w-0">
                  <h4 className="font-semibold truncate">{demo.name}</h4>
                  <p className="text-[9px] text-gray-500 truncate mt-0.5">{demo.desc}</p>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Link */}
        <div className="p-4 border-t border-brand-slate/40 bg-brand-navy/30">
          <a
            href="https://aiopsexpert.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded bg-brand-slate/20 hover:bg-brand-slate/40 border border-brand-slate/60 text-xs text-gray-300 hover:text-brand-teal transition-all"
          >
            <span className="font-semibold">Visit aiopsexpert.com</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <header className="md:hidden bg-brand-navy-dark border-b border-brand-slate px-6 py-4 flex items-center justify-between z-50">
        <button 
          onClick={() => { setActiveDemo('welcome'); setMobileMenuOpen(false); }}
          className="font-heading font-extrabold text-lg tracking-wider text-brand-warm-white"
        >
          AI <span className="text-brand-teal">OPS</span> EXPERT
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-brand-warm-white hover:text-brand-teal transition-colors"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[61px] bg-brand-navy-dark/95 z-40 p-6 flex flex-col gap-3 overflow-y-auto animate-fadeIn">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-1">
            Choose MVP Demo
          </span>
          {demoList.map((demo) => {
            const Icon = demo.icon;
            const isActive = activeDemo === demo.id;
            return (
              <button
                key={demo.id}
                onClick={() => { setActiveDemo(demo.id); setMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 p-4 rounded-xl text-left border ${
                  isActive 
                    ? 'bg-brand-slate/40 border-brand-teal text-brand-teal' 
                    : 'bg-brand-navy border-brand-slate/40 text-gray-300'
                }`}
              >
                <Icon className="h-5 w-5 text-brand-teal shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold">{demo.name}</h4>
                  <p className="text-[10px] text-gray-500 mt-0.5">{demo.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Demo Canvas with dynamic theme styling */}
      <div 
        className="flex-grow flex flex-col min-w-0 overflow-y-auto"
        style={activeThemeStyles}
      >
        {renderActiveDemo()}
      </div>

    </div>
  );
}


import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import { Send, FileSpreadsheet, Clipboard, ClipboardCheck, Loader2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function OutreachPipelineDemo() {
  const initialLeads = [
    {
      id: 1,
      name: 'Marcus Webb',
      company: 'Apex Roofing Co.',
      title: 'Owner',
      headline: 'Growing our roofing business one roof at a time 🏠',
      firstLine: "I came across Apex Roofing Co. and loved your note about growing your roofing business one roof at a time.",
      subject: 'Roofing operations automation for Apex Roofing Co.',
      body: `Hi Marcus,\n\nI noticed your LinkedIn headline about growing Apex Roofing Co. one roof at a time. As a business owner, your time is best spent on site visits and closing deals, not manually managing lead entries or dispatch schedules.\n\nAt AI Ops Expert, we build workflows that automate lead notifications, customer booking, and invoice triggers. I'd love to show you how we can save your team 10+ hours a week.\n\nDo you have time for a brief call next week?\n\nBest,\nDaniel`,
    },
    {
      id: 2,
      name: 'Jennifer Caruso',
      company: 'Caruso Law Group',
      title: 'Managing Partner',
      headline: "Helping entrepreneurs protect what they've built",
      firstLine: "I saw your profile and really respect your focus on helping entrepreneurs protect what they've built at Caruso Law Group.",
      subject: 'Streamlining legal operations for Caruso Law Group',
      body: `Hi Jennifer,\n\nI was inspired by your focus on protecting what entrepreneurs build. In a legal practice, billing, document drafting, and client intake often eat up hours that should be spent on client counsel.\n\nAt AI Ops Expert, we set up secure RAG databases and AI contract summarization tools that search and draft documents in seconds, keeping client data confidential and secure.\n\nWould you be open to a 10-minute demo on how this saves law firms billable hours?\n\nBest,\nDaniel`,
    },
    {
      id: 3,
      name: 'Derek Okafor',
      company: 'FleetPro Logistics',
      title: 'VP Operations',
      headline: 'Streamlining last-mile delivery for mid-market companies',
      firstLine: "I noticed your work at FleetPro Logistics and your focus on streamlining last-mile delivery for mid-market fleets.",
      subject: 'Automating last-mile logs for FleetPro Logistics',
      body: `Hi Derek,\n\nManaging last-mile delivery logistics is a massive operational puzzle. Manual entry of shipment updates and dispatcher logs between systems can cause expensive delays.\n\nWe build custom API integrations that automatically sync shipment files and dispatch updates to notify warehouse managers and drivers in real time via Slack or SMS.\n\nCan we schedule a short call to discuss your current logistics tech stack?\n\nBest,\nDaniel`,
    },
    {
      id: 4,
      name: 'Amanda Torres',
      company: 'Torres Family Dental',
      title: 'Practice Owner',
      headline: 'Running a 3-location dental practice + mom of 2',
      firstLine: "I was browsing your dental practice site and love how you balance running a 3-location practice with family life.",
      subject: 'Patient booking automation for Torres Family Dental',
      body: `Hi Amanda,\n\nRunning a multi-location dental practice while raising a family is incredibly demanding. Automating appointment confirmations, insurance verification, and review follow-ups can relieve your front-desk staff of hours of phone tag.\n\nWe set up automated patient message systems that sync with booking portals, saving hours of manual admin tasks.\n\nWould you be open to a quick call to see how other dental groups automate booking?\n\nBest,\nDaniel`,
    },
    {
      id: 5,
      name: 'Chris Huang',
      company: 'Huang Commercial RE',
      title: 'Broker',
      headline: 'Commercial real estate specialist, Jacksonville FL',
      firstLine: "I saw your commercial real estate listings in Jacksonville and wanted to reach out regarding broker operations.",
      subject: 'Commercial property lead follow-up for Huang Commercial RE',
      body: `Hi Chris,\n\nIn commercial real estate, missing a lead by a few hours can mean losing a lease to a competitor. Manually copying buyer inquiries from LoopNet into a CRM is a major bottleneck.\n\nWe build automations that instantly parse incoming lead details from real estate platforms and send them straight to your phone with AI-drafted responses.\n\nLet's connect for 5 minutes if you're open to learning how this speeds up brokerage deals.\n\nBest,\nDaniel`,
    }
  ];

  const [leads, setLeads] = useState(initialLeads);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIds, setGeneratedIds] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const startGeneration = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGeneratedIds([]);
    setExpandedId(null);

    // Stagger email generation (400ms each)
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < leads.length) {
        setGeneratedIds(prev => [...prev, leads[idx].id]);
        idx++;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setExpandedId(1); // Auto-expand first lead
      }
    }, 600);
  };

  const handleCopy = (lead) => {
    const text = `Subject: ${lead.subject}\n\n${lead.body}`;
    navigator.clipboard.writeText(text);
    setCopiedId(lead.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 5 — Mass hyper-personalized cold outreach powered by LinkedIn profiles and Claude." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* CSV Import Simulator */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-brand-teal" />
                Prospect CSV Intake Table
              </h2>
              <p className="text-xs text-gray-400 mt-1">Review the imported lead list before executing personalized Claude operations.</p>
            </div>
            <div className="flex items-center gap-3">
              <DemoDataBadge />
              <button
                onClick={startGeneration}
                disabled={isGenerating}
                className="px-4 py-2 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow-md disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Personalizing...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Generate Outreach
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="border border-brand-slate/60 rounded-lg overflow-hidden bg-brand-navy/60">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-brand-slate/60 text-gray-500 font-mono bg-brand-slate/20">
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">LinkedIn Headline</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => {
                  const isReady = generatedIds.includes(lead.id);
                  const isExpanded = expandedId === lead.id;

                  return (
                    <React.Fragment key={lead.id}>
                      <tr className={`border-b border-brand-slate/20 hover:bg-brand-slate/10 transition-colors ${isExpanded ? 'bg-brand-slate/10' : ''}`}>
                        <td className="py-3 px-4 font-semibold text-brand-warm-white">{lead.name}</td>
                        <td className="py-3 px-4 text-gray-300 font-light">{lead.company}</td>
                        <td className="py-3 px-4 text-gray-300 font-light">{lead.title}</td>
                        <td className="py-3 px-4 text-gray-400 font-light italic truncate max-w-[200px]" title={lead.headline}>
                          "{lead.headline}"
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-semibold tracking-wider ${
                            isReady 
                              ? 'bg-brand-teal/10 text-brand-teal border border-brand-teal/20' 
                              : isGenerating && !isReady
                              ? 'bg-amber-500/10 text-amber-500 animate-pulse'
                              : 'bg-brand-slate/30 text-gray-500'
                          }`}>
                            {isReady ? 'READY' : isGenerating ? 'PROCESSING' : 'PENDING'}
                          </span>
                        </td>
                      </tr>

                      {/* Expandable sub-row for email content */}
                      {isReady && (
                        <tr className="bg-brand-navy-dark/40 border-b border-brand-slate/20">
                          <td colSpan="5" className="p-4">
                            <div className="bg-brand-navy-light/60 border border-brand-slate rounded-lg p-4 space-y-3 relative">
                              <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1">
                                  <span className="text-[10px] text-brand-teal font-mono uppercase tracking-widest flex items-center gap-1">
                                    <Sparkles className="h-3 w-3" /> Personalized Outreach
                                  </span>
                                  <h4 className="text-sm font-semibold text-brand-warm-white">
                                    Subject: {lead.subject}
                                  </h4>
                                </div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleCopy(lead)}
                                    className="px-3 py-1 bg-brand-slate/60 hover:bg-brand-slate text-xs text-brand-warm-white hover:text-brand-teal rounded border border-brand-slate transition-colors flex items-center gap-1.5"
                                  >
                                    {copiedId === lead.id ? (
                                      <>
                                        <ClipboardCheck className="h-3.5 w-3.5 text-brand-teal" />
                                        Copied!
                                      </>
                                    ) : (
                                      <>
                                        <Clipboard className="h-3.5 w-3.5" />
                                        Copy Email
                                      </>
                                    )}
                                  </button>
                                  <button
                                    onClick={() => setExpandedId(isExpanded ? null : lead.id)}
                                    className="p-1 text-gray-400 hover:text-brand-teal"
                                  >
                                    {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                                  </button>
                                </div>
                              </div>

                              {isExpanded && (
                                <div className="space-y-3 pt-3 border-t border-brand-slate/30 animate-fadeIn">
                                  <div className="p-2 bg-brand-teal/5 border border-brand-teal/10 rounded text-xs text-brand-teal leading-relaxed">
                                    <strong>Personalized Opener:</strong> "{lead.firstLine}"
                                  </div>
                                  <p className="text-xs text-gray-300 whitespace-pre-wrap leading-relaxed font-light">
                                    {lead.body}
                                  </p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Stats bar */}
        {generatedIds.length > 0 && (
          <section className="bg-brand-navy-light/20 border border-brand-slate/40 px-6 py-4 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono">
            <span className="text-gray-400">
              Generated Outputs: <strong className="text-brand-teal">{generatedIds.length} / 5 Emails</strong>
            </span>
            <span className="text-gray-400">
              Avg Personalization Score: <strong className="text-brand-teal">94%</strong>
            </span>
            <span className="text-gray-400">
              Est. Workload Time Saved: <strong className="text-brand-teal">2.5 Hours</strong>
            </span>
          </section>
        )}

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import AgentCard from '../components/AgentCard';
import { Search, BarChart3, Megaphone, Settings, Play, Download, RefreshCw, Sparkles, FileText } from 'lucide-react';

export default function MultiAgentDemo() {
  const [challenge, setChallenge] = useState(
    "I run a 3-person real estate agency in Jacksonville. I want to start using AI automation to follow up with leads faster and stop losing deals to larger companies. Where do I start?"
  );
  const [industry, setIndustry] = useState('Real Estate');
  const [companySize, setCompanySize] = useState('1-5');
  const [urgency, setUrgency] = useState('High');

  const [isRunning, setIsRunning] = useState(false);
  const [pipelineState, setPipelineState] = useState('idle'); // idle, running, complete
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [agentProgress, setAgentProgress] = useState([0, 0, 0, 0]);

  // Agent outputs
  const agentOutputs = [
    {
      role: 'Senior Research Analyst',
      name: 'Research Agent',
      icon: Search,
      color: 'blue',
      task: 'Analyze the Jacksonville real estate market and identify lead response bottlenecks.',
      result: {
        situation_summary: "3-person real estate agency in Jacksonville experiencing high deal slippage due to slow lead response times, losing market share to larger brokerages with active dispatchers.",
        market_context: "Jacksonville RE market shows a 14% increase in sales velocity. Average lead response time for small teams is 4.2 hours; however, leads engaged within 5 minutes convert at 390% higher rates.",
        comparable_examples: ["Watson Realty Group (automated triage)", "Coldwell Banker (centralized dispatch)"],
        key_constraints: ["Limited budget", "No internal software engineering resource", "3-person staff must focus on showings, not data entry"]
      }
    },
    {
      role: 'Chief Strategy Officer',
      name: 'Strategy Agent',
      icon: BarChart3,
      color: 'amber',
      task: 'Compare solutions and draft an automation-first response strategy.',
      result: {
        strategic_options: [
          { option: "1. Automated Speed-to-Lead n8n Pipeline + Claude (Recommended)", pros: ["Instant response", "Hyper-personalized email", "Low cost"], cons: ["Requires initial setup"], cost_estimate: "$120/month software cost" },
          { option: "2. Outsource to a Live Call Center", pros: ["Human touch"], cons: ["Expensive", "Hard to train on local market details"], cost_estimate: "$1,800/month retainer" }
        ],
        recommendation: "Deploy an automated webhook-based lead router using n8n and Claude 3.5 Sonnet to draft localized email/SMS responses inside 60 seconds.",
        success_metrics: ["Target Response Time: <60 seconds", "Lead-to-Meeting conversion increase: +25%"]
      }
    },
    {
      role: 'Chief Marketing Officer',
      name: 'Marketing Agent',
      icon: Megaphone,
      color: 'purple',
      task: 'Draft personalized outreach messaging and scheduling CTA copy.',
      result: {
        target_audience: "Inbound Zillow / Website home-buyers looking in Jacksonville.",
        core_message: "Immediate service, neighborhood knowledge, instant scheduling.",
        sample_copy: "Subject: Tour info: [Property Address]\n\nHi [Lead Name],\n\nI saw you just requested info on [Property Address] in Jacksonville. I've pulled the tax and HOA disclosures for you. Here is a direct link to view them: [Link].\n\nI have 10 minutes open today for a quick call. Tap here to lock in a time: [Calendar Link].\n\n- Daniel | [Brokerage Name]",
        positioning_statement: "The Fastest Responding Agency in Jacksonville."
      }
    },
    {
      role: 'Chief Operating Officer',
      name: 'Operations Agent',
      icon: Settings,
      color: 'teal',
      task: 'Define a 30-day step-by-step launch roadmap.',
      result: {
        week_1_actions: ["Map lead capture forms (Zillow, Website)", "Create n8n cloud account"],
        week_2_actions: ["Build Claude email generation prompts", "Connect HubSpot CRM nodes"],
        week_3_actions: ["Integrate Twilio API for instant SMS push notifications"],
        week_4_actions: ["Run mock submissions, verify logs, go live"],
        estimated_hours: 24,
        first_action_today: "Create a list of all websites and portals where you currently buy or receive leads."
      }
    }
  ];

  const [agentStatuses, setAgentStatuses] = useState(['idle', 'idle', 'idle', 'idle']);

  const runAgents = (e) => {
    e.preventDefault();
    if (isRunning) return;

    setIsRunning(true);
    setPipelineState('running');
    setActiveAgentIndex(0);
    setAgentProgress([0, 0, 0, 0]);
    setAgentStatuses(['active', 'idle', 'idle', 'idle']);

    const runAgentIndex = (index) => {
      if (index >= 4) {
        setIsRunning(false);
        setPipelineState('complete');
        setActiveAgentIndex(-1);
        return;
      }

      let pct = 0;
      const progressInterval = setInterval(() => {
        pct += 10;
        setAgentProgress((prev) => {
          const next = [...prev];
          next[index] = pct;
          return next;
        });

        if (pct >= 100) {
          clearInterval(progressInterval);
          setAgentStatuses((prev) => {
            const next = [...prev];
            next[index] = 'complete';
            if (index + 1 < 4) {
              next[index + 1] = 'active';
            }
            return next;
          });
          setActiveAgentIndex(index + 1);
          runAgentIndex(index + 1);
        }
      }, 200); // 2 seconds per agent
    };

    runAgentIndex(0);
  };

  const handleDownload = () => {
    const reportText = `AI C-SUITE COMMAND CENTER — ADVISORY REPORT
Challenge: "${challenge}"
Industry: ${industry} | Company Size: ${companySize} | Urgency: ${urgency}
--------------------------------------------------------------------------------

1. RESEARCH REPORT (Research Agent)
Situation Summary: ${agentOutputs[0].result.situation_summary}
Market Context: ${agentOutputs[0].result.market_context}
Constraints Identified: ${agentOutputs[0].result.key_constraints.join(', ')}

2. STRATEGY RECOMMENDATION (Strategy Agent)
Proposed Plan: ${agentOutputs[1].result.recommendation}
Primary Choice: ${agentOutputs[1].result.strategic_options[0].option}
Pros: ${agentOutputs[1].result.strategic_options[0].pros.join(', ')}

3. OUTREACH PLAN (Marketing Agent)
Positioning: ${agentOutputs[2].result.positioning_statement}
Email Template:
${agentOutputs[2].result.sample_copy}

4. 30-DAY TACTICAL ROADMAP (Operations Agent)
Week 1: ${agentOutputs[3].result.week_1_actions.join(', ')}
Week 2: ${agentOutputs[3].result.week_2_actions.join(', ')}
Week 3: ${agentOutputs[3].result.week_3_actions.join(', ')}
Week 4: ${agentOutputs[3].result.week_4_actions.join(', ')}
First Action Today: ${agentOutputs[3].result.first_action_today}

--------------------------------------------------------------------------------
Compiled by AI Ops Expert Executive Team · aiopsexpert.com`;

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AI-CSuite-Advisory-Report.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 8 — Sequential multi-agent C-suite advisory simulation generating end-to-end solutions." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* Input Panel */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-teal" />
                C-Suite Advisory Console
              </h2>
              <p className="text-xs text-gray-400 mt-1">Submit a strategic challenge. Watch your AI executive team collaborate.</p>
            </div>
            <DemoDataBadge />
          </div>

          <form onSubmit={runAgents} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Business Challenge</label>
              <textarea
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                disabled={isRunning}
                rows="3"
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50 resize-none leading-relaxed"
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Industry</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                >
                  <option>Real Estate</option>
                  <option>Finance</option>
                  <option>Legal</option>
                  <option>SaaS / Tech</option>
                  <option>Healthcare</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Company Size</label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  disabled={isRunning}
                  className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                >
                  <option>1-5 employees</option>
                  <option>6-20 employees</option>
                  <option>21-100 employees</option>
                  <option>100+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Urgency Level</label>
                <div className="grid grid-cols-3 bg-brand-navy border border-brand-slate rounded-lg p-1">
                  {['Low', 'Medium', 'High'].map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUrgency(u)}
                      disabled={isRunning}
                      className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                        urgency === u
                          ? 'bg-brand-teal text-brand-navy'
                          : 'text-gray-400 hover:text-brand-teal'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isRunning}
              className="w-full py-3.5 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-teal/20 animate-pulse-ring disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                  Running Sequential Advisory Pipeline...
                </>
              ) : (
                <>
                  <Play className="h-4.5 w-4.5" />
                  Deploy AI C-Suite Team
                </>
              )}
            </button>
          </form>
        </section>

        {/* Agent Grid */}
        {pipelineState !== 'idle' && (
          <section className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500">Agent Network Operations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {agentOutputs.map((agent, idx) => (
                <AgentCard
                  key={idx}
                  role={agent.role}
                  name={agent.name}
                  status={agentStatuses[idx]}
                  task={agent.task}
                  progress={agentProgress[idx]}
                  output={agent.result}
                  icon={agent.icon}
                  color={agent.color}
                />
              ))}
            </div>
          </section>
        )}

        {/* Final Report */}
        {pipelineState === 'complete' && (
          <section className="bg-brand-navy-light/40 border border-brand-slate/60 rounded-xl shadow-lg overflow-hidden flex flex-col animate-fadeIn">
            
            {/* Report Header */}
            <div className="bg-brand-slate/20 border-b border-brand-slate py-4 px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="text-sm font-heading font-semibold text-brand-warm-white flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-brand-teal" />
                Executive Strategy Briefing
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={handleDownload}
                  className="px-4 py-1.5 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 shadow"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Report
                </button>
                <button
                  onClick={() => setPipelineState('idle')}
                  className="px-4 py-1.5 bg-brand-slate/60 hover:bg-brand-slate text-xs text-brand-warm-white rounded border border-brand-slate transition-colors"
                >
                  New Challenge
                </button>
              </div>
            </div>

            {/* Combined Report Panels */}
            <div className="p-6 space-y-6">
              
              {/* Sec 1: Research */}
              <div className="border-l-4 border-blue-500 pl-4 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">Section 1: Market & Situation Assessment</span>
                <p className="text-sm text-gray-300 font-light leading-relaxed">
                  {agentOutputs[0].result.situation_summary} {agentOutputs[0].result.market_context}
                </p>
                <div className="text-xs text-gray-500 font-mono">
                  Constraints Identified: {agentOutputs[0].result.key_constraints.join(' | ')}
                </div>
              </div>

              {/* Sec 2: Strategy */}
              <div className="border-l-4 border-amber-500 pl-4 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">Section 2: Strategic Advisory</span>
                <p className="text-sm text-brand-warm-white font-semibold">
                  Recommendation: {agentOutputs[1].result.recommendation}
                </p>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  Primary option: {agentOutputs[1].result.strategic_options[0].option}. Estimating {agentOutputs[1].result.strategic_options[0].cost_estimate}. Target outcome: {agentOutputs[1].result.success_metrics.join(', ')}.
                </p>
              </div>

              {/* Sec 3: Marketing */}
              <div className="border-l-4 border-purple-500 pl-4 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400">Section 3: Outreach Messaging & Positioning</span>
                <p className="text-sm text-gray-300 font-light">
                  Positioning: <strong className="text-brand-warm-white">"{agentOutputs[2].result.positioning_statement}"</strong> focusing on {agentOutputs[2].result.core_message} for {agentOutputs[2].result.target_audience}.
                </p>
                <div className="p-3.5 bg-black/40 border border-brand-slate/40 rounded-lg text-xs font-mono text-brand-teal">
                  <pre className="whitespace-pre-wrap">{agentOutputs[2].result.sample_copy}</pre>
                </div>
              </div>

              {/* Sec 4: Operations */}
              <div className="border-l-4 border-brand-teal pl-4 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand-teal">Section 4: 30-Day Tactical Operations Plan</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-gray-500 font-mono block">WEEK 1-2 ACTIONS</span>
                    <ul className="list-disc pl-4 mt-1 text-gray-400 space-y-1">
                      {agentOutputs[3].result.week_1_actions.concat(agentOutputs[3].result.week_2_actions).map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono block">WEEK 3-4 ACTIONS</span>
                    <ul className="list-disc pl-4 mt-1 text-gray-400 space-y-1">
                      {agentOutputs[3].result.week_3_actions.concat(agentOutputs[3].result.week_4_actions).map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pt-2 border-t border-brand-slate/20 text-xs">
                  <span className="text-brand-teal font-semibold font-mono uppercase tracking-wide">First Action Today: </span>
                  <span className="text-gray-300 font-light">{agentOutputs[3].result.first_action_today}</span>
                </div>
              </div>

            </div>
          </section>
        )}

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

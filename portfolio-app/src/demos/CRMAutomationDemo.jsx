import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import OutputCard from '../components/OutputCard';
import { Target, Users, Play, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export default function CRMAutomationDemo() {
  const [formData, setFormData] = useState({
    contactName: 'Amanda Jenkins',
    company: 'Apex Realty Group',
    dealValue: '12,500',
    dealStage: 'Demo Completed',
    productInterest: 'n8n Workflow Setup & API Integration',
  });

  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [showEmail, setShowEmail] = useState(false);

  const steps = [
    { label: 'HubSpot Deal Created', desc: 'Deal logged & assigned' },
    { label: 'Claude AI Sequence Planned', desc: 'Outreach path designed' },
    { label: 'Email 1 Sent', desc: 'Sent instantly (Day 1)' },
    { label: 'Email 2 Scheduled', desc: 'Queued for Day 3' },
    { label: 'Call Task Scheduled', desc: 'Assigned owner (Day 7)' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTrigger = (e) => {
    e.preventDefault();
    if (isRunning) return;
    setIsRunning(true);
    setActiveStep(0);
    setShowEmail(false);

    // Animate across 5 steps (800ms each)
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setActiveStep(current);
      if (current === 2) {
        setShowEmail(true);
      }
      if (current >= steps.length) {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1000);
  };

  // Dynamically compile outreach email
  const emailSubject = `Recap: ${formData.company} CRM & n8n Workflow Integration`;
  const emailBody = `Hi ${formData.contactName},\n\nIt was great speaking with you today regarding ${formData.company}'s upcoming initiatives.\n\nI'm following up on our demo of the "${formData.productInterest}". Given your goal of optimizing lead speed, this setup is a perfect fit. Since you're targeting a launch value around $${formData.dealValue}, this system will pay for itself within weeks by automating the manual sync between your form portals and HubSpot.\n\nI have queued our secondary strategic email for three days from now, and I've set a reminder to call you next week (on Day 7) to review the customized proposal. Let me know if you have any questions in the meantime!\n\nBest regards,\n\nDaniel | AI Ops Expert\naiopsexpert.com`;

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 4 — AI-driven CRM workflow sequence triggering outreach and tasks automatically." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-8">
        
        {/* Deal Trigger Form */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
                <Target className="h-5 w-5 text-brand-teal" />
                HubSpot Deal Trigger Simulator
              </h2>
              <p className="text-xs text-gray-400 mt-1">Fill out the deal information to trigger the post-demo sequence.</p>
            </div>
            <DemoDataBadge />
          </div>

          <form onSubmit={handleTrigger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Contact Name</label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleInputChange}
                disabled={isRunning}
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-3 py-2 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                required
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                disabled={isRunning}
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-3 py-2 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                required
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Deal Value ($)</label>
              <input
                type="text"
                name="dealValue"
                value={formData.dealValue}
                onChange={handleInputChange}
                disabled={isRunning}
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-3 py-2 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                required
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Deal Stage</label>
              <select
                name="dealStage"
                value={formData.dealStage}
                onChange={handleInputChange}
                disabled={isRunning}
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-3 py-2 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
              >
                <option>Demo Completed</option>
                <option>Proposal Sent</option>
                <option>Negotiation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Product Interest</label>
              <input
                type="text"
                name="productInterest"
                value={formData.productInterest}
                onChange={handleInputChange}
                disabled={isRunning}
                className="w-full bg-brand-navy border border-brand-slate rounded-lg px-3 py-2 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                required
              />
            </div>
            <div className="md:col-span-2 lg:col-span-5 mt-2">
              <button
                type="submit"
                disabled={isRunning}
                className="w-full py-3 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-teal/20 disabled:opacity-50"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    Executing HubSpot Flow Nodes...
                  </>
                ) : (
                  <>
                    <Play className="h-4.5 w-4.5" />
                    Trigger CRM Sequence
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Kanban Flow Pipeline */}
        {activeStep >= 0 && (
          <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white mb-6 uppercase tracking-wider">
              Sequence Execution Timeline
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              {steps.map((step, idx) => {
                const isComplete = activeStep > idx;
                const isActive = activeStep === idx;
                const isPending = activeStep < idx;

                return (
                  <div key={idx} className="relative flex flex-col items-center">
                    {/* Card container */}
                    <div className={`w-full p-4 rounded-lg border text-center transition-all ${
                      isActive 
                        ? 'bg-brand-slate/60 border-brand-teal shadow-lg shadow-brand-teal/5 scale-105 z-10' 
                        : isComplete 
                        ? 'bg-brand-slate/20 border-brand-teal/20 opacity-80' 
                        : 'bg-brand-navy/30 border-brand-slate/10 opacity-30'
                    }`}>
                      <div className="flex justify-center mb-2">
                        {isComplete ? (
                          <CheckCircle2 className="h-5 w-5 text-brand-teal" />
                        ) : isActive ? (
                          <Loader2 className="h-5 w-5 text-brand-teal animate-spin" />
                        ) : (
                          <div className="h-5 w-5 rounded-full border border-gray-500 flex items-center justify-center text-[10px] text-gray-500 font-mono">
                            {idx + 1}
                          </div>
                        )}
                      </div>
                      <h4 className={`text-xs font-semibold ${
                        isActive ? 'text-brand-teal' : 'text-brand-warm-white'
                      }`}>
                        {step.label}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-1">{step.desc}</p>
                    </div>

                    {/* Connecting arrow (not on last card) */}
                    {idx < steps.length - 1 && (
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-brand-slate z-0">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Email Preview */}
        {showEmail && (
          <section className="animate-fadeIn">
            <OutputCard
              title="HubSpot Action: Email outreach drafted and dispatched"
              subject={emailSubject}
              body={emailBody}
            />
          </section>
        )}

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

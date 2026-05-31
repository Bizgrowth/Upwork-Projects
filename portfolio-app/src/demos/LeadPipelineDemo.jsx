import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import StatusTimeline from '../components/StatusTimeline';
import OutputCard from '../components/OutputCard';
import DemoDataBadge from '../components/DemoDataBadge';
import { Mail, ArrowRight, RefreshCw, Send } from 'lucide-react';

export default function LeadPipelineDemo() {
  const [formData, setFormData] = useState({
    firstName: 'Sarah',
    lastName: 'Mitchell',
    company: 'Apex Realty Group',
    email: 'sarah@apexrealty.com',
    inquiry: 'We need to automate our lead follow-up process and integrate with our CRM.',
  });

  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [timelineSteps, setTimelineSteps] = useState([
    { title: '1. Webhook Intake', status: 'pending', time: '', description: 'Listen for new submissions from website forms.' },
    { title: '2. Claude 3.5 Sonnet Enrichment', status: 'pending', time: '', description: 'Analyze lead data, look up profiles, and draft personalized email.' },
    { title: '3. CRM Synchronize', status: 'pending', time: '', description: 'Create and update lead profiles in HubSpot CRM.' },
    { title: '4. Gmail Outreach Dispatch', status: 'pending', time: '', description: 'Send high-fidelity custom email via Gmail.' },
    { title: '5. Slack Team Notification', status: 'pending', time: '', description: 'Post alerts to #new-leads channel with summary.' },
    { title: '6. Pipeline Finalized', status: 'pending', time: '', description: 'Lead successfully routed and automated in CRM.' },
  ]);

  const [generatedEmail, setGeneratedEmail] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const runPipeline = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(0);
    setGeneratedEmail(null);

    // Initial state
    const timestamp = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    // Step-by-step runner
    const stepsCopy = timelineSteps.map(s => ({ ...s, status: 'pending', time: '' }));
    
    // Step 1: Webhook
    stepsCopy[0] = { ...stepsCopy[0], status: 'active', time: timestamp() };
    setTimelineSteps([...stepsCopy]);

    const runStep = (index) => {
      setTimeout(() => {
        // Complete current step
        stepsCopy[index] = { ...stepsCopy[index], status: 'complete' };
        
        // Check if there is a next step
        const nextIndex = index + 1;
        if (nextIndex < stepsCopy.length) {
          stepsCopy[nextIndex] = { ...stepsCopy[nextIndex], status: 'active', time: timestamp() };
          
          if (nextIndex === 3) {
            // Claude generated email is ready at step 4 (index 3)
            setGeneratedEmail({
              subject: `Accelerating Apex Realty Group's CRM Pipeline`,
              body: `Hi Sarah,\n\nI saw your inquiry about automating Apex Realty Group's lead follow-up process and integrating it with your CRM.\n\nAt AI Ops Expert, we build workflows that connect web forms directly to HubSpot or Salesforce, utilizing AI models to automatically enrich lead data and send outreach emails within 60 seconds of submission. This cuts manual response times from hours to seconds and prevents hot leads from dropping off.\n\nI'd love to show you a quick demo of how we can hook this up for your 3-person team. Do you have 10 minutes next Tuesday at 2 PM?\n\nBest regards,\n\nDaniel\nAI Ops Expert\naiopsexpert.com`,
            });
          }
          
          setTimelineSteps([...stepsCopy]);
          setCurrentStep(nextIndex);
          runStep(nextIndex);
        } else {
          setIsRunning(false);
        }
      }, 1500);
    };

    runStep(0);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 1 — Connect form submissions to HubSpot, Gmail, and Slack instantly." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Form Intake */}
        <section className="space-y-6">
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg relative">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
                  <Mail className="h-5 w-5 text-brand-teal" />
                  Incoming Lead Form
                </h2>
                <p className="text-xs text-gray-400 mt-1">Simulate a client submitting a contact form on your website.</p>
              </div>
              <DemoDataBadge />
            </div>

            <form onSubmit={(e) => { e.preventDefault(); runPipeline(); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    disabled={isRunning}
                    className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    disabled={isRunning}
                    className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  disabled={isRunning}
                  className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isRunning}
                  className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Inquiry Details</label>
                <textarea
                  name="inquiry"
                  rows="3"
                  value={formData.inquiry}
                  onChange={handleInputChange}
                  disabled={isRunning}
                  className="w-full bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50 resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isRunning}
                className="w-full flex items-center justify-center gap-2 py-3 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold rounded-lg transition-colors shadow-lg hover:shadow-brand-teal/20 disabled:opacity-50"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Executing Pipeline...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Lead & Launch Pipeline
                  </>
                )}
              </button>
            </form>
          </div>

          {generatedEmail && (
            <div className="transition-all duration-500 translate-y-0 opacity-100">
              <OutputCard
                title="Claude-Generated Outreach Email"
                subject={generatedEmail.subject}
                body={generatedEmail.body}
              />
            </div>
          )}
        </section>

        {/* Right Column: Timeline Flow */}
        <section className="space-y-6">
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg h-full flex flex-col">
            <h2 className="text-xl font-heading font-bold text-brand-warm-white mb-2 flex items-center gap-2">
              Pipeline Activity Feed
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75 ${isRunning ? '' : 'hidden'}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 bg-brand-teal ${isRunning ? '' : 'opacity-40'}`}></span>
              </span>
            </h2>
            <p className="text-xs text-gray-400 mb-6">Observe the status of each system node in the n8n pipeline workflow.</p>

            <div className="flex-grow">
              <StatusTimeline steps={timelineSteps} />
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

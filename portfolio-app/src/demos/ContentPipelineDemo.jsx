import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import { Video, Sparkles, Clipboard, ClipboardCheck, Loader2, RefreshCw } from 'lucide-react';

export default function ContentPipelineDemo() {
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/watch?v=Hormozi-LeadSpeed-2026');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [showOutputs, setShowOutputs] = useState(false);
  const [activeTab, setActiveTab] = useState('linkedin');
  const [copied, setCopied] = useState(false);

  const mockContent = {
    linkedin: {
      title: 'LinkedIn Post',
      wordCount: 142,
      body: `If your follow-up process takes hours, you are literally throwing cash in the trash. 🗑️

I had a client losing 30% of their inbound deals simply because they replied the next day. 

We wired a webhook from their website forms directly to Claude 3.5 Sonnet, automated contact entries in HubSpot, and fired a customized outreach email in under 60 seconds.

The result? Booking rates jumped by 4x.

Speed to lead isn't a "nice-to-have" anymore. It's the difference between scaling or going broke. 

If you aren't automating your basic pipeline handoffs, your competitors will do it for you. 

Let's fix it.

#SalesAutomation #AIOps #CRMIntegration #BusinessGrowth`
    },
    twitter: {
      title: 'Twitter/X Thread',
      wordCount: 220,
      body: `1/ If you take more than 5 minutes to follow up with a lead, your chances of closing drop by 80%. 

Here is the exact 4-step AI pipeline we use to automate sales follow-ups and close leads in under 60 seconds. 👇

2/ STEP 1: Webhook Intake
Instead of waiting for an assistant to check emails, we set up a Webhook (using Tally or Typeform). The second a lead clicks 'Submit', the raw data is captured instantly by n8n.

3/ STEP 2: Claude AI Enrichment
We route the inquiry to Claude 3.5 Sonnet. The model reads the lead's LinkedIn bio, website, and inquiry, then writes a custom-drafted introductory email. No templates.

4/ STEP 3: CRM Sync
Simultaneously, n8n updates HubSpot. It logs the contact details, sets the deal value, and attaches the AI-drafted email as a record. Complete data tracking.

5/ STEP 4: Send & Alert
The Gmail API fires the custom outreach email. The Slack API alerts the sales channel: "Sarah Mitchell from Apex logged. Email sent." The team is fully aligned.

6/ The whole loop takes 45 seconds. No human lag. No copy-pasting. Just automated lead engagement while they are hot.

7/ If you want this custom AI pipeline deployed for your business, DM me "FLOW" and let's get it wired up. ⚡`
    },
    newsletter: {
      title: 'Email Newsletter',
      wordCount: 185,
      body: `Subject: The 60-Second Lead Pipeline (Stop losing deals)

Hey team,

Let's talk about the silent killer of sales teams: lead lag.

According to Harvard Business Review, businesses that try to contact potential customers within an hour of receiving a query are nearly 7 times more likely to have a meaningful conversation compared to those who wait even 24 hours.

Yet, most sales teams take 12 to 24 hours to type a response. 

Here is how we automate that entire pipeline at AI Ops Expert:
1. Intake: Capture website form data via Webhooks.
2. Enrich: Claude AI researches the company and drafts a custom, personalized introductory email.
3. Track: Log the lead details and AI notes in HubSpot CRM.
4. Reach Out: Send the drafted email via Gmail API and ping your team on Slack.

By letting AI handle the initial handoff, you engage hot prospects when their interest is peak.

Want to see our workflow in action? Head to aiopsexpert.com or reply to this email to discuss a custom build.

Best,

Daniel | AI Ops Expert`
    },
    blog: {
      title: 'Blog Summary',
      wordCount: 245,
      body: `# How to Automate Your B2B Sales Follow-Up Process with AI

In B2B sales, speed is your unfair advantage. If a lead requests a demo, they are actively looking for solutions. If you reply the next day, they have already booked calls with your competitors. This guide shows you how to automate your outreach using AI and n8n.

## The Cost of Manual Inbound Handoffs
When a lead is submitted, a typical team manually copies the details, registers the lead in a CRM, drafts an email, and sends it. This takes hours. By automating these connections, you cut the time to under 60 seconds.

## The Automated Architecture
By chaining n8n workflows, we connect web forms (via webhooks) to Claude 3.5 Sonnet. Claude acts as an on-demand researcher, writing a personalized email referencing the prospect's company goals.

\`\`\`
[Form Submit] ➔ [Claude AI Enrichment] ➔ [HubSpot Sync] ➔ [Gmail Outreach]
\`\`\`

## Key Benefits
* **Increased Conversions:** Reaching leads instantly keeps booking rates high.
* **Database Accuracy:** Eliminate human error when updating HubSpot.
* **Focus on Closing:** Reps spend time on meetings rather than manual logging.

To implement this workflow, you need n8n, an Anthropic API key, and standard CRM connectors.`
    },
    hooks: {
      title: 'Short-Form Hooks',
      wordCount: 85,
      body: `1. "This one AI tool is saving sales reps 15 hours a week... and it's not ChatGPT."
2. "Why waiting 1 hour to email a lead is losing you 80% of your deals."
3. "How we built a 60-second B2B outreach pipeline using Claude 3.5 Sonnet."
4. "The exact n8n workflow that automates HubSpot deal logs in seconds."
5. "Stop writing follow-up emails manually. Let AI do the research for you."`
    }
  };

  const runRepurposer = (e) => {
    e.preventDefault();
    if (isProcessing) return;
    setIsProcessing(true);
    setShowOutputs(false);
    setProgressPercent(10);
    setProgressText('Extracting audio track & transcripts...');

    // Simulate n8n steps
    setTimeout(() => {
      setProgressPercent(40);
      setProgressText('Analyzing key insights and thematic hooks...');
      
      setTimeout(() => {
        setProgressPercent(75);
        setProgressText('Drafting social media assets via Claude...');
        
        setTimeout(() => {
          setProgressPercent(100);
          setProgressText('Repurposing complete!');
          setIsProcessing(false);
          setShowOutputs(true);
        }, 1200);
      }, 1200);
    }, 1200);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(mockContent[activeTab].body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 6 — Transform any video transcript into a full, multi-format social content suite." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* Input panel */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
              <Video className="h-5 w-5 text-brand-teal" />
              Content Input Portal
            </h2>
            <DemoDataBadge />
          </div>

          <form onSubmit={runRepurposer} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5 font-mono">Video Link or Raw Transcript</label>
              <div className="flex flex-col md:flex-row gap-3">
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  disabled={isProcessing}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-grow bg-brand-navy border border-brand-slate rounded-lg px-4 py-2.5 text-sm text-brand-warm-white focus:outline-none focus:border-brand-teal transition-colors disabled:opacity-50"
                  required
                />
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-6 py-2.5 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4.5 w-4.5" />
                      Repurpose Video
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Loader bar */}
          {isProcessing && (
            <div className="mt-6 space-y-2 animate-fadeIn">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-brand-teal">{progressText}</span>
                <span className="text-gray-500">{progressPercent}%</span>
              </div>
              <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-teal transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          )}
        </section>

        {/* Tabbed outputs */}
        {showOutputs && (
          <section className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fadeIn">
            
            {/* Sidebar Tabs (25%) */}
            <div className="lg:col-span-1 bg-brand-navy-light/40 border border-brand-slate/60 p-4 rounded-xl shadow-lg flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2 px-2">Generated Formats</span>
              {Object.keys(mockContent).map((tabKey) => {
                const tab = mockContent[tabKey];
                const isActive = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    onClick={() => { setActiveTab(tabKey); setCopied(false); }}
                    className={`text-left px-4 py-3 rounded-lg text-xs font-semibold transition-all border ${
                      isActive 
                        ? 'bg-brand-slate/40 border-brand-teal text-brand-teal' 
                        : 'bg-transparent border-transparent hover:border-brand-slate hover:text-brand-teal text-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{tab.title}</span>
                      <span className="text-[9px] font-mono text-gray-500">{tab.wordCount} words</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Content view (75%) */}
            <div className="lg:col-span-3 bg-brand-navy-light/40 border border-brand-slate/60 rounded-xl shadow-lg overflow-hidden flex flex-col">
              
              {/* Content Header */}
              <div className="bg-brand-slate/20 border-b border-brand-slate py-4 px-6 flex items-center justify-between gap-4">
                <h3 className="text-sm font-heading font-semibold text-brand-warm-white flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-brand-teal" />
                  {mockContent[activeTab].title} Preview
                </h3>
                <button
                  onClick={handleCopy}
                  className="px-4 py-1.5 bg-brand-slate/60 hover:bg-brand-slate text-xs text-brand-warm-white hover:text-brand-teal rounded border border-brand-slate transition-all flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <ClipboardCheck className="h-3.5 w-3.5 text-brand-teal" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Clipboard className="h-3.5 w-3.5" />
                      Copy Content
                    </>
                  )}
                </button>
              </div>

              {/* Text content area */}
              <div className="p-6 bg-brand-navy/30 flex-grow min-h-[300px]">
                <pre className="font-sans text-sm text-gray-300 whitespace-pre-wrap leading-relaxed font-light select-text">
                  {mockContent[activeTab].body}
                </pre>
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

import React, { useState } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Sparkles, RefreshCw, BarChart2 } from 'lucide-react';

export default function KPIDashboardDemo() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReport, setShowReport] = useState(true);

  // Sample data for charts
  const revenueData = [
    { name: 'Jun', lastYear: 180000, thisYear: 210000 },
    { name: 'Jul', lastYear: 195000, thisYear: 230000 },
    { name: 'Aug', lastYear: 210000, thisYear: 220000 },
    { name: 'Sep', lastYear: 205000, thisYear: 245000 },
    { name: 'Oct', lastYear: 220000, thisYear: 260000 },
    { name: 'Nov', lastYear: 240000, thisYear: 284500 },
  ];

  const leadSourcesData = [
    { name: 'Organic Search', leads: 48, fill: '#00D4C8' },
    { name: 'Referrals', leads: 35, fill: '#00b0a5' },
    { name: 'Paid Ads', leads: 28, fill: '#2A3245' },
    { name: 'Cold Outreach', leads: 22, fill: '#161c2d' },
    { name: 'Events', leads: 14, fill: '#0A0F1E' },
  ];

  const handleGenerateReport = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setShowReport(false);

    setTimeout(() => {
      setIsGenerating(false);
      setShowReport(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 7 — Operations Business Intelligence paired with plain-English AI narrative reporting." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* Dashboard Header Bar */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 px-6 py-4 rounded-xl shadow-lg flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-brand-teal/10 text-brand-teal">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-md font-heading font-bold text-brand-warm-white">KPI Operations Dashboard</h2>
              <p className="text-xs text-gray-400">Database connection: Connected</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DemoDataBadge />
            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="px-4 py-2 bg-brand-teal hover:bg-brand-teal-hover text-brand-navy font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow-md disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  Generating AI Insight...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Generate AI Report
                </>
              )}
            </button>
          </div>
        </section>

        {/* 4 Cards Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Revenue */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg relative overflow-hidden">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block mb-1">Total Revenue</span>
            <div className="text-2xl font-bold font-heading text-brand-warm-white">$284,500</div>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-brand-teal">
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>▲ 12.3% <span className="text-gray-500 font-normal">vs last month</span></span>
            </div>
          </div>

          {/* New Leads */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg relative overflow-hidden">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block mb-1">New Leads</span>
            <div className="text-2xl font-bold font-heading text-brand-warm-white">147</div>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-rose-500">
              <ArrowDownRight className="h-3.5 w-3.5" />
              <span>▼ 8.2% <span className="text-gray-500 font-normal">vs last month</span></span>
            </div>
          </div>

          {/* Deals Closed */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg relative overflow-hidden">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block mb-1">Deals Closed</span>
            <div className="text-2xl font-bold font-heading text-brand-warm-white">23</div>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-brand-teal">
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>▲ 4.5% <span className="text-gray-500 font-normal">vs last month</span></span>
            </div>
          </div>

          {/* Avg Deal Size */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg relative overflow-hidden">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block mb-1">Avg Deal Size</span>
            <div className="text-2xl font-bold font-heading text-brand-warm-white">$12,370</div>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-brand-teal">
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>▲ 7.1% <span className="text-gray-500 font-normal">vs last month</span></span>
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Revenue Line Chart (3/5 width) */}
          <div className="lg:col-span-3 bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg h-[350px] flex flex-col">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white mb-4 tracking-wide uppercase">
              Revenue Growth Trend
            </h3>
            <div className="flex-grow min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid stroke="#2A3245" strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#161c2d', borderColor: '#2A3245', borderRadius: '8px' }}
                    labelStyle={{ color: '#00D4C8', fontWeight: 'bold' }}
                  />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Line type="monotone" name="This Year" dataKey="thisYear" stroke="#00D4C8" strokeWidth={3} activeDot={{ r: 6 }} />
                  <Line type="monotone" name="Last Year" dataKey="lastYear" stroke="#2A3245" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Lead Source Bar Chart (2/5 width) */}
          <div className="lg:col-span-2 bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg h-[350px] flex flex-col">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white mb-4 tracking-wide uppercase">
              Lead Generation Sources
            </h3>
            <div className="flex-grow min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadSourcesData} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid stroke="#2A3245" strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" stroke="#9ca3af" fontSize={11} tickLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={10} tickLine={false} width={80} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#161c2d', borderColor: '#2A3245', borderRadius: '8px' }}
                  />
                  <Bar dataKey="leads" radius={[0, 4, 4, 0]}>
                    {leadSourcesData.map((entry, index) => (
                      <rect key={index} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* AI Narrative Section */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 rounded-xl shadow-lg overflow-hidden flex flex-col">
          <div className="bg-brand-slate/20 border-b border-brand-slate py-4 px-6 flex items-center justify-between gap-4">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-brand-teal" />
              AI Operational Analysis & Narrative
            </h3>
            <span className="text-[10px] font-mono text-gray-500 uppercase">Model: Claude 3.5 Sonnet</span>
          </div>

          <div className="p-6 min-h-[180px]">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <Loader2 className="h-8 w-8 animate-spin text-brand-teal" />
                <p className="text-xs font-mono text-brand-teal animate-pulse">Analyzing dashboard metrics & compiling trends...</p>
              </div>
            ) : showReport ? (
              <div className="space-y-4 animate-fadeIn text-sm text-gray-300 leading-relaxed font-light">
                <p>
                  <strong>Executive Summary:</strong> Total Revenue for November closed at <strong>$284,500</strong>, representing a solid <strong>12.3% month-over-month growth</strong>. This rise is primarily driven by an expansion in average deal size, which reached <strong>$12,370</strong> (up 7.1%). Strategic client packaging and high-value upsells on integrations have offset a lower deal count.
                </p>
                <p className="border-l-2 border-rose-500 pl-4 bg-rose-500/5 py-2 pr-2 rounded">
                  <strong className="text-rose-500">Risk Assessment:</strong> New incoming lead volume experienced an <strong>8.2% drop</strong>, settling at <strong>147 leads</strong>. Organic Search remains the top producer (48 leads), but paid channels and cold outreach are showing declining yields. If lead velocity is not corrected, deal pipelines in Q1 2027 will see corresponding volume contractions.
                </p>
                <p className="border-l-2 border-brand-teal pl-4 bg-brand-teal/5 py-2 pr-2 rounded">
                  <strong className="text-brand-teal">Opportunity Pipeline:</strong> The increase in average deal size indicates our value proposition is converting mid-market accounts effectively. By automating lead intakes and follow-ups, we can salvage leads that drop off due to response delays, potentially recapturing up to 15% of lost organic traffic.
                </p>
                <div className="pt-2">
                  <strong className="text-brand-warm-white block mb-2 font-semibold">Recommended Actions (Next 30 Days):</strong>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
                    <li>Launch the automated CRM sequence for all new organic and referral leads to ensure response times are under 60 seconds.</li>
                    <li>Conduct a detailed audit on the Paid Ads lead capture forms—the 8.2% drop suggests friction points in landing pages.</li>
                    <li>Equip account reps with outreach personalization pipelines targeting cold accounts matching the high-value deal profile.</li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </section>

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

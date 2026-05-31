import React, { useState, useEffect } from 'react';
import BrandHeader from '../components/BrandHeader';
import DemoDataBadge from '../components/DemoDataBadge';
import { Upload, FileText, Cpu, CheckCircle2, ChevronRight, Zap } from 'lucide-react';

export default function DocumentProcessorDemo() {
  const documents = {
    invoice: {
      name: 'Invoice - TechCorp Q2 Services',
      type: 'Invoice',
      rawText: `TECHCORP SOLUTIONS INC.
100 Innovation Way, Suite 400
Boston, MA 02210
billing@techcorpsolutions.com

INVOICE TO:
Apex Realty Group
456 Commercial Blvd
Jacksonville, FL 32256

Invoice Number: INV-2026-0894
Invoice Date: May 15, 2026
Due Date: June 15, 2026
Payment Terms: Net 30

LINE ITEMS:
1. Custom API Development Integration | Qty: 1 | Rate: $4,500.00 | Total: $4,500.00
2. HubSpot CRM Flow Optimization | Qty: 1 | Rate: $3,200.00 | Total: $3,200.00
3. Operations Dashboard Consulting | Qty: 10 hrs | Rate: $150.00 | Total: $1,500.00

SUBTOTAL: $9,200.00
TAX RATE: 7.5%
TAX AMOUNT: $690.00
TOTAL AMOUNT DUE: $9,890.00

Bank Details:
Chase Business Account
Routing: 021000021 | Account: 9876543210
Thank you for your business!`,
      extracted: [
        { key: 'Vendor Name', val: 'TECHCORP SOLUTIONS INC.', confidence: '99%' },
        { key: 'Invoice Number', val: 'INV-2026-0894', confidence: '99%' },
        { key: 'Invoice Date', val: 'May 15, 2026', confidence: '98%' },
        { key: 'Due Date', val: 'June 15, 2026', confidence: '98%' },
        { key: 'Line Items', val: '1. Custom API Development ($4,500)\n2. HubSpot CRM Optimization ($3,200)\n3. Dashboard Consulting ($1,500)', confidence: '95%' },
        { key: 'Subtotal', val: '$9,200.00', confidence: '99%' },
        { key: 'Tax Rate', val: '7.5%', confidence: '99%' },
        { key: 'Total Amount Due', val: '$9,890.00', confidence: '99%' },
        { key: 'Payment Terms', val: 'Net 30', confidence: '97%' },
        { key: 'Billing Address', val: '456 Commercial Blvd, Jacksonville, FL 32256', confidence: '94%' },
      ]
    },
    contract: {
      name: 'Contract - Software License Agreement',
      type: 'Contract',
      rawText: `SOFTWARE LICENSE AND SERVICES AGREEMENT

This Agreement is entered into this 10th day of January, 2026 (the "Effective Date"), by and between:
LICENSOR: SaaSify Technologies LLC, a Delaware corporation having its principal place of business at 789 Cloud Way, San Francisco, CA 94107.
LICENSEE: Apex Realty Group, a Florida corporation having its principal place of business at 456 Commercial Blvd, Jacksonville, FL 32256.

1. LICENSE GRANT. Licensor grants Licensee a non-transferable, non-exclusive license to access and use the SaaSify Platform for business operations.
2. FEES & PAYMENT. Licensee shall pay Licensor a monthly recurring fee of $1,500.00 (the "License Fee"). Fees are invoiced monthly and due within 15 days of invoice date.
3. TERM & TERMINATION. The initial term of this agreement is 12 months. This agreement will automatically renew for successive 12-month periods unless either party provides written notice of non-renewal at least 30 days prior to the expiration of the current term.
4. GOVERNING LAW. This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to conflicts of law principles.

IN WITNESS WHEREOF, the parties hereto have executed this Agreement as of the Effective Date.`,
      extracted: [
        { key: 'Party 1 (Licensor)', val: 'SaaSify Technologies LLC', confidence: '99%' },
        { key: 'Party 2 (Licensee)', val: 'Apex Realty Group', confidence: '99%' },
        { key: 'Effective Date', val: 'January 10, 2026', confidence: '98%' },
        { key: 'Expiration Date', val: 'January 10, 2027 (12-month term)', confidence: '94%' },
        { key: 'Auto-Renewal', val: 'Yes (12-month extension, 30 days notice required)', confidence: '96%' },
        { key: 'Payment Amount', val: '$1,500.00 per month', confidence: '99%' },
        { key: 'Payment Schedule', val: 'Monthly, due Net 15', confidence: '97%' },
        { key: 'Governing Law', val: 'State of Delaware', confidence: '99%' },
        { key: 'Termination Notice', val: '30 days prior to expiration of term', confidence: '95%' },
        { key: 'Key Obligations', val: 'Licensor grants non-exclusive platform access; Licensee must pay recurring fees and use for business operations.', confidence: '90%' },
      ]
    },
    lease: {
      name: 'Lease - Commercial Property Agreement',
      type: 'Lease',
      rawText: `COMMERCIAL REAL ESTATE LEASE AGREEMENT

LANDLORD: Oceanview Properties Ltd.
TENANT: Apex Realty Group
LEASED PREMISES: Suite 12B, 100 Coastal Highway, Jacksonville, FL 32250.

COMMENCEMENT DATE: April 1, 2026.
TERMINATION DATE: March 31, 2029 (36-month term).

MONTHLY BASE RENT: Tenant shall pay Landlord base rent in the amount of $3,800.00 per calendar month, due on the first day of each month.
SECURITY DEPOSIT: $7,600.00 due upon execution.

PERMITTED USE: General office and real estate brokerage operations.

MAINTENANCE: Tenant is responsible for keeping the interior of the premises clean and in good repair. Landlord is responsible for structural elements, roof maintenance, and exterior facilities.

Governing Law: State of Florida.`,
      extracted: [
        { key: 'Landlord', val: 'Oceanview Properties Ltd.', confidence: '99%' },
        { key: 'Tenant', val: 'Apex Realty Group', confidence: '99%' },
        { key: 'Property Address', val: 'Suite 12B, 100 Coastal Highway, Jacksonville, FL 32250', confidence: '98%' },
        { key: 'Commencement Date', val: 'April 1, 2026', confidence: '99%' },
        { key: 'Termination Date', val: 'March 31, 2029', confidence: '99%' },
        { key: 'Monthly Rent', val: '$3,800.00', confidence: '99%' },
        { key: 'Security Deposit', val: '$7,600.00', confidence: '98%' },
        { key: 'Permitted Use', val: 'General office and real estate brokerage operations', confidence: '97%' },
        { key: 'Maintenance Split', val: 'Tenant: Interior/repair. Landlord: Structural/exterior/roof.', confidence: '92%' },
        { key: 'Governing Law', val: 'State of Florida', confidence: '99%' },
      ]
    }
  };

  const [selectedKey, setSelectedKey] = useState('invoice');
  const [isProcessing, setIsProcessing] = useState(false);
  const [visibleRows, setVisibleRows] = useState(0);

  // Auto-run trigger animation when doc key changes
  const handleSelectDoc = (key) => {
    setSelectedKey(key);
    setIsProcessing(true);
    setVisibleRows(0);

    setTimeout(() => {
      setIsProcessing(false);
      // Stagger row appearance
      const interval = setInterval(() => {
        setVisibleRows((prev) => {
          if (prev >= documents[key].extracted.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 150);
    }, 1200);
  };

  // Run on mount for initial document
  useEffect(() => {
    handleSelectDoc('invoice');
  }, []);

  const activeDoc = documents[selectedKey];

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy">
      <BrandHeader subtitle="MVP 3 — Structured document extraction from PDFs, contracts, and invoices in seconds." />

      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* Upload Zone & Select Buttons */}
        <section className="bg-brand-navy-light/40 border border-brand-slate/60 p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-heading font-bold text-brand-warm-white flex items-center gap-2">
                <Upload className="h-5 w-5 text-brand-teal" />
                AI Document Intake Portal
              </h2>
              <p className="text-xs text-gray-400 mt-1">Upload a file or choose one of our verified demo documents below.</p>
            </div>
            <DemoDataBadge />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleSelectDoc('invoice')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${
                selectedKey === 'invoice'
                  ? 'bg-brand-slate/40 border-brand-teal text-brand-teal'
                  : 'bg-brand-navy border-brand-slate hover:border-brand-teal/40 text-gray-300'
              }`}
            >
              <FileText className="h-6 w-6" />
              <div className="text-xs font-semibold">📋 Load Sample Invoice</div>
              <div className="text-[10px] text-gray-500">TechCorp Q2 Services</div>
            </button>

            <button
              onClick={() => handleSelectDoc('contract')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${
                selectedKey === 'contract'
                  ? 'bg-brand-slate/40 border-brand-teal text-brand-teal'
                  : 'bg-brand-navy border-brand-slate hover:border-brand-teal/40 text-gray-300'
              }`}
            >
              <FileText className="h-6 w-6" />
              <div className="text-xs font-semibold">📝 Load Sample Contract</div>
              <div className="text-[10px] text-gray-500">Software License Agreement</div>
            </button>

            <button
              onClick={() => handleSelectDoc('lease')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${
                selectedKey === 'lease'
                  ? 'bg-brand-slate/40 border-brand-teal text-brand-teal'
                  : 'bg-brand-navy border-brand-slate hover:border-brand-teal/40 text-gray-300'
              }`}
            >
              <FileText className="h-6 w-6" />
              <div className="text-xs font-semibold">🏠 Load Sample Lease</div>
              <div className="text-[10px] text-gray-500">Commercial Property Lease</div>
            </button>
          </div>
        </section>

        {/* Two Column Output Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left panel: Raw document text */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg flex flex-col h-[500px]">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white mb-3 tracking-wide flex items-center justify-between">
              <span>Raw Document Preview</span>
              <span className="text-xs font-mono text-gray-500 uppercase">{activeDoc.type} Format</span>
            </h3>
            <div className="flex-grow bg-black/40 border border-brand-slate/40 rounded-lg p-4 overflow-y-auto font-mono text-xs text-gray-400 leading-relaxed whitespace-pre-wrap">
              {activeDoc.rawText}
            </div>
          </div>

          {/* Right panel: Extracted Data grid */}
          <div className="bg-brand-navy-light/40 border border-brand-slate/60 p-5 rounded-xl shadow-lg flex flex-col h-[500px] overflow-hidden">
            <h3 className="text-sm font-heading font-semibold text-brand-warm-white mb-3 tracking-wide flex items-center justify-between">
              <span>Extracted Structured Data (JSON)</span>
              <span className="inline-flex items-center gap-1 text-xs text-brand-teal font-mono">
                <Cpu className="h-3.5 w-3.5" /> Claude 3.5 Sonnet
              </span>
            </h3>

            {isProcessing ? (
              <div className="flex-grow flex flex-col items-center justify-center gap-3">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full border-2 border-brand-teal border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-brand-teal">
                    <Zap className="h-4 w-4" />
                  </div>
                </div>
                <p className="text-xs font-mono text-brand-teal animate-pulse">🤖 Analyzing & structuring layout...</p>
              </div>
            ) : (
              <div className="flex-grow overflow-y-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-brand-slate/60 text-gray-500 font-mono">
                      <th className="py-2.5 px-3">Field Name</th>
                      <th className="py-2.5 px-3">Extracted Value</th>
                      <th className="py-2.5 px-3 text-right">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeDoc.extracted.slice(0, visibleRows).map((row, idx) => (
                      <tr key={idx} className="border-b border-brand-slate/20 hover:bg-brand-slate/10 transition-colors animate-fadeIn">
                        <td className="py-3 px-3 font-semibold text-brand-teal font-mono tracking-wide w-[30%]">
                          {row.key}
                        </td>
                        <td className="py-3 px-3 text-brand-warm-white font-light whitespace-pre-wrap w-[55%] leading-relaxed">
                          {row.val}
                        </td>
                        <td className="py-3 px-3 text-right w-[15%]">
                          <span className={`inline-block px-1.5 py-0.5 rounded font-mono font-bold text-[10px] ${
                            parseInt(row.confidence) >= 95 
                              ? 'bg-brand-teal/10 text-brand-teal' 
                              : 'bg-amber-500/10 text-amber-500'
                          }`}>
                            {row.confidence}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {visibleRows === 0 && (
                  <div className="text-center text-gray-500 py-10 font-light">
                    Select a document to begin data extraction.
                  </div>
                )}
                {visibleRows > 0 && visibleRows === activeDoc.extracted.length && (
                  <div className="mt-4 p-3 bg-brand-teal/5 border border-brand-teal/10 rounded-lg flex items-center gap-2 text-xs text-brand-teal">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Extraction complete. Appended new row to Google Sheets.
                  </div>
                )}
              </div>
            )}
          </div>

        </section>

      </main>

      <footer className="bg-brand-navy-dark border-t border-brand-slate/60 py-4 text-center text-xs text-gray-500">
        Built by AI Ops Expert · <a href="https://aiopsexpert.com" className="hover:text-brand-teal transition-colors">aiopsexpert.com</a>
      </footer>
    </div>
  );
}

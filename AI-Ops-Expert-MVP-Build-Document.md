# AI Ops Expert — Upwork Portfolio MVP Build Document
### Master Specification for Claude Code
**Brand:** AI Ops Expert | aiopsexpert.com  
**Stack:** Claude API · n8n · Lovable · Supabase · Hostinger VPS  
**Purpose:** Build 8 production-quality MVP demos for Upwork portfolio and client presentations  
**Output standard:** Every MVP must be demo-ready, visually polished, and Loom-recordable in under 90 seconds

---

## GLOBAL INSTRUCTIONS FOR CLAUDE CODE

Before building any MVP, read and apply these standards universally:

### Brand Identity
- **Brand name:** AI Ops Expert
- **Color palette:** Deep navy `#0A0F1E`, electric teal `#00D4C8`, warm white `#F5F5F0`, slate gray `#2A3245`
- **Typography:** Headlines in a bold geometric or editorial sans-serif. Body in a clean, readable font. Never use Inter, Roboto, or Arial.
- **Tone:** Professional, modern, intelligence-forward. Not corporate-stiff. Not startup-casual.
- **Logo placeholder:** Use text mark "AI OPS EXPERT" with teal accent on the "OPS" word in all UIs.

### Technical Standards
- All React UIs: functional components with hooks, Tailwind utility classes, responsive layout
- All UIs must include: a branded header with logo mark, a demo input section, a live output/result section, and a footer CTA ("Built by AI Ops Expert · aiopsexpert.com")
- Every workflow must include realistic sample/seed data so the demo runs without live credentials
- n8n workflows: export as valid `.json` files importable via n8n's workflow import panel
- Claude API calls: use `claude-sonnet-4-6` model, structured system prompts, JSON output mode where applicable
- Error states: all UIs must handle loading, success, and error states gracefully

### What "80–90% Complete" Means Here
- Working React UI deployable to Lovable or Netlify
- Working n8n workflow JSON with all nodes configured and sample data seeded
- Claude API prompt templates production-ready and tested
- Realistic sample data embedded (fake company names, contacts, documents)
- README per MVP with: what it does, how to demo it, what to swap for live credentials

---

## MVP 1 — Multi-Tool Workflow Automation
### "Form → Enrich → CRM → Email → Slack" Lead Pipeline

**Business Problem It Solves:**  
Businesses lose leads because manual handoff between form submissions, CRM entry, and follow-up emails takes hours and falls through the cracks. This system closes that loop in under 60 seconds automatically.

**Upwork Positioning:** Bread-and-butter automation. Shows immediately to any client that you can wire their stack together. Budget range: $500–$3K.

---

#### BUILD TASK 1A — React Demo UI (Lovable-ready)

Build a React component called `LeadPipelineDemo.jsx` that simulates the full pipeline visually.

**Layout:**
- Left panel: "Incoming Lead Form" — fields for First Name, Last Name, Company, Email, and "What are you looking for?" textarea. A "Submit Lead" button styled in teal.
- Right panel: "Pipeline Activity Feed" — a live-updating vertical timeline showing each automation step firing in sequence with timestamps and status icons (✅ pending → ✅ complete).

**Pipeline steps to animate in the activity feed (fire one every 1.5 seconds after submit):**
1. 🔵 Lead received from Tally form
2. 🤖 Claude enriching lead profile...
3. ✅ HubSpot contact created — "[First Name] [Last Name] @ [Company]"
4. ✉️ Personalized email drafted and sent to [Email]
5. 💬 Slack notification posted to #new-leads
6. ✅ Pipeline complete — Lead is live in CRM

**Output section below timeline:**  
Show a "Claude-Generated Email Preview" card that renders a realistic, personalized email based on the form input. Use a mocked Claude response — write a realistic email template that dynamically pulls in the name, company, and what they're looking for.

**Design aesthetic:** Dark dashboard feel. Navy background, teal accents on active steps, white text. Pulse animation on the currently-active step.

---

#### BUILD TASK 1B — n8n Workflow JSON

Build a complete n8n workflow with the following nodes in sequence:

1. **Webhook Trigger** — listens for POST from Tally form with fields: `first_name`, `last_name`, `company`, `email`, `inquiry`
2. **Claude API Node (HTTP Request)** — sends enrichment prompt:
   ```
   System: You are a B2B lead enrichment specialist. Given a form submission, write a personalized outreach email from a consultant named Daniel at AI Ops Expert. The email should reference their company name and specific inquiry. Keep it under 150 words. Output as JSON: { "subject": "...", "body": "..." }
   User: Name: {{first_name}} {{last_name}}, Company: {{company}}, Inquiry: {{inquiry}}
   ```
3. **HubSpot Node** — Create Contact with: firstname, lastname, email, company, and a custom note field populated with the Claude-generated email subject
4. **Gmail Node** — Send email using the Claude-generated subject and body to the lead's email address. From name: "Daniel | AI Ops Expert"
5. **Slack Node** — Post to `#new-leads` channel: "🔥 New lead: {{first_name}} {{last_name}} from {{company}} — inquiry logged and email sent."

**Seed the workflow with this sample data for demo purposes:**
```json
{
  "first_name": "Sarah",
  "last_name": "Mitchell",
  "company": "Apex Realty Group",
  "email": "sarah@apexrealty.com",
  "inquiry": "We need to automate our lead follow-up process and integrate with our CRM"
}
```

Export as `mvp1-lead-pipeline.json`.

---

#### BUILD TASK 1C — README

Write `mvp1-README.md` covering:
- One-paragraph business value statement (client-facing language)
- What to replace to go live (Tally webhook URL, HubSpot API key, Gmail credentials, Slack webhook)
- Loom demo script: exactly what to click and in what order for a 90-second recording
- Suggested Upwork proposal snippet (2–3 sentences referencing this project)

---

## MVP 2 — RAG Knowledge Base Chatbot
### "Ask Your Documents" AI Assistant

**Business Problem It Solves:**  
Employees waste hours hunting through SOPs, policy docs, and training manuals. This system lets anyone ask natural language questions and get instant, cited answers from company documents.

**Upwork Positioning:** RAG/document intelligence is a high-value niche with low competition commanding $75–$150/hr. Show this to any ops, HR, or compliance-heavy business.

---

#### BUILD TASK 2A — React Demo UI (Lovable-ready)

Build a React component called `KnowledgeChatDemo.jsx`.

**Layout:**
- Top bar: "📚 AI Knowledge Base" with a subtitle "Powered by AI Ops Expert · Answers from your documents, not the internet."
- Left sidebar (25% width): "Loaded Documents" panel showing 4 fake documents as file cards:
  - 📄 Employee Onboarding SOP v2.pdf
  - 📄 Sales Process Playbook.pdf
  - 📄 Refund & Returns Policy.pdf
  - 📄 IT Security Guidelines.pdf
  - Each card shows a green "✅ Indexed" badge
- Main area (75% width): Chat interface. Clean message bubbles. User messages right-aligned in teal. AI responses left-aligned in dark card with source citation chip below each answer (e.g., "Source: Sales Process Playbook.pdf · Page 3").

**Pre-load 4 question/answer pairs as demo conversation history** (write realistic Q&A that could only come from those fake documents):
1. Q: "What's the process for issuing a refund over $500?" → A: Detailed answer with policy citation
2. Q: "Who approves new vendor onboarding?" → A: Answer citing the onboarding SOP
3. Q: "What's our password rotation policy?" → A: Answer citing IT Security Guidelines
4. Q: "What's the first step after a new sales demo?" → A: Answer citing Sales Process Playbook

**Input bar at bottom:** "Ask a question about your documents..." with a send button.

**Design aesthetic:** Clean, professional, slightly editorial. Light cream background, deep navy chat UI, teal accents. Document cards with subtle drop shadows.

---

#### BUILD TASK 2B — n8n Workflow JSON

Build a complete n8n workflow:

1. **Webhook Trigger** — receives `{ "question": "...", "session_id": "..." }`
2. **Supabase Node (Vector Search)** — queries `documents` table using pgvector similarity search on the question embedding. Returns top 3 matching chunks with source metadata.
3. **Claude API Node** — RAG prompt:
   ```
   System: You are a helpful AI assistant for a business. Answer the user's question ONLY using the provided document excerpts. Always cite which document and approximate section your answer comes from. If the answer isn't in the provided context, say so clearly.
   
   Context Documents:
   {{supabase_results}}
   
   User Question: {{question}}
   
   Output format: { "answer": "...", "source_document": "...", "confidence": "high/medium/low" }
   ```
4. **Respond to Webhook** — returns the structured JSON response

Seed with 5 fake document chunks in the workflow comments section for demo without live Supabase.

Export as `mvp2-rag-chatbot.json`.

---

#### BUILD TASK 2C — README
Same structure as MVP 1 README. Include Supabase pgvector setup instructions (table schema + embedding approach). Include Loom script focused on showing the source citation feature — that's the differentiator clients remember.

---

## MVP 3 — LLM Document Processor
### AI Contract & Invoice Data Extractor

**Business Problem It Solves:**  
Finance and legal teams manually re-key data from contracts and invoices into spreadsheets — a process that takes hours, introduces errors, and creates compliance risk. This system extracts structured data from any document in seconds.

**Upwork Positioning:** LLM-powered document processing for contracts, invoices, and PDFs is a high-demand, high-value niche. Show this to any finance, legal, or real estate client.

---

#### BUILD TASK 3A — React Demo UI (Lovable-ready)

Build `DocumentProcessorDemo.jsx`.

**Layout:**
- Header: "⚡ AI Document Processor" — "Drop any contract or invoice. Get structured data in seconds."
- Upload zone (top half): A large drag-and-drop area styled with a dashed border. Inside it, display 3 fake document buttons the user can click to "load" a demo document:
  - 📋 Sample Invoice — TechCorp Q2 Services
  - 📝 Sample Contract — Software License Agreement
  - 🏠 Sample Lease — Commercial Property Agreement
- Output panel (bottom half): Shows a two-column layout:
  - Left: "Raw Document Preview" — a scrollable text area showing realistic fake document text (write 200 words of realistic contract/invoice language for each)
  - Right: "Extracted Data" — a clean table of key-value pairs that Claude would extract, displayed with field names in teal and values in white. Include a "Confidence Score" badge per field (95%, 87%, etc.)

**For the Invoice demo, extracted fields should include:**
Vendor Name, Invoice Number, Invoice Date, Due Date, Line Items (as a nested list), Subtotal, Tax Rate, Total Amount Due, Payment Terms, Billing Address

**For the Contract demo, extracted fields should include:**
Party 1, Party 2, Effective Date, Expiration Date, Auto-Renewal (Yes/No), Payment Amount, Payment Schedule, Governing Law, Termination Clause Summary, Key Obligations (bullet list)

**Animate the extraction:** When a document is selected, show a "🤖 Analyzing document..." loading state for 2 seconds, then reveal the extracted fields one row at a time with a stagger animation.

**Design aesthetic:** Utilitarian-professional. Think financial terminal meets modern SaaS. Dark navy background, monospace font for the raw document text, clean grid for the extracted data.

---

#### BUILD TASK 3B — n8n Workflow JSON

1. **Webhook Trigger** — receives `{ "document_text": "...", "document_type": "invoice|contract|lease" }`
2. **Switch Node** — routes to different Claude prompts based on `document_type`
3. **Claude API Nodes (one per document type)** — each with a type-specific extraction prompt:

Invoice prompt:
```
System: You are a financial document extraction specialist. Extract all key data from this invoice with maximum accuracy. Output ONLY valid JSON matching this schema: { "vendor_name": "", "invoice_number": "", "invoice_date": "", "due_date": "", "line_items": [{"description": "", "quantity": 0, "unit_price": 0, "total": 0}], "subtotal": 0, "tax_rate": "", "total_amount_due": 0, "payment_terms": "", "billing_address": "" }
User: {{document_text}}
```

Contract prompt:
```
System: You are a legal document extraction specialist. Extract all key contract data with maximum accuracy. Output ONLY valid JSON matching this schema: { "party_1": "", "party_2": "", "effective_date": "", "expiration_date": "", "auto_renewal": "", "payment_amount": "", "payment_schedule": "", "governing_law": "", "termination_notice_period": "", "key_obligations": [] }
User: {{document_text}}
```

4. **Google Sheets Node** — appends extracted JSON fields as a new row to a tracking sheet
5. **Respond to Webhook** — returns the extracted JSON + a `processing_time_ms` field

Export as `mvp3-document-processor.json`.

---

#### BUILD TASK 3C — README
Include Loom script: load the invoice first (fastest visual payoff), then the contract. Emphasize the "before" (someone manually typing this) vs. "after" (done in 2 seconds).

---

## MVP 4 — CRM Automation Suite
### HubSpot AI-Powered Pipeline Automation

**Business Problem It Solves:**  
Sales teams manually write follow-up emails, forget to update deal stages, and lose deals because nobody followed up at the right time. This system automates the entire post-demo follow-up sequence with AI-personalized messaging.

**Upwork Positioning:** CRM buildouts for HubSpot and Salesforce are among the most consistently hired services on Upwork. This directly demonstrates that capability.

---

#### BUILD TASK 4A — React Demo UI (Lovable-ready)

Build `CRMAutomationDemo.jsx`.

**Layout:**
- Header: "🎯 AI-Powered CRM Automation" — "Every new deal triggers a personalized follow-up sequence automatically."
- Top section: "New Deal Trigger" — a form card simulating a HubSpot deal creation:
  - Fields: Contact Name, Company, Deal Value ($), Deal Stage (dropdown: Demo Completed / Proposal Sent / Negotiation), Product Interest (text)
  - "Trigger Automation" button in teal
- Middle section (appears after trigger): "Automation Sequence" — a Kanban-style horizontal flow showing 5 cards connected by arrows:
  1. ✅ Deal Created in HubSpot
  2. 🤖 Claude Generates Sequence
  3. ✉️ Email 1 Sent (Day 1)
  4. ✉️ Email 2 Scheduled (Day 3)
  5. 📋 Task Created (Day 7 Call)
- Bottom section: "Generated Email Preview" — show Email 1 rendered as a realistic email card (From, To, Subject, Body) — dynamically written based on the form input.

**Write a realistic Claude-generated follow-up email template** that references the company name, deal value, and product interest. The email should sound like a real salesperson wrote it — not a template.

**Design aesthetic:** Clean SaaS CRM feel. Light backgrounds, teal and navy accents, card-based layout with subtle shadows.

---

#### BUILD TASK 4B — n8n Workflow JSON

1. **Webhook Trigger** — simulates HubSpot deal creation event: `{ "contact_name": "", "company": "", "deal_value": 0, "deal_stage": "", "product_interest": "" }`
2. **Claude API Node** — generates a 3-email follow-up sequence:
```
System: You are an expert B2B sales copywriter. Write a 3-email follow-up sequence for a sales deal. Each email should be personalized, non-pushy, value-forward, and sound like a real human salesperson (not a template). Output as JSON: { "email_1": { "subject": "", "body": "", "send_day": 1 }, "email_2": { "subject": "", "body": "", "send_day": 3 }, "email_3": { "subject": "", "body": "", "send_day": 7 } }
Context: Contact: {{contact_name}}, Company: {{company}}, Deal Value: ${{deal_value}}, Stage: {{deal_stage}}, Interest: {{product_interest}}
```
3. **HubSpot Node 1** — Create/Update contact with deal notes
4. **HubSpot Node 2** — Create task: "Follow-up call" set 7 days from today, assigned to owner
5. **Gmail Node** — Send Email 1 immediately using generated content
6. **Wait Node (3 days)** — then send Email 2
7. **Slack Node** — Notify sales channel: "🎯 New deal sequence started for {{contact_name}} @ {{company}} — ${{deal_value}}"

Export as `mvp4-crm-automation.json`.

---

#### BUILD TASK 4C — README
Loom script: Create a deal live, let the sequence fire, show the generated emails side-by-side vs. a generic template. Emphasize the personalization quality.

---

## MVP 5 — Lead Nurture & Outreach System
### AI-Personalized Cold Outreach Pipeline

**Business Problem It Solves:**  
Sending generic cold emails gets 1–2% response rates. AI-personalized first lines based on actual company research get 3–5x higher replies. This system generates unique, research-based opening lines at scale.

**Upwork Positioning:** Lead gen and outbound automation is consistently in demand. This differentiates with AI personalization vs. template-based tools.

---

#### BUILD TASK 5A — React Demo UI (Lovable-ready)

Build `OutreachPipelineDemo.jsx`.

**Layout:**
- Header: "📬 AI Outreach Engine" — "Personalized cold email at scale. No templates. Every email unique."
- Input section: CSV-style table where user can see 5 sample leads pre-loaded (Name, Company, Title, LinkedIn headline). A "Generate Outreach Sequence" button.
- Output section: After clicking, show each lead row expanding to reveal:
  - Their AI-generated personalized first line (unique per lead, referencing their headline/company)
  - Subject line
  - Full email body (150 words max)
  - A "Copy Email" button per row
- Bottom stats bar: "5 emails generated · Avg personalization score: 94% · Est. time saved: 2.5 hours"

**Seed 5 realistic fake leads:**
```
1. Marcus Webb | Apex Roofing Co. | Owner | "Growing our roofing business one roof at a time 🏠"
2. Jennifer Caruso | Caruso Law Group | Managing Partner | "Helping entrepreneurs protect what they've built"
3. Derek Okafor | FleetPro Logistics | VP Operations | "Streamlining last-mile delivery for mid-market companies"
4. Amanda Torres | Torres Family Dental | Practice Owner | "Running a 3-location dental practice + mom of 2"
5. Chris Huang | Huang Commercial RE | Broker | "Commercial real estate specialist, Jacksonville FL"
```

Write realistic Claude-generated personalized first lines for each that reference their specific headline — not generic lines.

**Design aesthetic:** Sales-forward, energetic. Dark background, teal pulse animations on generating state, table with hover highlights.

---

#### BUILD TASK 5B — n8n Workflow JSON

1. **Webhook Trigger** — receives array of leads: `[{ "name": "", "company": "", "title": "", "linkedin_headline": "" }]`
2. **Split In Batches Node** — processes 1 lead at a time
3. **Claude API Node** — per lead:
```
System: You are an expert cold email copywriter who specializes in hyper-personalized B2B outreach. Write a cold email from Daniel at AI Ops Expert (AI automation consulting). Reference something SPECIFIC from their LinkedIn headline — not generic praise. The email should offer a relevant AI automation insight for their specific business type. Output JSON: { "subject": "", "personalized_first_line": "", "full_email_body": "", "cta": "" }
Lead: Name: {{name}}, Company: {{company}}, Title: {{title}}, LinkedIn: {{linkedin_headline}}
```
4. **Google Sheets Node** — appends each generated email to a tracking sheet with lead info + generated content + timestamp
5. **Aggregate Node** — collects all results
6. **Respond to Webhook** — returns full array of generated emails

Export as `mvp5-outreach-pipeline.json`.

---

#### BUILD TASK 5C — README
Loom script: Show the 5 pre-loaded leads, hit generate, let the emails appear one by one. Read 2–3 of the personalized first lines out loud — the quality of the personalization IS the demo.

---

## MVP 6 — AI Content Repurposing Pipeline
### One Video → Full Content Suite

**Business Problem It Solves:**  
Content creators and marketers record one video or podcast and then spend 3–4 hours manually writing the LinkedIn post, email newsletter, Twitter thread, and blog summary. This system does it in under 60 seconds.

**Upwork Positioning:** AI-powered content automation is a growing Upwork niche, especially for solopreneurs, coaches, and media companies.

---

#### BUILD TASK 6A — React Demo UI (Lovable-ready)

Build `ContentPipelineDemo.jsx`.

**Layout:**
- Header: "🎬 Content Repurposing Engine" — "One video. Five content formats. 60 seconds."
- Input section: A URL input bar with label "Paste YouTube URL or video transcript" + a "Repurpose Content" button. Pre-fill with a real, famous business YouTube URL for demo (use a Gary Vaynerchuk or Alex Hormozi public video URL as example placeholder text).
- Loading state: A progress bar showing: "Fetching transcript → Analyzing key points → Generating formats" with realistic 2-second steps
- Output section: 5 tabbed content cards that appear after generation:
  - **LinkedIn Post** — 150-word professional post with 3 relevant hashtags
  - **Twitter/X Thread** — 7-tweet thread with emojis and a hook
  - **Email Newsletter** — subject line + 200-word email with intro, 3 key points, CTA
  - **Blog Summary** — H1 title + 250-word blog intro with subheadings
  - **5 Short-Form Hooks** — 5 single-sentence punchy hooks for Reels/Shorts captions
- Each card has a "📋 Copy" button and a word count badge

**Pre-write a complete example output set** for all 5 formats based on a realistic business topic (e.g., "How to automate your sales follow-up process"). Make the content good enough that it looks production-ready — this is what will impress clients watching the Loom.

**Design aesthetic:** Creative/media agency feel. Bold typography, high contrast, maybe a gradient accent. Tabs with smooth slide transitions.

---

#### BUILD TASK 6B — n8n Workflow JSON

1. **Webhook Trigger** — receives `{ "youtube_url": "" }` or `{ "transcript": "" }`
2. **HTTP Request Node** — calls YouTube Transcript API (`https://api.supadata.ai/v1/youtube/transcript` — free tier) with the video ID extracted from URL
3. **Claude API Node — Content Extraction** — first pass:
```
System: Extract the 5 most valuable insights from this transcript as a structured JSON. Output: { "main_topic": "", "key_points": ["", "", "", "", ""], "target_audience": "", "tone": "", "memorable_quotes": ["", ""] }
User: {{transcript_text}}
```
4. **Claude API Node — Multi-Format Generation** — second pass using extracted insights:
```
System: You are a world-class social media content strategist. Using these key insights, generate 5 content formats. Output as JSON: { "linkedin_post": "", "twitter_thread": ["tweet1", "tweet2"...], "email_subject": "", "email_body": "", "blog_title": "", "blog_intro": "", "short_form_hooks": ["", "", "", "", ""] }
Context: {{claude_extraction_output}}
```
5. **Respond to Webhook** — returns all generated content

Export as `mvp6-content-pipeline.json`.

---

#### BUILD TASK 6C — README
Loom script: Paste a YouTube URL, let it process, tab through all 5 outputs. Read the LinkedIn post and one Twitter thread hook out loud. Then say: "This took 45 seconds. Writing this manually would take 3 hours."

---

## MVP 7 — AI Ops KPI Dashboard
### Business Intelligence + AI Narrative Reporting

**Business Problem It Solves:**  
SMB owners have data sitting in spreadsheets they don't have time to analyze. This system reads their operational data, generates a live dashboard, AND writes a plain-English narrative explaining what the numbers mean and what to do about it.

**Upwork Positioning:** Operations intelligence and AI-powered reporting is a growing niche. This is your most visually impressive demo for Loom.

---

#### BUILD TASK 7A — React Demo UI (Lovable-ready)

Build `KPIDashboardDemo.jsx`.

**This is the most visually ambitious UI. It must look like a real SaaS product.**

**Layout:** Full-page dashboard with:

**Top nav bar:** "AI Ops Expert · Business Intelligence Dashboard" — date range selector — "Generate AI Report" button in teal

**KPI cards row (4 cards):**
- Total Revenue: $284,500 (▲ 12.3% vs last month) — green
- New Leads: 147 (▼ 8.2% vs last month) — red  
- Deals Closed: 23 (▲ 4.5% vs last month) — green
- Avg Deal Size: $12,370 (▲ 7.1% vs last month) — green

**Charts row:**
- Left (60%): Line chart — "Revenue Trend" — 6 months of data with two lines (This Year vs Last Year). Use recharts or a CSS-drawn chart.
- Right (40%): Bar chart — "Leads by Source" (Organic, Referral, Paid, Cold Outreach, Events)

**AI Narrative panel (full width below charts):**
- Header: "🤖 AI Analysis — Generated November 2025"
- Body: A realistic 4-paragraph AI-written business narrative that:
  - Paragraph 1: Summarizes overall performance ("Revenue is up 12.3% month-over-month, driven primarily by...")
  - Paragraph 2: Flags the lead volume decline and its implication ("The 8.2% drop in new leads warrants attention...")
  - Paragraph 3: Identifies the top opportunity ("Average deal size increasing suggests your value positioning is working...")
  - Paragraph 4: Recommended actions (3 bullet points that are actually useful, not generic)

**Design aesthetic:** Premium SaaS BI tool. Dark navy with teal chart accents, card-based layout, subtle grid lines, clean data typography. Think Mixpanel meets Linear.

---

#### BUILD TASK 7B — n8n Workflow JSON

1. **Webhook Trigger** — receives `{ "spreadsheet_id": "", "date_range": "last_30_days" }`
2. **Google Sheets Node** — reads data from a structured sheet with columns: Date, Revenue, New Leads, Deals Closed, Lead Source, Deal Value
3. **Code Node (JavaScript)** — calculates: MoM % changes, totals, averages, top lead source, revenue trend array
4. **Claude API Node** — narrative generation:
```
System: You are a senior business intelligence analyst. Write a professional executive summary of this business's performance data. Be specific with numbers. Flag the top risk, the top opportunity, and give 3 concrete recommended actions. Tone: direct, data-driven, no fluff. Output JSON: { "summary_paragraph": "", "risk_flag": "", "opportunity": "", "recommendations": ["", "", ""], "overall_health_score": 0-100 }
Data: {{calculated_metrics}}
```
5. **Respond to Webhook** — returns metrics + narrative JSON for dashboard rendering

Seed workflow with 6 months of realistic fake business data in the Google Sheets node as sample data.

Export as `mvp7-kpi-dashboard.json`.

---

#### BUILD TASK 7C — README
Loom script: Open the dashboard, let the charts load. Scroll to the AI narrative. Read the first two paragraphs out loud. Then say: "This report used to take a business analyst 4 hours. This took 8 seconds." Then click "Generate AI Report" to show it updating.

---

## MVP 8 — Multi-Agent Orchestration System
### The Flagship: AI C-Suite Business Advisor

**Business Problem It Solves:**  
SMBs can't afford a full executive team. This system deploys specialized AI agents — Research, Strategy, Marketing, and Operations — that work in sequence to produce a comprehensive business recommendation for any challenge the owner submits.

**Upwork Positioning:** Multi-agent orchestration is among the highest-budget AI categories on Upwork. This is the anchor piece that justifies $75–$150/hr positioning.

---

#### BUILD TASK 8A — React Demo UI (Lovable-ready)

Build `MultiAgentDemo.jsx`.

**This is the most complex and impressive UI. It must feel like a war room.**

**Layout:**

**Header:** "⚡ AI C-Suite Command Center" — "Submit any business challenge. Your AI executive team delivers the answer."

**Challenge Input (top section):**
- Large textarea: "Describe your business challenge or question..."
- Business context fields: Industry (dropdown), Company Size (dropdown), Urgency (Low/Medium/High toggle)
- "Deploy AI Team" button — large, teal, with a subtle pulse animation

**Agent Pipeline (center, appears after submit):**
Four agent cards arranged horizontally with connecting arrows, each showing status (Idle → Active → Complete):

```
[🔍 Research Agent] → [📊 Strategy Agent] → [📣 Marketing Agent] → [⚙️ Operations Agent]
"Gathering context"    "Analyzing options"   "Planning messaging"   "Defining execution"
```

Each card shows:
- Agent role icon + name
- Current task description (updates as it "runs")
- A progress bar
- Output preview when complete (collapsed, expandable)

**Final Report Panel (bottom, appears last):**
- "📋 Executive Summary" — a structured report card combining all 4 agent outputs:
  - Situation Assessment (Research Agent output)
  - Strategic Options with Recommendation (Strategy Agent output)
  - Go-to-Market Messaging (Marketing Agent output)
  - 30-Day Action Plan (Operations Agent output)
- Each section is color-coded to its agent
- "📥 Download Report" button (downloads as text)
- "🔄 New Challenge" button

**Seed a pre-built demo scenario:** Pre-load this challenge for the demo:
> "I run a 3-person real estate agency in Jacksonville. I want to start using AI automation to follow up with leads faster and stop losing deals to larger companies. Where do I start?"

Pre-write all 4 agent outputs for this specific scenario so the demo runs instantly without live API calls.

**Design aesthetic:** Command center / mission control. Dark, high-contrast, with teal and amber accent colors. Grid lines as background texture. Agent cards with distinct color identities. This should look like something from a movie — but actually work.

---

#### BUILD TASK 8B — n8n Workflow JSON

Build a sequential multi-agent orchestration workflow:

1. **Webhook Trigger** — receives: `{ "challenge": "", "industry": "", "company_size": "", "urgency": "" }`

2. **Claude Agent 1 — Research Agent:**
```
System: You are a Senior Research Analyst. Your job is to analyze a business challenge and gather relevant context, market conditions, and comparable examples. Be specific and factual. Output JSON: { "situation_summary": "", "market_context": "", "comparable_examples": [], "key_constraints": [] }
Challenge: {{challenge}} | Industry: {{industry}} | Company Size: {{company_size}}
```

3. **Claude Agent 2 — Strategy Agent** (receives Agent 1 output as context):
```
System: You are a Chief Strategy Officer. Based on the research provided, identify 3 strategic options and recommend the best path forward with clear rationale. Output JSON: { "strategic_options": [{"option": "", "pros": [], "cons": [], "cost_estimate": ""}], "recommendation": "", "rationale": "", "success_metrics": [] }
Research Context: {{agent1_output}}
```

4. **Claude Agent 3 — Marketing Agent** (receives Agents 1+2 output):
```
System: You are a Chief Marketing Officer. Define how to position and message the recommended strategy to the right audience. Output JSON: { "target_audience": "", "core_message": "", "channels": [], "sample_outreach_copy": "", "positioning_statement": "" }
Strategy Context: {{agent2_output}}
```

5. **Claude Agent 4 — Operations Agent** (receives all previous outputs):
```
System: You are a Chief Operating Officer. Create a concrete 30-day implementation plan for the recommended strategy. Be specific: tasks, owners, tools, and success metrics. Output JSON: { "week_1_actions": [], "week_2_actions": [], "week_3_actions": [], "week_4_actions": [], "tools_required": [], "estimated_hours": 0, "first_action_today": "" }
Full Context: {{all_agent_outputs}}
```

6. **Code Node** — merges all 4 agent outputs into a unified report JSON
7. **Respond to Webhook** — returns complete report

Export as `mvp8-multi-agent.json`.

---

#### BUILD TASK 8C — README
Loom script: Type the pre-seeded real estate challenge. Hit "Deploy AI Team." Watch each agent card activate and complete in sequence. Scroll through the final report. Read the "First Action Today" field from the Operations Agent output — that's your close: "This is what an AI executive team looks like. I build these for clients."

---

## FINAL DELIVERABLES CHECKLIST

When all 8 MVPs are complete, confirm the following exist:

### React UI Files (Lovable-deployable)
- [ ] `LeadPipelineDemo.jsx`
- [ ] `KnowledgeChatDemo.jsx`
- [ ] `DocumentProcessorDemo.jsx`
- [ ] `CRMAutomationDemo.jsx`
- [ ] `OutreachPipelineDemo.jsx`
- [ ] `ContentPipelineDemo.jsx`
- [ ] `KPIDashboardDemo.jsx`
- [ ] `MultiAgentDemo.jsx`

### n8n Workflow Files (import-ready JSON)
- [ ] `mvp1-lead-pipeline.json`
- [ ] `mvp2-rag-chatbot.json`
- [ ] `mvp3-document-processor.json`
- [ ] `mvp4-crm-automation.json`
- [ ] `mvp5-outreach-pipeline.json`
- [ ] `mvp6-content-pipeline.json`
- [ ] `mvp7-kpi-dashboard.json`
- [ ] `mvp8-multi-agent.json`

### Documentation
- [ ] README per MVP (8 total) with Loom scripts and credential swap guide
- [ ] `MASTER-README.md` — portfolio overview with one-paragraph description of each MVP and suggested Upwork profile placement

---

## APPENDIX: SHARED COMPONENT LIBRARY

Build these reusable components once and import into all 8 UIs:

**`BrandHeader.jsx`** — Consistent header: "AI OPS EXPERT" logo mark with teal "OPS", optional subtitle prop, dark navy background

**`StatusTimeline.jsx`** — Vertical timeline of steps with status (pending/active/complete), animated transitions, icon support

**`OutputCard.jsx`** — Card component for displaying AI-generated content: title, body text, copy button, optional source citation badge

**`AgentCard.jsx`** — Card for multi-agent display: agent name, icon, status indicator, progress bar, expandable output section

**`DemoDataBadge.jsx`** — Small "DEMO DATA" badge component to display on all seeded content so it's clear during presentations

---

*Document prepared for AI Ops Expert · Claude Code Build Session · 2026*
*All MVPs target 80–90% completion — final 10–20% = live credential wiring and client customization*

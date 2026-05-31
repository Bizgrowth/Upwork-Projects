# MVP 7 — AI Ops KPI Dashboard
### Business Intelligence + AI Narrative Reporting

## Business Value Statement
Small and medium business (SMB) owners have operational data stored across various spreadsheets and SaaS tools, but they rarely have the hours required to organize, analyze, and interpret what the numbers mean. 

This AI Ops KPI Dashboard offers a dual-layer reporting solution. First, the backend system syncs with spreadsheet data (Google Sheets / Excel) and runs a JavaScript node to calculate key operational metrics (revenues, averages, deal counts, and MoM trend shifts). Second, the workflow queries Claude 3.5 Sonnet to translate those dry mathematical aggregates into a plain-English narrative analysis. It highlights key revenue wins, flags critical operational risks (such as a drop in new leads), and recommends 3 concrete, data-backed action items for the business owner—delivering professional-grade business intelligence in under 8 seconds.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:**
    *   Map the trigger to accept incoming reports or configure a cron trigger (e.g. running every Monday morning at 8 AM).
2.  **Google Sheets Node:**
    *   Connect your official Google account.
    *   Select the spreadsheet containing your raw operational history. Ensure your columns match: `Date`, `Revenue`, `New Leads`, `Deals Closed`, `Lead Source`, and `Deal Value`.
3.  **Code Node (JavaScript):**
    *   Adjust the JS calculations if your tracking sheet uses different column names.
4.  **Claude API Node:**
    *   Connect your official Anthropic API credentials.
5.  **Distribution (Optional):**
    *   Connect additional nodes to automatically email this AI report directly to investors, send it via Slack to team managers, or publish it to a company wiki.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! If you have business data sitting in spreadsheets that you never have time to analyze, I'm going to show you a system that builds a live metrics dashboard and writes a custom plain-English report explaining exactly what the numbers mean."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our KPI Dashboard. Across the top, we see our key metrics: revenue is up 12%, deal size is up 7%, but leads are down 8%. 
    Below, we have interactive charts powered by Recharts, showing our monthly revenue trends and lead sources. 
    But here's the differentiator: I'll click 'Generate AI Report'. The system reads our database, runs calculations, and queries Claude."
*   **[0:45 - 1:15] Showcase the AI Narrative:**
    "In seconds, we get this custom briefing. It summarizes our positive revenue performance, flags the 8.2% drop in new leads as a high-risk factor, and notes that our value proposition is successfully converting larger deals. 
    It then lists 3 actions: implementing automated follow-ups to salvage lead drops, auditing paid ad pages, and arming sales reps with outreach personalizers."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "This took 8 seconds. For a business analyst, this report would take 4 hours to write. If you want this automated intelligence built for your spreadsheets or databases, reach out."

---

## Suggested Upwork Proposal Snippet
> "I saw you're looking for an automated dashboard that writes narrative reports on your company data. I recently built a KPI Dashboard that pulls metrics from spreadsheets, calculates MoM metrics, and runs Claude 3.5 Sonnet to write a professional executive summary detailing risks, opportunities, and action items. I can build this BI-AI reporting loop for your spreadsheets."

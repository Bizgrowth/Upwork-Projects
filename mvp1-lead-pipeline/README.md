# MVP 1 — "Form → Enrich → CRM → Email → Slack" Lead Pipeline
### AI-Powered Lead Intake & Instant Follow-Up Automation

## Business Value Statement
When a potential client submits an inquiry on your website, every minute of delay in response increases the chance they look elsewhere. This automation suite closes that window entirely. By immediately capturing the submission, using Claude AI to research and draft a custom, personalized response based on their inquiry, updating your HubSpot CRM, sending the email, and notifying your sales team in Slack—all in under 60 seconds—this workflow eliminates human delay and ensures your leads are nurtured when their interest is highest.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:** 
    *   Copy the production Webhook URL from n8n and paste it into your **Tally Form** webhook settings.
    *   Map form fields to output the exact keys: `first_name`, `last_name`, `company`, `email`, and `inquiry`.
2.  **Claude API Node:** 
    *   Set up your Anthropic API Key in your n8n environment variables as `ANTHROPIC_API_KEY`, or swap the HTTP Request node for the official Anthropic node and connect your credentials.
3.  **HubSpot Node:** 
    *   Connect your HubSpot account in n8n via OAuth2 or developer API key.
    *   Verify contact property mapping matches your HubSpot schema (e.g. `firstname`, `lastname`, `email`, `company`).
4.  **Gmail Node:** 
    *   Authenticate your Google Workspace/Gmail account in n8n via OAuth2.
    *   Set sender configuration (e.g. from name, signature).
5.  **Slack Node:** 
    *   Install the n8n Slack App in your workspace or use a Slack Webhook.
    *   Update the channel name/ID from `#new-leads` to your team's lead-alerts channel.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! If you're losing deals because your sales team takes hours or days to follow up with new leads, this is for you. I'm going to show you how to automate lead intake, CRM entry, Slack alerts, and AI-personalized outreach in under 60 seconds."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "Here is our AI Ops Command Center. I'll open our Lead Intake Form and submit an inquiry for Sarah Mitchell at Apex Realty Group, who wants to automate lead follow-ups. I'll hit 'Submit Lead'. 
    Watch the timeline on the right: we receive the webhook, Claude begins analyzing the query and writing a custom email, the contact is created in HubSpot CRM, the email is sent, and Slack alerts the team. It's done!"
*   **[0:45 - 1:15] Showcase the AI output:**
    "Look at this email Claude drafted. It's not a generic template. It specifically addresses Sarah, Apex Realty Group, and details how AI automation solves their specific problem of CRM integration. If we check HubSpot, we'll see a clean contact sheet with this exact email logged as a note, and our team has been notified on Slack."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "This system runs 24/7, completely hands-off, eliminating human error and manual delay. If you want this exact pipeline built for your business, reach out and let's get it wired up."

---

## Suggested Upwork Proposal Snippet
> "I noticed you're looking to automate your lead intake and follow-up pipeline. I recently built a functional B2B lead automation engine that connects form submissions to HubSpot, drafts hyper-personalized responses using Claude 3.5 Sonnet, sends emails via Gmail, and alerts the team on Slack—all in under a minute. I can deploy and customize this exact workflow for your systems in less than a week."

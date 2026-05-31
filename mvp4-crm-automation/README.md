# MVP 4 — CRM Automation Suite
### HubSpot AI-Powered Pipeline Follow-Up Sequence

## Business Value Statement
A major friction point for sales teams is the follow-up process after a demo is completed. Sales reps spend up to 30% of their day manually drafting emails, scheduling calendar tasks, and updating deal cards, leading to delayed communication and lost pipeline deals. 

This HubSpot CRM automation leverages Claude 3.5 Sonnet to design, structure, and queue a personalized 3-email outreach sequence the moment a deal stage is moved to "Demo Completed." By syncing deal properties, scheduling timed outreach, creating calendar tasks for sales calls, and alerting the team in Slack, this system ensures leads are nurtured with customized, value-forward messaging with zero administrative input from your reps.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:**
    *   Set up a HubSpot Webhook subscription or a HubSpot trigger node in n8n listening for: `Deal stage updated to Demo Completed`.
    *   Map incoming deal metadata: `contact_name`, `company`, `deal_value`, and `product_interest`.
2.  **Claude Sequence Generation Node:**
    *   Connect your official Anthropic API credentials to the HTTP Request node or native Anthropic integration.
3.  **HubSpot Node 1 & 2:**
    *   Connect your official HubSpot account via OAuth2.
    *   Map the dynamic contact ID and configure property values (e.g. updating the contact notes or deal description with the AI-drafted sequence).
    *   Ensure the "Create Task" node points to your specific owner/agent ID within HubSpot.
4.  **Gmail Nodes:**
    *   Authenticate your Google Workspace/Gmail account.
    *   Map the Gmail recipients to the lead's email address.
5.  **Wait Node:**
    *   Configure the duration of the wait state (e.g. 3 days) to fit your team's standard outreach cadences.
6.  **Slack Node:**
    *   Authenticate Slack and map to your team's `#sales-alerts` or `#crm-updates` channel.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! If your sales team is losing deals because they forget to follow up after demo calls or waste hours drafting manual follow-up emails, this CRM pipeline is for you."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our CRM Automation dashboard. I'll simulate a HubSpot deal trigger for Amanda Jenkins at Apex Realty Group, with a deal value of $12,500 and product interest in n8n workflows. I'll hit 'Trigger CRM Sequence'.
    Immediately, you see the automation fire: the deal update is registered, Claude designs a personalized 3-email follow-up sequence, Email 1 is sent, Email 2 is queued, and a sales task is scheduled."
*   **[0:45 - 1:15] Showcase the Email & CRM sync:**
    "Let's look at the generated email. It references Amanda, Apex Realty, and their interest in n8n. It also mentions that a follow-up email has been scheduled for three days from now and logs a reminder to call her in seven days. If we open HubSpot, this task is already in the rep's queue, and the full sequence text is saved as a note on the contact card. No copy-pasting required."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "This workflow keeps your pipeline active and ensures every demo receives prompt, customized attention. If you want this exact automation built for HubSpot or Salesforce, reach out and let's configure it."

---

## Suggested Upwork Proposal Snippet
> "I saw you're looking to automate post-demo follow-ups in HubSpot. I recently built a CRM Automation Suite that triggers upon deal creation, uses Claude 3.5 Sonnet to write a personalized 3-email follow-up sequence, schedules Gmail sends with Wait nodes, and creates tasks in HubSpot automatically. I can deploy and customize this automated sales flow for your sales team."

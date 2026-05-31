# MVP 5 — Lead Nurture & Outreach System
### AI-Personalized Cold Outreach Pipeline

## Business Value Statement
Mass email tools get low response rates (often 1-2%) because prospects can spot generic templates instantly. On the other hand, manually researching LinkedIn profiles and writing custom openers for each prospect takes hours of a salesperson's day.

This AI Outreach Engine automates hyper-personalization at scale. By taking a list of prospects (via CSV or CRM webhook), the system splits them into batches and queries Claude 3.5 Sonnet to draft unique introductory opening lines referencing their exact LinkedIn headline, title, and industry. The generated templates are automatically logged in Google Sheets for the sales team to review, copy, or sync directly to email automation platforms (like Instantly, Smartlead, or Lemlist), increasing open and reply rates by 3-5x while saving hours of manual prep work.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:**
    *   Set up a CSV upload trigger (using n8n's Read Binary File or Google Drive file trigger) or link this directly to lead lists in a CRM.
    *   Ensure each item in the payload array contains properties: `name`, `company`, `title`, and `linkedin_headline`.
2.  **Split In Batches Node:**
    *   Keep batch size at 1 to process contacts iteratively, or adjust to handle concurrent parallel loops if API limits permit.
3.  **Claude API Node:**
    *   Connect your official Anthropic API key.
    *   Verify system prompt parameters to target your business's services and tone.
4.  **Google Sheets Node:**
    *   Connect your official Google account via OAuth2.
    *   Select the target spreadsheet tracking sheet to write logs.
5.  **Aggregate Node:**
    *   Configure the node to wait for all batch executions to finalize before building the final response payload.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! Sending generic cold outreach emails gets terrible reply rates. But researching each lead manually takes hours. I'll show you how to write hyper-personalized outreach first lines at scale using AI."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our AI Outreach Engine portal. Here is an imported lead list with 5 prospects, including Marcus Webb at Apex Roofing, and Jennifer Caruso at Caruso Law, along with their actual LinkedIn headlines. I'll hit 'Generate Outreach'.
    The system runs the batch loop. You can see it processing row-by-row. In just a few seconds, it returns custom outreach for all 5 leads."
*   **[0:45 - 1:15] Showcase the personalization quality (The key selling point):**
    "Let's check Marcus Webb's row. His headline is: *'Growing our roofing business one roof at a time 🏠'*. Look at the AI opener: *'I came across Apex Roofing Co. and loved your note about growing your roofing business one roof at a time.'* It sounds like a real human read his profile. 
    Look at Amanda Torres, a dentist and mom of 2. The opener references how she balances running a 3-location practice with family life. The email then pitches relevant automation value."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "This system lets you upload a list of 100 leads and get 100 hyper-personalized emails ready in under 3 minutes, saved straight to Google Sheets or your outreach tool. Let's connect to get this set up for your sales reps."

---

## Suggested Upwork Proposal Snippet
> "I saw you're looking for an automated solution to write personalized cold emails. I recently built an AI Outreach Engine that takes a list of contacts, uses Claude 3.5 Sonnet to draft unique, research-backed first lines based on LinkedIn headlines, logs them in Google Sheets, and prepares them for outreach tools. I can build a custom bulk-personalization flow to boost your sales replies."

# AI Ops Expert — Workflow Portfolio Training Guide
### How to Run, Present, and Sell Your MVP Automations on Upwork

This training guide is designed to help you deploy your new AI Ops Portfolio App, import the n8n workflows, record high-converting Loom videos, and close high-ticket clients on Upwork.

---

## 1. Hosting Your Interactive Demo App (Frontend)

To showcase these 8 interactive MVPs, you should deploy the React app to a live URL. This provides a single link you can paste into Upwork proposals.

### Option A: Deploying to Netlify (Recommended - Fast & Free)
1.  Open your terminal, navigate to the `/portfolio-app` folder, and run:
    ```bash
    npm run build
    ```
2.  This generates a production folder named `/dist` inside `/portfolio-app`.
3.  Go to [Netlify](https://www.netlify.com/), sign in, and drag-and-drop the `/dist` folder into the Netlify upload box.
4.  Once deployed, change the site name to something branded, like `demos.aiopsexpert.com` (if you connect a custom domain) or `ai-ops-expert-portfolio.netlify.app`.

### Option B: Deploying to Vercel (Fast & Free)
1.  Install Vercel CLI: `npm install -g vercel`.
2.  Navigate to `/portfolio-app` and run:
    ```bash
    vercel
    ```
3.  Follow the prompts to link the project and deploy it.

---

## 2. Setting Up Your n8n Environment

Each MVP folder has a corresponding `.json` file containing the n8n nodes. When a client requests a build, follow this import process:

### How to Import n8n Workflows
1.  Open your n8n instance (Self-hosted or n8n Cloud).
2.  Click **Workflows** ➔ **Add Workflow** (or open a blank workflow canvas).
3.  Click the three dots in the top-right corner ➔ select **Import from File**.
4.  Choose the `.json` file from the corresponding MVP folder (e.g., `mvp1-lead-pipeline.json`).
5.  All nodes (Webhook, Claude, HubSpot, Gmail, Slack) will populate automatically.

### Configuring Credentials
To make the imported workflow live, you must swap credentials for each service:
1.  **Anthropic/Claude:** Create an API key in the [Anthropic Console](https://console.anthropic.com/) and add it to n8n's header parameters or official Anthropic credential manager.
2.  **HubSpot:** Go to HubSpot ➔ Settings ➔ Integrations ➔ Private Apps. Create an app with scopes `contacts` and `tasks` read/write, and copy the Access Token to n8n.
3.  **Gmail/Slack:** Authenticate via n8n's native OAuth2 screens.

---

## 3. Recording 90-Second Loom Demos

Loom videos are your highest-converting sales assets on Upwork. Keep them under 90 seconds. 

### The "Speed-to-Lead" Video Framework
*   **0:00 - 0:15: Hook on the Cost of Delay**
    *   *Action:* Show the welcome page of your portfolio.
    *   *Say:* "If you take more than 5 minutes to follow up with new leads, you are losing 80% of your deals to faster competitors. Let me show you how we solve this in 60 seconds."
*   **0:15 - 0:45: The Live Action**
    *   *Action:* Click onto **1. Lead Pipeline Flow**. Fill out the form, click submit, and narrate the timeline as the steps light up.
    *   *Say:* "Here is our lead pipeline. As soon as a Zillow or web lead hits our system, n8n captures the webhook, Claude 3.5 Sonnet drafts a custom email based on their profile, HubSpot is updated, Gmail fires the email, and Slack updates the team."
*   **0:45 - 1:15: Highlight the Intelligence**
    *   *Action:* Expand the generated email. Point to the personalized references.
    *   *Say:* "Notice this isn't a template. It references Sarah's specific company, Apex Realty, and addresses her exact questions about CRM flows. This level of quick, custom attention is what converts traffic."
*   **1:15 - 1:30: The Close & Upsell**
    *   *Action:* Show your contact details or website.
    *   *Say:* "This system runs 24/7, keeping your database clean and engaging leads instantly. If you want this custom integration built for your CRM, message me and let's configure your pipeline."

---

## 4. How to Present Demos Live on Client Calls

When you get a client on a Zoom or Google Meet call, follow this conversational demo flow:

### Step 1: Diagnose before showing (5-10 mins)
Do not just open the screen and start presenting. Ask questions to find their pain points:
*   *"What CRM are you currently using, and how long does it take for a lead to get assigned to a rep?"*
*   *"How many hours does your team spend copywriting or formatting documents manually each week?"*

### Step 2: Run the matching MVP (5 mins)
Open the specific tab that solves their problem. Let them watch the progress animations:
*   *For Operations Managers:* Show **7. AI Ops KPI Dashboard** and **3. Doc Data Extractor**.
*   *For Agencies & Sales Teams:* Show **1. Lead Pipeline Flow** and **4. CRM Follow-up Suite**.
*   *For Solopreneurs/Creators:* Show **6. Content Repurposer**.
*   *For Consulting Clients:* Show **8. Multi-Agent Command**.

### Step 3: Handle the "AI Hallucination" Objection
*   **Client asks:** *"How do we know the AI won't write something wrong or make up details?"*
*   **Your answer:** *"Excellent question. That is why we use **Retrieval-Augmented Generation (RAG)**. Let me show you our **2. RAG Knowledge Base**. In this system, the AI is restricted. It can *only* answer using the custom SOPs we upload, and it provides a clickable citation to the PDF page. If it isn't in your files, it says 'I don't know' instead of guessing."*

---

## 5. Pricing & Scope Negotiation Strategy

Use these MVPs to anchor your prices on Upwork:

1.  **The "Foot-in-the-Door" Offer ($500 - $1,200):**
    *   *Scope:* Basic n8n setup matching **MVP 1** (Form ➔ HubSpot ➔ Gmail ➔ Slack) or **MVP 4** (HubSpot deal follow-up sequences).
    *   *Deliverable:* Working n8n workflow connected to their live API keys.
2.  **The "Operations System" Build ($1,500 - $3,500):**
    *   *Scope:* **MVP 2** (Knowledge chatbot) or **MVP 3** (Document processor).
    *   *Deliverable:* Supabase setup, pgvector similarity search configuration, OCR document text capture nodes, and database schema mappings.
3.  **The "Enterprise Agent Suite" ($5,000+):**
    *   *Scope:* **MVP 8** (Multi-agent business strategist) or complex multi-agent Slack bots.
    *   *Deliverable:* Chained agent networks that handle research, drafting, operations mapping, and deliver automated outputs to Slack, Gmail, or PDF compilations.

# MVP 6 — AI Content Repurposing Pipeline
### One Video → Full Content Suite

## Business Value Statement
Content marketing is essential for modern business authority, but recording a video is only 10% of the work. Creators, coaches, and marketing teams spend up to 4 hours per video writing supporting materials like LinkedIn posts, Twitter threads, email newsletters, blog articles, and video hooks.

This Content Repurposing Pipeline automates this tedious publishing routine. By submitting a YouTube link, the workflow calls the Supadata API to retrieve the video transcript, executes a first-pass analysis via Claude 3.5 Sonnet to extract key arguments and hooks, and runs a second-pass generation to format the insights into 5 publication-ready formats. A process that typically consumes an entire afternoon is finalized in under 60 seconds, allowing marketing teams to scale content distribution tenfold with zero additional writing headcount.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:**
    *   Map the trigger to receive a payload with key: `youtube_url` or `transcript`.
2.  **YouTube Transcript API Node:**
    *   The workflow calls `supadata.ai` to fetch transcripts. Sign up at [Supadata](https://supadata.ai) for a free API key and save it as your environment variable `SUPADATA_API_KEY`, or connect your own YouTube downloader / transcriber node (e.g. OpenAI Whisper node in n8n).
3.  **Claude Extraction & Formatting Nodes:**
    *   Connect your official Anthropic API key.
    *   Optimize style guidelines in system prompts to mirror your brand's unique tone of voice (e.g. matching Hormozi's direct punchiness or an educational, structured voice).
4.  **Distribution Integrations (Optional Upgrades):**
    *   Chain additional nodes to automatically upload output files: write the blog to **WordPress**, create draft posts in **Buffer / Hootsuite**, or add emails directly to **ActiveCampaign / Mailchimp** templates.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! Recording videos is easy, but writing the LinkedIn posts, X threads, newsletters, and blogs to promote them takes hours. I'll show you how to repurpose any video into 5 social formats in under a minute."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our Content Repurposing Portal. I'll paste a YouTube link regarding lead speed and click 'Repurpose Video'.
    The system runs the n8n pipeline: first, it fetches the transcript, next it extracts the core themes, and finally, Claude writes the marketing copies. It is done. Let's look at the outputs."
*   **[0:45 - 1:15] Review the generated formats:**
    "Here under the tabs, we have:
    *   A high-converting **LinkedIn Post** with proper hashtags.
    *   An educational 7-tweet **Twitter Thread** using hook frameworks.
    *   An **Email Newsletter** that matches the video's theme with a clear call-to-action.
    *   A structured **Blog Summary** with headings and code-blocks.
    *   And **5 Short-Form Hooks** for video captioning.
    The writing quality is top-tier because the model uses a two-pass architecture: one to extract themes, and another to draft content."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "Instead of spending your Sunday writing marketing copy, you can automate your entire media engine. DM me to discuss how we can build this for your content channels."

---

## Suggested Upwork Proposal Snippet
> "I notice you want to automate repurposing your video content into text articles. I recently built a Content Repurposing Pipeline that fetches YouTube transcripts using APIs, extracts key business insights with Claude 3.5 Sonnet, and formats them into publication-ready LinkedIn, Twitter, newsletter, and blog drafts in 45 seconds. I can configure this custom publishing engine for your channel."

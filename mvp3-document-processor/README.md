# MVP 3 — LLM Document Processor
### AI Contract & Invoice Data Extractor

## Business Value Statement
Finance, operations, and legal departments waste countless hours manually re-keying data from invoices, software licenses, and commercial lease agreements into databases and trackers. This manual process is slow, expensive, and error-prone. 

This AI Document Processor leverages Claude 3.5 Sonnet to automatically parse uploaded files, extract structured fields, assign extraction confidence scores, and append the results directly to a tracking sheet (Google Sheets / Excel) within seconds. By automating extraction, businesses can eliminate human data entry errors, accelerate payment cycles, and maintain accurate records of legal and financial obligations with zero manual overhead.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Webhook Trigger:**
    *   Set up a file upload handler (e.g. from a form, email attachment trigger, or a folder watcher like Google Drive).
    *   If uploading PDFs directly, integrate an OCR preprocessing step (using n8n's Read PDF node or tools like AWS Textract / Docparser) to convert the PDF into clean, raw text to pass into `document_text`.
2.  **Claude API Nodes:**
    *   Connect your official Anthropic API credentials to the HTTP Request nodes or the native Anthropic node.
3.  **Google Sheets Node:**
    *   Connect your official Google account via OAuth2.
    *   Select the target Spreadsheet and Sheet name.
    *   Configure headers in your Google Sheet to match the exact keys returned by the Claude JSON (e.g., `vendor_name`, `invoice_number`, `total_amount_due` or `party_1`, `effective_date`, `governing_law`).

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! If your accounting or legal team is still copying and pasting info from invoices and contracts into spreadsheets, here is a system that does it automatically in 2 seconds with high accuracy."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our AI Document Processor dashboard. Under our upload area, we have a few pre-loaded files. I'll click 'Sample Invoice' first. 
    Notice the left panel loads the raw text of the invoice for TechCorp Q2 Services. I'll click 'Process Document'. 
    The terminal runs a loader, and in about two seconds, it returns structured data on the right. We got the vendor name, invoice number, date, unit items, subtotal, and tax—all extracted as clean JSON and appended to a tracking spreadsheet."
*   **[0:45 - 1:15] Demonstrate contract extraction:**
    "Let's switch to the 'Sample Contract'—this is a software license agreement. I'll click process. The system runs the legal model. 
    It identifies Party 1, Party 2, the effective date, governing law, and summaries of key obligations and termination clauses. Each field has a confidence score indicator ensuring that your operations team knows which data points may need a manual eye."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "Whether you deal with 50 invoices a month or 10,000 contracts a year, we can automate this data pipeline. Get in touch to see how we can customize this for your document types."

---

## Suggested Upwork Proposal Snippet
> "I notice you want to automate extracting data from invoices and contracts. I recently designed an LLM Document Processor that reads raw document text, utilizes Claude 3.5 Sonnet to parse structured JSON details, and appends the records directly to Google Sheets. I can build a custom document extraction pipeline for your specific document formats with high OCR accuracy."

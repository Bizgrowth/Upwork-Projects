# MVP 2 — "Ask Your Documents" AI Assistant
### Custom RAG-Powered Knowledge Base Chatbot

## Business Value Statement
Employees waste up to 20% of their work week searching for standard operating procedures (SOPs), policy documents, and training guidelines. This RAG (Retrieval-Augmented Generation) Chatbot solves this inefficiency by transforming static PDFs and text documents into an interactive corporate oracle. Instead of reading through a 50-page PDF, staff can ask natural language questions and get immediate, accurate answers complete with precise source citations (e.g. filename and page numbers). This reduces training bottlenecks, speeds up operations, and ensures strict compliance across teams.

---

## Live Environment Setup (What to Swap)
To transition this demo from mock data to a live production workflow, replace the following:

1.  **Supabase Vector Store (pgvector) Setup:**
    *   Enable the `pgvector` extension in your Supabase database:
        ```sql
        CREATE EXTENSION IF NOT EXISTS vector;
        ```
    *   Create a `documents` table to store text chunks and embeddings:
        ```sql
        CREATE TABLE documents (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          content text,
          metadata jsonb,
          embedding vector(1536) -- size for OpenAI text-embedding-3-small
        );
        ```
    *   Create a database function for similarity search:
        ```sql
        CREATE OR REPLACE FUNCTION match_documents (
          query_embedding vector(1536),
          match_threshold float,
          match_count int,
          filter jsonb DEFAULT '{}'
        ) RETURNS TABLE (
          id uuid,
          content text,
          metadata jsonb,
          similarity float
        ) LANGUAGE plpgsql AS $$
        BEGIN
          RETURN QUERY
          SELECT
            documents.id,
            documents.content,
            documents.metadata,
            1 - (documents.embedding <=> query_embedding) AS similarity
          FROM documents
          WHERE (documents.metadata @> filter OR filter = '{}')
            AND 1 - (documents.embedding <=> query_embedding) > match_threshold
          ORDER BY documents.embedding <=> query_embedding
          LIMIT match_count;
        END;
        $$;
        ```
2.  **n8n Node Integration:**
    *   Swap the mock HTTP request for Supabase with n8n's native **Supabase Node** or **Vector Store Node** configured with your Supabase credentials.
    *   Provide your Supabase URL, service role key, and query text.
3.  **Claude RAG Node:**
    *   Set up your Anthropic credentials.
    *   Configure the prompt to map the output of the vector search into the `Context Documents` block.

---

## 90-Second Loom Demo Script

*   **[0:00 - 0:15] Hook & Problem:** 
    "Hey! If your team spends hours digging through folders of PDFs, SOPs, and policies just to find simple answers, I'm going to show you a system that lets them query all company knowledge in seconds with instant citations."
*   **[0:15 - 0:45] The Demonstration (Click through App):**
    "This is our AI Knowledge Base demo. In the sidebar, you see our company's indexed documents—like our Employee Onboarding SOP, Sales Playbook, Refund Policy, and Security Guidelines. 
    I can click on any of our pre-loaded questions or type a new one. Let's ask: 'What's the process for issuing a refund over $500?'"
*   **[0:45 - 1:15] Highlight citations (Crucial differentiator):**
    "When I submit, the system searches our vector database and retrieves only the relevant paragraphs. Claude then summarizes the answer. Notice this citation below the bubble: *Source: Refund & Returns Policy.pdf · Page 3*. This is key—it prevents AI hallucination because the assistant is restricted *only* to the context provided and tells the user exactly where the information came from."
*   **[1:15 - 1:30] Call to Action / Pitch:**
    "Whether it's onboarding documents, complex medical logs, or construction safety codes, I can connect your business files to a custom AI chatbot in a secure Supabase environment. Reach out to discuss how we can build this for your team."

---

## Suggested Upwork Proposal Snippet
> "I saw you need an AI chatbot that answers questions based on your internal company documents. I recently built a RAG (Retrieval-Augmented Generation) assistant that indexes PDFs into a Supabase Vector Database (using pgvector similarity matching) and queries Claude 3.5 Sonnet to draft answers backed by document citations. I can build a secure, hallucination-free knowledge base for your company's SOPs and manuals."

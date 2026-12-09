# ZYANIX — B2B Lead Discovery & Automated Outreach Pipeline

Enterprise-grade B2B client discovery, contact harvesting, and personalized cold email outreach software for agencies and technical service providers.

---

## Quick Start (One Command)

### Option 1: Using Windows Batch Script (Easiest)
Simply double-click `start.bat` in the project root. It will:
1. Verify Node.js
2. Clear any stuck processes on ports 3001 & 5173
3. Auto-install any missing dependencies
4. Launch both Backend & Frontend simultaneously
5. Automatically open `http://localhost:5173` in your default browser

### Option 2: Using Terminal
Run the following single command in the project root:
```bash
npm start
```
*(This concurrently starts the Express backend on port 3001 and the Vite frontend on port 5173 with auto-proxying).*

---

## API Keys Configuration (BYOK — Bring Your Own Key)

You can set your keys in **either** of two ways:

### Method A: Directly in the Web UI (Recommended)
1. Launch the app (`http://localhost:5173`)
2. Go to the **Configuration** tab in the sidebar
3. Enter your keys and click **Save Configuration**
4. Use the built-in **Test Connection** buttons to verify that your keys work.

### Method B: In `.env` File
Create or edit `.env` in the root folder or `server/.env`:
```env
# AI Model Provider (groq | gemini | openai)
AI_PROVIDER=groq
AI_MODEL=llama-3.3-70b-versatile

# Groq (FREE & ultra-fast LPU inference) -> https://console.groq.com/keys
GROQ_API_KEY=gsk_...

# Google Gemini (Free tier available) -> https://aistudio.google.com/apikey
GEMINI_API_KEY=AIza...

# OpenAI (Optional) -> https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-...

# Resend (High-deliverability email) -> https://resend.com/api-keys
RESEND_API_KEY=re_...
FROM_EMAIL=support@zyanix.shop
FROM_NAME=ZYANIX Technology Solutions

# Google Custom Search API (100 free searches/day)
GOOGLE_SEARCH_KEY=AIza...
GOOGLE_SEARCH_CX=0123456789...

PORT=3001
```

---

## System Workflow

1. **Company Discovery (`Company Search`):**
   - Select territory (India, US, UK, Global, etc.) and industry verticals.
   - Adjust target batch size (5–50 leads).
   - System crawls live search indices and parses corporate domains.
   - Automatically saves all discovered lead callsets to `data/fetched/*.csv`.

2. **Contact Extraction & Scraping:**
   - Automatically visits target root, `/contact`, `/about`, and `/team` pages.
   - Extracts phone numbers (with country code validation), verified emails, and decision-maker names.

3. **Multi-Model Copy Review & Email Dispatch (`Email Campaigns`):**
   - Groq LPU drafts hyper-personalized opening hooks tailored to each prospect's business context.
   - Evaluates drafts against 5 strict copywriting heuristics (no spam greetings, observation-led hook, low-pressure CTA).
   - Converts plaintext copy into mobile-responsive corporate HTML with CAN-SPAM compliant opt-out footer.
   - Dispatch individually or trigger automated queue delivery with live progress tracking.

4. **Audit & Compliance (`History & Logs`):**
   - Track sent/failed status and timestamps.
   - Export campaign audit logs as CSV.
   - Includes real legal compliance frameworks: [Privacy Policy](file:///d:/PROJECTS/Email_Market/src/pages/PrivacyPolicy.jsx) and [Terms of Service](file:///d:/PROJECTS/Email_Market/src/pages/TermsOfService.jsx).

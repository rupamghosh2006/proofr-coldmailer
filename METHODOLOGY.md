# Methodology draft

Transfer this draft to a Google Doc and review it in your own words before submitting. Fill in personal decisions and actual time spent yourself.

## Approach

Founder Signal connects a job seeker's stated background to a small, curated list of Indian startup founders. The flow supports a profile, transparent recommendations, founder profiles, editable drafts, a test email handoff, and a manual outreach tracker. It intentionally uses deterministic templates so users can inspect the facts and run the app without external services.

## Data sourcing

The sample contains 22 founders across 12 companies, including AI, developer tools, fintech, education, hiring, and e-commerce. The selection includes India-based startups and established companies, as well as Postman, which was founded in Bengaluru and is now headquartered in the US. These are example companies chosen for relevance to full-stack, AI and backend engineering, not a claim that they are hiring, remote-friendly, or personally preferred by the applicant. Review the selection based on your own preferences before submission.

Each profile links to its public source. Records were manually curated from company pages and Y Combinator profiles on 7 December 2026; the underlying source was not scraped in bulk. Founder roles and biographies should be checked again before use. No founder email addresses are stored or inferred in this prototype.

## Email-finding method

First look for an explicitly published business contact on the company’s official site, or ask the company through an appropriate public channel. For a larger authorized workflow, assess a reputable email discovery provider and its terms, compare its returned business addresses with official domains, and use a verification service for syntax, domain/MX and deliverability signals. Catch-all domains and verification results are uncertain; never treat them as proof that a person reads the address. Respect site terms, privacy and applicable laws. Do not send to real founders for this assignment.

No paid provider was used or priced here. Cost per 1,000 is therefore **not yet established**: obtain current provider quotes and calculate discovery credits + verification credits + labor, accounting for failed lookups and catch-all domains. The actual prototype costs $0 for email discovery and verification because it performs neither. A real sample of verified addresses and a defensible per-1,000 estimate remain outstanding.

## Matching and personalisation

The app counts exact whole-word matches between curated company tags and the profile’s skills, interests, experience and goal; more matches rank first, with original order breaking ties. It states matching terms and avoids inventing shared experiences. The draft uses only user-entered details and company sector, and must be reviewed and edited. This is a simple keyword baseline, not semantic matching or proof of a personal connection.

## Tools and AI used

Node.js and browser JavaScript run the prototype; no model, API key or paid API is required at runtime. Codex assisted with implementation and research. Describe your own actual use of AI tools and verify the code before submitting.

## Tech stack and architecture

A dependency-free Node HTTP server serves static HTML, CSS and JavaScript. A small curated dataset and ranking logic live in the client. Browser localStorage keeps profile and draft status on the same device. The email test opens a `mailto:` link addressed to the user-supplied test address; no email is sent by the server.

## Costs

Local operation and this prototype's APIs cost $0 in software fees, excluding the user's computer, internet, and any hosting. Hosting costs depend on the selected provider and usage; no scale estimate has been validated. At scale, model hosting, storage, sending, verification, monitoring and labor would need workload assumptions and current quotes.

## Limitations and trade-offs

The dataset is curated and limited; listings do not imply open positions or remote work. PDF and plain-text resumes are parsed using section headings; scanned PDFs and DOCX are unsupported and extraction requires review. Matching is exact keyword matching, email generation is templated, and no live email verification or automated sending exists. The tracker is manual, local to one browser, and does not observe deliveries or replies. The test recipient is user-entered; the user must ensure it is their own address. There is no authentication, multi-device sync, server-side persistence, or production privacy design.

## Beyond the product

Add user-approved evidence for claims, richer profiles with freshness dates, duplicate detection, configurable match explanations, and privacy controls. For scale, move data into a database, add authentication and per-user access controls, use background jobs for enrichment, monitor quality and failures, and evaluate matching and drafts with user feedback. Test whether candidates value fewer high-quality matches over a larger list before adding complexity.

# Founder Signal

A small cold-outreach prototype for discovering founders of Indian technology companies. It runs locally with Node.js and requires no API keys, accounts, or paid services.

## Run

Install Node.js 24, run `npm install`, then run `npm start` and open http://localhost:3000. On a host that supports Node.js, set `PORT` if required and run the same command.

## Deploy to Vercel

Import the repository as a Vercel project. The included `vercel.json` selects the Other framework, runs `npm run build`, and publishes `dist`. Set the project Node.js version to 24 and use the default install command. The build copies only the browser assets and the PDF.js files needed for resume imports; it does not include the local resume or methodology draft. No environment variables are required. After deployment, test a PDF upload and the rest of the flow in the deployed URL. Vercel Project Settings should not use a conflicting build command or output directory override.

On first visit, upload a resume and review the extracted profile, or enter details manually if the file cannot be read. Once onboarding is complete, explore a founder, edit and save a draft, then track it in Outreach. Returning visitors with a saved profile go directly to the dashboard. For a test email, enter **your own address** and use the button to open your email application; sending is performed manually there. Do not send to real founders for the assignment. The tracker status is manual; opening an email client does not prove a message was sent.

Profile and outreach data are stored in browser localStorage, not on the server. Clearing browser data removes them; they do not sync between devices. Selectable-text PDF and plain-text CV import is supported; scanned PDFs and DOCX are not. The importer identifies common section headings and fills recognizable profile fields, leaving unrecognized fields unchanged. Review imported details and drafts for accuracy.

See [METHODOLOGY.md](METHODOLOGY.md) for sources, ranking, limitations and cost assumptions.
